const form = document.querySelector("form");
const status = document.querySelector('[role="status"]');
const button = form.querySelector("button");
const topic = new URLSearchParams(location.search).get("topic");
if (["Privacy", "Copyright", "Feedback"].includes(topic)) form.elements.subject.value = topic;
if (!__SUPABASE_URL__) {
  status.textContent = "Support is available on the live RecallCode site.";
} else {
  form.hidden = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    data.body = data.body.trim();
    if (data.body.length < 10) {
      status.textContent = "Please add a few more details to your message.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(__SUPABASE_URL__ + "/rest/v1/rpc/contact_recallcode", {
        method: "POST",
        headers: { apikey: __SUPABASE_KEY__, "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw Error();
      const id = await response.json();
      if (typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id)) throw Error();
      form.reset();
      form.hidden = true;
      status.textContent = "Message received. Save this reference for follow-up — " + id;
    } catch {
      status.textContent = "We couldn’t confirm delivery. Check your email address and try again later.";
      button.disabled = false;
    }
    status.focus();
  });
}
