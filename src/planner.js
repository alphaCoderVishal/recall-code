import { planForm, planPreview } from "./prep-views.js";
import { dateKey, validPlan } from "./prep.js";
export function openPlanner({ data, modal, openModal, save }) {
  openModal(
    data.plan ? "Edit preparation plan" : "Build your preparation plan",
    planForm(data.plan),
    (form) => {
      const plan = Object.fromEntries(form);
      plan.minutes = Number(plan.minutes);
      if (!validPlan(plan) || plan.date < dateKey())
        throw Error("Choose a valid interview date today or later.");
      if (!save(plan))
        throw Error(
          "Could not save this plan. Check your storage or sync status.",
        );
      modal.close();
    },
  );
  const form = modal.querySelector("form");
  const preview = form.querySelector(".plan-preview");
  const updatePreview = () => {
    const plan = Object.fromEntries(new FormData(form));
    plan.minutes = Number(plan.minutes);
    if (!validPlan(plan) || plan.date < dateKey()) {
      preview.textContent =
        "Choose today or a future date to preview your plan.";
      return;
    }
    preview.innerHTML = planPreview(data, plan);
  };
  form.addEventListener("input", updatePreview);
  updatePreview();
  modal.querySelector('[type="submit"]').textContent = data.plan
    ? "Save plan"
    : "Create plan";
}
