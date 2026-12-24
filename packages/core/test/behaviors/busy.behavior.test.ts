import { expect, it, vi } from "vitest";

import { blockClick } from "../../src";



it("cancels a click, for everyone else too", () => {
  const button = document.body.appendChild(document.createElement("button"));
  const heard = vi.fn();

  button.addEventListener("click", blockClick);
  button.addEventListener("click", heard);
  document.body.addEventListener("click", heard, { once: true });

  expect(button.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))).toBe(false);
  expect(heard).not.toHaveBeenCalled();
});
