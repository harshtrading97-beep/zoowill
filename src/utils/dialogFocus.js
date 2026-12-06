export function keepDialogFocus(event) {
  if (event.key !== "Tab") return;

  const controls = [...event.currentTarget.querySelectorAll(
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex="0"]'
  )].filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));
  const first = controls[0];
  const last = controls.at(-1);
  const focused = document.activeElement;
  const shouldWrap = event.shiftKey ? focused === first || !controls.includes(focused) : focused === last;

  if (shouldWrap) {
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }
}
