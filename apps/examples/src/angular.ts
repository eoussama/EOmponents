/* eslint-disable perfectionist/sort-imports -- the compiler must load before the Angular packages it compiles */

// The JIT compiler keeps this example free of the Angular CLI; a real
// application is compiled ahead of time and does not need this import.
import "@angular/compiler";

import { Component, inject, provideZonelessChangeDetection, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { bootstrapApplication } from "@angular/platform-browser";
import { EOMPONENTS, EoThemeService } from "@eoussama/eomponents-angular";
import "@eoussama/eomponents/css";



@Component({
  selector: "app-root",
  imports: [EOMPONENTS, FormsModule],
  template: `
    <main class="eo-container eo-stack eo-p-4">
      <h1>Angular</h1>

      <eo-field label="Name" color="blue">
        <input eoInput id="name" [ngModel]="name()" (ngModelChange)="name.set($event)" />
      </eo-field>
      <label eoCheck>
        <input type="checkbox" eoCheckbox id="agree" color="green" [ngModel]="agree()" (ngModelChange)="agree.set($event)" />
        I agree
      </label>
      <input type="range" eoRange id="volume" color="blue" aria-label="Volume" [ngModel]="volume()" (ngModelChange)="volume.set($event)" />

      <div eoTabs [(selected)]="tab" color="violet">
        <div eoTabList aria-label="Sections">
          <button eoTab>One</button>
          <button eoTab>Two</button>
          <button eoTab>Three</button>
        </div>
        <div eoTabPanel>First</div>
        <div eoTabPanel>Second</div>
        <div eoTabPanel>Third</div>
      </div>

      <div class="eo-cluster">
        <button eoButton id="open" color="red" (click)="open.set(true)">Open dialog</button>
        <button eoButton id="theme" (click)="theme.toggle()">Toggle theme</button>
      </div>

      <dialog eoDialog [(open)]="open" title="Delete project?" color="red" dismissOnBackdrop>
        This cannot be undone.
        <footer eoDialogFooter>
          <button eoButton id="cancel" variant="ghost" (click)="open.set(false)">Cancel</button>
        </footer>
      </dialog>

      <output id="state">{{ state() }}</output>
    </main>
  `,
})
class App {
  protected readonly theme = inject(EoThemeService);

  protected readonly name = signal("");
  protected readonly agree = signal(false);
  protected readonly volume = signal(40);
  protected readonly tab = signal(0);
  protected readonly open = signal(false);

  protected state(): string {
    return JSON.stringify({
      name: this.name(),
      agree: this.agree(),
      volume: Number(this.volume()),
      tab: this.tab(),
      open: this.open(),
      theme: this.theme.theme(),
    });
  }
}

void bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] });
