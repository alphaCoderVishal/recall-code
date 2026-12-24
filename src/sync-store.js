// Account-scoped snapshots with optimistic concurrency. Never silently overwrite another device.
export class SyncStore {
  constructor({
    storage,
    remote,
    validate,
    pack = (x) => x,
    unpack = (x) => x,
    onData = () => {},
    onStatus = () => {},
  }) {
    Object.assign(this, {
      storage,
      remote,
      validate,
      pack,
      unpack,
      onData,
      onStatus,
    });
    this.userId = null;
    this.epoch = 0;
    this.envelope = null;
    this.running = null;
    this.status = "signedout";
  }
  key() {
    return `recallcode.account.${this.userId}`;
  }
  setStatus(status, message = "") {
    this.status = status;
    this.onStatus(status, message);
  }
  persist(next) {
    const raw = JSON.stringify(next);
    if (this.storage.getItem(this.key()) !== this.cached)
      throw Object.assign(
        new Error("Progress changed in another tab. Review it and retry."),
        { code: "STALE_TAB" },
      );
    if (raw !== this.cached) this.storage.setItem(this.key(), raw);
    this.cached = raw;
    this.envelope = next;
  }
  parse(raw) {
    const value = JSON.parse(raw);
    value.data = this.validate(value.data);
    if (
      !Number.isSafeInteger(value.revision) ||
      value.revision < 0 ||
      typeof value.dirty !== "boolean"
    )
      throw new Error("Invalid account cache");
    return value;
  }
  refresh() {
    if (!this.userId || !this.envelope) return false;
    const raw = this.storage.getItem(this.key());
    if (raw === this.cached) return false;
    const next = this.parse(raw);
    this.cached = raw;
    this.envelope = next;
    this.onData(next.data, "tab");
    this.setStatus(next.dirty ? "offline" : "saved");
    return true;
  }
  storageChanged() {
    // An active operation rechecks the cache when its network request settles.
    if (this.running) return;
    try {
      this.refresh();
    } catch {
      this.setStatus(
        "error",
        "Cannot load changes from another tab. Export a backup before recovery.",
      );
    }
  }
  async connect(userId, initial) {
    const epoch = ++this.epoch;
    this.userId = userId;
    this.running = null;
    this.status = "connecting";
    const raw = this.storage.getItem(this.key());
    try {
      this.cached = raw;
      this.envelope =
        raw === null
          ? { revision: 0, dirty: false, data: this.validate(initial) }
          : this.parse(raw);
    } catch {
      this.envelope = null;
      this.setStatus(
        "error",
        "Account cache is invalid. Export it before recovery.",
      );
      return;
    }
    this.onData(this.envelope.data, "account");
    await this.sync(epoch);
  }
  disconnect() {
    ++this.epoch;
    this.userId = null;
    this.envelope = null;
    this.running = null;
    this.setStatus("signedout");
  }
  save(data) {
    this.validate(data);
    if (!this.userId || !this.envelope || this.status === "error")
      throw new Error("Account storage is unavailable.");
    const next = { ...this.envelope, data, dirty: true };
    try {
      this.persist(next);
    } catch (error) {
      if (error.code === "STALE_TAB") this.refresh();
      throw error;
    }
    if (this.status !== "conflict") void this.sync();
  }
  async sync(epoch = this.epoch) {
    if (!this.userId || !this.envelope || this.status === "conflict") return;
    if (this.running) return this.running;
    const run = () => epoch === this.epoch && this.performSync(epoch);
    const locks = globalThis.window?.navigator?.locks;
    const task = locks ? locks.request(this.key(), run) : run();
    this.running = task;
    try {
      await task;
    } finally {
      if (epoch === this.epoch) {
        this.running = null;
        this.storageChanged();
      }
    }
  }
  async performSync(epoch) {
    const userId = this.userId;
    this.setStatus("syncing");
    try {
      this.refresh();
      const remote = await this.remote.read(userId);
      if (epoch !== this.epoch) return;
      this.refresh();
      const remoteRevision = remote?.revision ?? 0;
      if (remoteRevision < this.envelope.revision) {
        this.setStatus(
          "conflict",
          "Cloud progress is older than the saved copy. Choose which copy to keep.",
        );
        return;
      }
      if (this.envelope.dirty && remoteRevision !== this.envelope.revision) {
        this.setStatus(
          "conflict",
          "Another device has changed your progress. Choose which copy to keep.",
        );
        return;
      }
      if (!this.envelope.dirty && remote) {
        const restored = this.validate(this.unpack(remote.document));
        this.persist({
          revision: remoteRevision,
          dirty: false,
          data: restored,
        });
        this.onData(restored, "remote");
      }
      if (!remote && !this.envelope.dirty) {
        this.persist({ ...this.envelope, dirty: true });
      }
      while (this.envelope.dirty && epoch === this.epoch) {
        const snapshot = this.envelope.data;
        const revision = await this.remote.write(
          userId,
          this.pack(snapshot),
          this.envelope.revision,
        );
        if (epoch !== this.epoch) return;
        if (this.refresh()) return;
        const changedDuringSave = snapshot !== this.envelope.data;
        this.persist({ ...this.envelope, revision, dirty: changedDuringSave });
      }
      if (epoch === this.epoch) this.setStatus("saved");
    } catch (error) {
      if (epoch !== this.epoch) return;
      this.setStatus(
        error.code === "40001" ? "conflict" : "offline",
        error.code === "40001"
          ? "Another device saved first. Resolve the conflict before uploading."
          : "Cloud sync is unavailable. Changes remain saved on this device.",
      );
    }
  }
  async resolve(choice) {
    if (!["local", "remote"].includes(choice))
      throw new Error("Invalid conflict resolution");
    const epoch = this.epoch;
    const before = this.envelope;
    const remote = await this.remote.read(this.userId);
    if (epoch !== this.epoch) return;
    if (this.refresh() || before !== this.envelope)
      throw Error("Progress changed. Review the latest copy before resolving.");
    // Keep a recoverable account-local copy before either direction replaces a snapshot.
    this.storage.setItem(
      `${this.key()}.recovery`,
      JSON.stringify(this.envelope),
    );
    if (choice === "remote") {
      if (!remote) throw new Error("No cloud copy is available.");
      this.persist({
        revision: remote.revision,
        dirty: false,
        data: this.validate(this.unpack(remote.document)),
      });
      this.onData(this.envelope.data, "remote");
      this.setStatus("saved");
    } else {
      this.persist({
        ...this.envelope,
        revision: remote?.revision ?? 0,
        dirty: true,
      });
      this.setStatus("offline");
      await this.sync();
    }
  }
}
