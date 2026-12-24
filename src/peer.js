const standard = [
  "Design a rate limiter for a public API. Clarify the limit, burst behavior and failure policy.",
  "Traffic doubles and one region loses connectivity. What would you change? Explain one trade-off.",
  "Describe a time you changed a technical decision after feedback. What was the outcome?",
];
const banks = [
  standard,
  [
    "Design an inventory reservation API. What must be atomic?",
    "The payment provider times out after charging. How do you reconcile?",
    "Describe a production incident you helped resolve.",
  ],
  [
    "Trace a search query through the UI and backend.",
    "Results arrive out of order. How do you keep the UI consistent?",
    "Describe a performance trade-off you defended.",
  ],
];
export function readSignal(raw, type) {
  if (raw.length > 32000) throw Error();
  const value = JSON.parse(raw);
  if (
    value.type !== type ||
    typeof value.sdp !== "string" ||
    !value.sdp.includes("m=application") ||
    /m=(audio|video)/.test(value.sdp)
  )
    throw Error();
  return { type, sdp: value.sdp };
}
async function localSignal(pc, description) {
  await pc.setLocalDescription(description);
  if (pc.iceGatheringState !== "complete")
    await new Promise((resolve) => {
      const id = setTimeout(resolve, 6000);
      pc.onicegatheringstatechange = () => {
        if (pc.iceGatheringState === "complete") {
          clearTimeout(id);
          resolve();
        }
      };
    });
  return JSON.stringify(pc.localDescription);
}
export function mountPeer(root) {
  root.innerHTML = `<div class="sheet stacked"><h2>Peer mock interview</h2>
 <p>Pair with someone you trust for three live text questions. The interviewer creates an invitation. The candidate pastes it here and returns a reply. Send codes privately through a separate chat.</p>
 <p class="small muted">Direct WebRTC connections may expose network addresses to your partner. Only messages you send are shared. No microphone, camera, account or recording. Keep this screen open. Restricted networks may prevent a connection.</p>
 <div class="pair-setup stacked">
 <label class="check"><input type="checkbox">Use Google’s STUN service to help connect across networks. It sees your IP address. Otherwise try the same network.</label>
 <label>Interviewer prompts<select><option>Rate limits</option><option>Reservations</option><option>Search</option></select></label><button data-peer="host">Create interviewer invitation</button>
 <label>Partner code<textarea maxlength="32000" rows="3" autocomplete="off"></textarea></label>
 <button data-peer="join">Join as candidate</button><button data-peer="accept" hidden>Connect candidate</button>
 <div class="outgoing" hidden><label>Your code to share<textarea readonly rows="3"></textarea></label><button data-peer="copy">Copy connection code</button></div></div>
 <p aria-live="polite" class="peer-state">Waiting for a partner.</p>
 <div class="conversation" hidden><h3></h3><div class="messages prose" role="log"></div>
 <label>Your message<textarea rows="3" maxlength="1800"></textarea></label><div class="actions"><button data-peer="send">Send message</button><button data-peer="next">Next question</button></div>
 <p class="small">Interviewer · Ask a follow-up and send feedback on clarity, correctness and trade-offs before moving on.</p></div>
 <button data-peer="local">Practice on one device</button><button data-peer="retry">Retry connection</button><button data-peer="leave">Disconnect and clear</button></div>`;
  const get = (s) => root.querySelector(s),
    btn = (name) => get('[data-peer="' + name + '"]');
  const status = get(".peer-state"),
    [input, output, message] = root.querySelectorAll("textarea");
  let questions = standard,
    deadline,
    replacement,
    local = false,
    pc,
    channel,
    host = false,
    index = -1,
    closed = false;
  const log = (text) => {
    const p = document.createElement("p");
    p.textContent = text;
    const list = get(".messages");
    list.append(p);
    if (list.children.length > 100) list.firstChild.remove();
    list.scrollTop = list.scrollHeight;
  };
  function show(i) {
    index = i;
    const done = i === questions.length;
    get(".conversation h3").textContent = done
      ? "Debrief · Share one strength and one next step"
      : "Question " + (i + 1) + " of 3";
    if (!done) log(questions[i]);
    btn("next").hidden = !host || done;
    btn("next").textContent =
      i === questions.length - 1 ? "Start debrief" : "Next question";
  }
  function attach(dc) {
    channel = dc;
    dc.onopen = () => {
      if (closed) return;
      get(".pair-setup").hidden = true;
      get(".conversation").hidden = false;
      status.textContent = host
        ? "Connected as interviewer"
        : "Connected as candidate";
      clearTimeout(deadline);
      btn("local").hidden = true;
      if (host) {
        dc.send(JSON.stringify({ bank: banks.indexOf(questions) }));
        show(0);
      }
    };
    dc.onmessage = (event) => {
      if (closed || typeof event.data !== "string" || event.data.length > 20000)
        return;
      try {
        const packet = JSON.parse(event.data);
        if (
          !host &&
          index === -1 &&
          Number.isInteger(packet.bank) &&
          banks[packet.bank]
        ) {
          questions = banks[packet.bank];
          show(0);
          return;
        }
        if (typeof packet.text === "string" && packet.text.length <= 1800)
          log("Partner · " + packet.text);
        else if (
          !host &&
          packet.step === index + 1 &&
          packet.step <= questions.length
        )
          show(packet.step);
      } catch {
        /* Ignore invalid frames. */
      }
    };
    dc.onclose = () => {
      if (!closed)
        status.textContent = "Partner disconnected. Clear to start again.";
    };
  }
  function stop() {
    replacement?.();
    clearTimeout(deadline);
    closed = true;
    channel?.close();
    pc?.close();
    window.removeEventListener("pagehide", stop);
  }
  window.addEventListener("pagehide", stop);
  root.onclick = async (e) => {
    const action = e.target.dataset.peer;
    if (!action) return;
    if (action === "retry") {
      stop();
      replacement = mountPeer(root);
      return;
    }
    if (action === "local") {
      stop();
      host = local = true;
      questions = banks[get("select").selectedIndex];
      get(".pair-setup").hidden = btn("local").hidden = true;
      get(".conversation").hidden = false;
      status.textContent =
        "Pass the device after each response. Messages stay here.";
      show(0);
      return;
    }
    if (action === "leave") {
      stop();
      root.onclick = null;
      root.replaceChildren();
      return;
    }
    try {
      if (action === "copy") {
        await navigator.clipboard.writeText(output.value);
        status.textContent = "Copied. Send privately to your partner.";
        return;
      }
      if (action === "send" || action === "next") {
        if (!local && channel?.readyState !== "open") throw Error();
        if (action === "send") {
          if (!message.value.trim()) return;
          if (!local) channel.send(JSON.stringify({ text: message.value }));
          log("You · " + message.value);
          message.value = "";
        } else if (host && index < questions.length) {
          if (!local) channel.send(JSON.stringify({ step: index + 1 }));
          show(index + 1);
        }
        return;
      }
      if (action === "accept") {
        await pc.setRemoteDescription(readSignal(input.value, "answer"));
        btn("accept").disabled = true;
        return;
      }
      if (pc) return;
      host = action === "host";
      const invite = host ? null : readSignal(input.value, "offer");
      pc = new RTCPeerConnection({
        iceServers: get("input").checked
          ? [{ urls: "stun:stun.l.google.com:19302" }]
          : [],
      });
      questions = banks[get("select").selectedIndex];
      get("select").disabled = true;
      deadline = setTimeout(() => {
        stop();
        status.textContent =
          "Connection timed out. Retry or practice on one device.";
      }, 90000);
      pc.onconnectionstatechange = () => {
        if (!closed && pc.connectionState === "failed")
          status.textContent =
            "Connection failed. Clear and try another network.";
      };
      btn("host").disabled = btn("join").disabled = true;
      status.textContent = "Gathering connection details…";
      if (host) attach(pc.createDataChannel("mock"));
      else {
        pc.ondatachannel = (e) => attach(e.channel);
        await pc.setRemoteDescription(invite);
      }
      output.value = await localSignal(
        pc,
        await (host ? pc.createOffer() : pc.createAnswer()),
      );
      if (closed) return;
      get(".outgoing").hidden = false;
      input.value = "";
      btn("accept").hidden = !host;
      status.textContent = host
        ? "Share your invitation, then paste the candidate’s reply."
        : "Send your reply to the interviewer.";
    } catch {
      if (closed) return;
      status.textContent =
        "Could not complete this step. Check the code and browser support, or clear and try again.";
    }
  };
  return stop;
}
