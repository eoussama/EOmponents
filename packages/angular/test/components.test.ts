import type { ComponentFixture } from "@angular/core/testing";
import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormsModule } from "@angular/forms";
import { afterEach, describe, expect, it } from "vitest";
import { EOMPONENTS, EoThemeService, provideEOmponents, setTheme } from "../dist";



async function render<T>(component: new () => T): Promise<{ fixture: ComponentFixture<T>; host: T; root: HTMLElement }> {
  const fixture = TestBed.createComponent(component);

  await fixture.whenStable();

  return { fixture, host: fixture.componentInstance, root: fixture.nativeElement as HTMLElement };
}

function $<T extends HTMLElement>(root: ParentNode, selector: string): T {
  const found = root.querySelector<T>(selector);

  if (!found) {
    throw new Error(`Nothing matches ${selector}`);
  }

  return found;
}

afterEach(() => {
  document.documentElement.removeAttribute("data-eo-theme");
  document.documentElement.removeAttribute("style");
});

describe("buttons and labels", () => {
  @Component({
    imports: [EOMPONENTS],
    template: `
      <button eoButton color="blue" size="lg" variant="invert" class="mine" id="save" (click)="clicks = clicks + 1">Save</button>
      <a eoButton [color]="custom()" [loading]="loading()" block href="#" id="link" style="margin: 4px" (click)="go($event)">Go</a>
      <a eoButton aria-disabled="true" id="off">Off</a>
      <a eoButton [aria-disabled]="off()" [loading]="loading()" id="both">Both</a>
      <a eoButton [attr.aria-disabled]="true" [loading]="loading()" id="bound">Bound</a>
      <a eoButton [attr.aria-disabled]="loading() || null" [loading]="loading()" id="saving">Saving</a>
      <div eoPiano color="blue" vertical aria-label="Zoom">
        <button eoButton>+</button>
        <button eoButton color="red">−</button>
      </div>
      <span eoCig color="green" round id="cig">new</span>
    `,
  })
  class Host {
    clicks = 0;
    visits = 0;
    custom = signal("#0d9488");
    loading = signal(true);
    off = signal(false);

    go(event: Event): void {
      event.preventDefault();
      this.visits++;
    }
  }

  it("renders classes, keeps existing ones and reacts to clicks", async () => {
    const { root, host } = await render(Host);
    const save = $(root, "#save");

    expect([...save.classList].sort().join(" ")).toBe("eo-blue eo-btn eo-btn--invert eo-btn--lg mine");
    save.click();
    expect(host.clicks).toBe(1);
  });

  it("applies arbitrary colors inline and follows signal changes", async () => {
    const { root, host, fixture } = await render(Host);
    const link = $(root, "#link");

    expect([...link.classList].sort().join(" ")).toBe("eo-btn eo-btn--block");
    expect(link.style.getPropertyValue("--eo-accent")).toBe("#0d9488");
    expect(link.style.getPropertyValue("--eo-on-accent")).toMatch(/^oklch\(0\.14 /);
    expect(link.style.margin).toBe("4px");
    expect(link.getAttribute("aria-busy")).toBe("true");

    host.custom.set("red");
    await fixture.whenStable();
    expect(link.classList.contains("eo-red")).toBe(true);
    expect(link.style.getPropertyValue("--eo-accent")).toBe("");
  });

  it("ignores clicks while loading", async () => {
    const { root, host, fixture } = await render(Host);
    const link = $(root, "#link");

    link.click();
    expect(host.visits).toBe(0);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect($(root, "#off").getAttribute("aria-disabled")).toBe("true");

    host.loading.set(false);
    await fixture.whenStable();
    link.click();
    expect(host.visits).toBe(1);
    expect(link.hasAttribute("aria-disabled")).toBe(false);
  });

  it("stays disabled after loading when the template says so", async () => {
    const { root, host, fixture } = await render(Host);
    const both = $(root, "#both");

    host.off.set(true);
    await fixture.whenStable();
    host.loading.set(false);
    await fixture.whenStable();
    expect(both.getAttribute("aria-disabled")).toBe("true");
    expect($(root, "#bound").getAttribute("aria-disabled")).toBe("true");
    expect($(root, "#saving").hasAttribute("aria-disabled")).toBe(false);

    host.off.set(false);
    await fixture.whenStable();
    expect(both.hasAttribute("aria-disabled")).toBe(false);
  });

  it("groups buttons into a piano and renders a cig", async () => {
    const { root } = await render(Host);
    const piano = $(root, "[eoPiano]");

    expect(piano.getAttribute("role")).toBe("group");
    expect([...piano.classList].sort().join(" ")).toBe("eo-blue eo-piano eo-piano--vertical");
    expect([...$(root, "#cig").classList].sort().join(" ")).toBe("eo-cig eo-cig--round eo-green");
  });
});

describe("forms", () => {
  @Component({
    imports: [EOMPONENTS, FormsModule],
    template: `
      <eo-field label="Email" hint="We never share it." color="blue" id="email-field">
        <input eoInput type="email" [(ngModel)]="email" />
      </eo-field>
      <eo-field label="Name" hint="hint" [error]="error()" id="name-field">
        <input eoInput id="name" placeholder="Ada" />
      </eo-field>
      <eo-field label="Country" id="country-field">
        <select eoInput [(ngModel)]="country">
          <option value="ma">Morocco</option>
          <option value="jp">Japan</option>
        </select>
      </eo-field>

      <label eoCheck size="lg">
        <input type="checkbox" eoCheckbox color="blue" [indeterminate]="mixed()" [(ngModel)]="remember" /> Remember me
      </label>
      <label eoCheck><input type="radio" eoRadio color="orange" name="plan" value="pro" [(ngModel)]="plan" /> Pro</label>
      <label eoCheck><input type="checkbox" eoSwitch color="green" [(ngModel)]="wifi" /> Wi-Fi</label>
      <input type="range" eoRange min="0" max="200" [(ngModel)]="volume" aria-label="Volume" />
      <select eoSelect size="sm" block aria-label="Fruit"><option>Fig</option></select>
    `,
  })
  class Host {
    email = "a";
    country = "jp";
    remember = true;
    plan = "free";
    wifi = false;
    volume = 20;
    error = signal<string | null>("Required");
    mixed = signal(true);
  }

  it("links label, hint and control, and works with ngModel", async () => {
    const { root, host } = await render(Host);
    const field = $(root, "#email-field");
    const input = $<HTMLInputElement>(field, "input");

    expect([...field.classList].sort().join(" ")).toBe("eo-blue eo-field");
    expect(input.className).toContain("eo-field__input");
    expect(input.getAttribute("placeholder")).toBe(" ");
    expect($(field, "label").getAttribute("for")).toBe(input.id);
    expect(root.querySelector(`#${input.getAttribute("aria-describedby")}`)?.textContent).toBe("We never share it.");
    expect(input.value).toBe("a");

    input.value = "hello";
    input.dispatchEvent(new Event("input"));
    expect(host.email).toBe("hello");
  });

  it("marks invalid fields and clears the state with the error", async () => {
    const { root, host, fixture } = await render(Host);
    const field = $(root, "#name-field");
    const input = $(field, "input");

    expect(input.id).toBe("name");
    expect(input.getAttribute("placeholder")).toBe("Ada");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect($(field, ".eo-field__error").textContent).toBe("Required");
    expect(field.classList.contains("eo-field--invalid")).toBe(true);

    host.error.set(null);
    await fixture.whenStable();
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    expect($(field, ".eo-field__hint").textContent).toBe("hint");
  });

  it("supports selects inside a field", async () => {
    const { root, host } = await render(Host);
    const select = $<HTMLSelectElement>(root, "#country-field select");

    expect(select.value).toBe("jp");
    select.value = "ma";
    select.dispatchEvent(new Event("change"));
    expect(host.country).toBe("ma");
  });

  it("styles checkbox, radio and switch while leaving forms in charge", async () => {
    const { root, host, fixture } = await render(Host);
    const checkbox = $<HTMLInputElement>(root, "[eoCheckbox]");
    const radio = $<HTMLInputElement>(root, "[eoRadio]");
    const toggle = $<HTMLInputElement>(root, "[eoSwitch]");

    expect([...checkbox.parentElement!.classList].sort().join(" ")).toBe("eo-check eo-check--lg");
    expect(checkbox.classList.contains("eo-checkbox")).toBe(true);
    expect(checkbox.classList.contains("eo-blue")).toBe(true);
    expect(checkbox.checked).toBe(true);
    expect(checkbox.indeterminate).toBe(true);

    host.mixed.set(false);
    await fixture.whenStable();
    expect(checkbox.indeterminate).toBe(false);

    checkbox.click();
    expect(host.remember).toBe(false);

    radio.click();
    expect(host.plan).toBe("pro");
    expect(radio.classList.contains("eo-radio")).toBe(true);

    expect(toggle.getAttribute("role")).toBe("switch");
    toggle.click();
    expect(host.wifi).toBe(true);
  });

  it("keeps the range fill in sync, including values written by forms", async () => {
    const { root, host, fixture } = await render(Host);
    const range = $<HTMLInputElement>(root, "[eoRange]");

    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("10%");

    range.value = "100";
    range.dispatchEvent(new Event("input"));
    expect(host.volume).toBe(100);
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("50%");

    host.volume = 150;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    await fixture.whenStable();
    expect(range.style.getPropertyValue("--eo-range-fill")).toBe("75%");
    expect([...$(root, "[eoSelect]").classList].sort().join(" ")).toBe("eo-select eo-select--block eo-select--sm");
  });
});

describe("surfaces", () => {
  @Component({
    imports: [EOMPONENTS],
    template: `
      <eo-alert color="danger" title="Failed" role="alert">Try again.</eo-alert>
      <article eoCard color="blue">
        <h3 eoCardHeader>Title</h3>
        <div eoCardBody>Body</div>
        <footer eoCardFooter>Footer</footer>
      </article>
      <header eoLandleg color="dark" gradient="radial" size="sm" title="Hello" subtitle="World">
        <div eoLandlegActions><button eoButton>Start</button></div>
      </header>
      <eo-landleg level="2" title="Again" />
      <progress eoProgress color="green" value="3" max="10" aria-label="Upload"></progress>
      <eo-spinner size="lg" />
    `,
  })
  class Host {}

  it("renders alert, card, landleg, progress and spinner", async () => {
    const { root } = await render(Host);
    const alert = $(root, "eo-alert");

    expect([...alert.classList].sort().join(" ")).toBe("eo-alert eo-danger");
    expect($(alert, ".eo-alert__title").textContent).toBe("Failed");
    expect(alert.textContent).toContain("Try again.");
    // Would show up as a tooltip, and be read out twice.
    expect(alert.hasAttribute("title")).toBe(false);

    expect([...$(root, "article").classList].sort().join(" ")).toBe("eo-blue eo-card");
    expect($(root, "h3").className).toBe("eo-card__header");
    expect($(root, "article footer").className).toBe("eo-card__footer");

    const landleg = $(root, "header");

    expect([...landleg.classList].sort().join(" ")).toBe("eo-dark eo-landleg eo-landleg--radial eo-landleg--sm");
    expect($(landleg, "h1").textContent).toBe("Hello");
    expect($(landleg, "h1").hasAttribute("aria-level")).toBe(false);
    expect($(root, "eo-landleg h1").getAttribute("aria-level")).toBe("2");
    expect($(landleg, ".eo-landleg__actions button").textContent).toBe("Start");

    expect([...$(root, "progress").classList].sort().join(" ")).toBe("eo-green eo-progress");
    const spinner = $(root, "eo-spinner");

    expect(spinner.getAttribute("role")).toBe("status");
    expect(spinner.getAttribute("aria-label")).toBe("Loading");
    expect([...spinner.classList].sort().join(" ")).toBe("eo-spinner eo-spinner--lg");
  });
});

describe("overlays", () => {
  @Component({
    imports: [EOMPONENTS],
    template: `
      <dialog eoDialog [(open)]="open" title="Delete?" color="red" (closed)="closed.push($event)">
        Sure?
        <footer eoDialogFooter><button eoButton id="cancel" (click)="open.set(false)">Cancel</button></footer>
      </dialog>

      <details eoDisclosure summary="More" color="violet" name="faq" [(open)]="expanded">Hidden</details>

      <div eoTabs [(selected)]="index" color="blue">
        <div eoTabList aria-label="Sections">
          <button eoTab>One</button>
          <button eoTab disabled>Two</button>
          <button eoTab>Three</button>
          @if (extra()) {
            <button eoTab>Extra</button>
          }
        </div>
        <div eoTabPanel>First</div>
        <div eoTabPanel>Second</div>
        <div eoTabPanel>Third</div>
        @if (extra()) {
          <div eoTabPanel>Bonus</div>
        }
      </div>
    `,
  })
  class Host {
    open = signal(false);
    expanded = signal(false);
    index = signal(0);
    extra = signal(false);
    closed: string[] = [];
  }

  const settle = async (fixture: ComponentFixture<unknown>): Promise<void> => {
    await fixture.whenStable();
    await new Promise(resolve => setTimeout(resolve));
    await fixture.whenStable();
  };

  it("opens and closes the dialog through [(open)]", async () => {
    const { root, host, fixture } = await render(Host);
    const dialog = $<HTMLDialogElement>(root, "dialog");

    expect(dialog.open).toBe(false);
    host.open.set(true);
    await settle(fixture);
    expect(dialog.open).toBe(true);
    expect([...dialog.classList].sort().join(" ")).toBe("eo-dialog eo-red");
    expect(root.querySelector(`#${dialog.getAttribute("aria-labelledby")}`)?.textContent).toBe("Delete?");
    expect($(dialog, "footer").className).toBe("eo-dialog__footer");

    $(dialog, "#cancel").click();
    await settle(fixture);
    expect(dialog.open).toBe(false);

    host.open.set(true);
    await settle(fixture);
    $(dialog, ".eo-dialog__close").click();
    await settle(fixture);
    expect(host.open()).toBe(false);
    expect(host.closed).toHaveLength(2);
  });

  it("binds the disclosure", async () => {
    const { root, host, fixture } = await render(Host);
    const details = $<HTMLDetailsElement>(root, "details");

    expect([...details.classList].sort().join(" ")).toBe("eo-disclosure eo-violet");
    expect($(details, "summary").textContent).toBe("More");
    expect(details.open).toBe(false);

    details.open = true;
    details.dispatchEvent(new Event("toggle"));
    expect(host.expanded()).toBe(true);
    await settle(fixture);

    host.expanded.set(false);
    await settle(fixture);
    expect(details.open).toBe(false);
  });

  it("runs tabs: click, keyboard, binding and late additions", async () => {
    const { root, host, fixture } = await render(Host);

    await settle(fixture);
    const tabs = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>("[role=\"tab\"]")];
    const visible = (): string =>
      [...root.querySelectorAll<HTMLElement>("[role=\"tabpanel\"]")].filter(p => !p.hidden).map(p => p.textContent).join();

    expect(tabs()[0]!.getAttribute("aria-selected")).toBe("true");
    expect(tabs()[0]!.getAttribute("type")).toBe("button");
    expect(visible()).toBe("First");

    tabs()[2]!.click();
    expect(host.index()).toBe(2);
    expect(visible()).toBe("Third");

    tabs()[2]!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(host.index()).toBe(0);

    host.index.set(2);
    await settle(fixture);
    expect(visible()).toBe("Third");

    host.extra.set(true);
    await settle(fixture);
    tabs()[3]!.click();
    expect(visible()).toBe("Bonus");
  });
});

describe("theme", () => {
  it("exposes the page theme as signals", async () => {
    const theme = TestBed.inject(EoThemeService);

    expect(theme.theme()).toBeNull();
    expect(theme.resolved()).toBe("light");

    theme.toggle();
    await new Promise(resolve => setTimeout(resolve));
    expect(theme.theme()).toBe("dark");

    setTheme("light");
    await new Promise(resolve => setTimeout(resolve));
    expect(theme.resolved()).toBe("light");
  });

  it("configures the library at start-up", async () => {
    TestBed.configureTestingModule({
      providers: [provideEOmponents({ theme: "dark", tokens: { radius: "8px" } })],
    });
    await TestBed.inject(EoThemeService);
    await new Promise(resolve => setTimeout(resolve));

    expect(document.documentElement.getAttribute("data-eo-theme")).toBe("dark");
    expect(document.documentElement.style.getPropertyValue("--eo-radius")).toBe("8px");
  });
});
