import type { DoCheck } from "@angular/core";
import { computed, Directive, ElementRef, inject } from "@angular/core";
import { classes, syncRange } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A slider whose track fills up to the thumb: `<input type="range" eoRange />`.
 */
@Directive({
  selector: "input[type=range][eoRange]",
  host: {
    "(input)": "sync()",
  },
})
export class EoRange extends EoAccent implements DoCheck {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  private last?: string;

  protected readonly hostClass = computed(() => classes.range({ color: this.color() }));

  /**
   * @description
   * Forms write the value without firing an event, so the fill is re-checked on every pass.
   */
  ngDoCheck(): void {
    const { value, min, max } = this.element;
    const key = `${value}|${min}|${max}`;

    if (key !== this.last) {
      this.last = key;
      this.sync();
    }
  }

  protected sync(): void {
    syncRange(this.element);
  }
}
