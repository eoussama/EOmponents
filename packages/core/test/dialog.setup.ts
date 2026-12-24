// jsdom has no modal dialogs. It has no layout either: a click at 0,0, the default, is on
// the dialog, and one at 1,0 is on its backdrop. Shared with the suites of the framework
// packages.
if (typeof HTMLDialogElement !== "undefined") {
  HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close ??= function close(this: HTMLDialogElement, value?: string) {
    if (!this.hasAttribute("open")) {
      return;
    }
    this.removeAttribute("open");
    if (value !== undefined) {
      this.returnValue = value;
    }
    this.dispatchEvent(new Event("close"));
  };
}
