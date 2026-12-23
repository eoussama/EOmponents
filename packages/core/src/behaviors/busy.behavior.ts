/**
 * @description
 * Cancels a click on a button that is loading: nothing else hears about it, and
 * the form it belongs to is not submitted.
 *
 * Such a button is not `disabled`, which would drop the keyboard focus, so Enter
 * and Space still click it. Listen in the capture phase to be first.
 *
 * @param event - The click to cancel.
 */
export function blockClick(event: Event): void {
  event.preventDefault();
  event.stopImmediatePropagation();
}
