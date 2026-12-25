export function connection(open) {
  let pending;
  return () =>
    (pending ??= Promise.resolve()
      .then(open)
      .catch((error) => {
        pending = null;
        throw error;
      }));
}
