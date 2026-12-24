import { remindersOrigin } from "../../../.generated/reminders.js";
import { forwardReminder } from "../../../worker/forward.js";

export function onRequest({ request, params }) {
  return forwardReminder(request, params.operation, remindersOrigin);
}
