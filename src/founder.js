export const founderBadge = '<span class="badge founder-badge" title="One of the first 100 confirmed accounts">★ Founding Member</span>';

export function founderInvitation(n) {
  if (!Number.isInteger(n) || n < 1 || n > 100) return "";
  return `<strong>★ Founding Member</strong><span>${n} of 100 spots left</span><button class="text-link" data-action="navigate" data-value="profile">Sign up free →</button>`;
}
