import { computed, Directive } from "@angular/core";
import { classes } from "@eoussama/eomponents";

import { EoAccent } from "./accent.directive";



/**
 * @description
 * A surface grouping related content. Its `color` draws a bar along the top edge.
 *
 * @example
 * <article eoCard color="blue">
 *   <h3 eoCardHeader>Title</h3>
 *   <div eoCardBody>…</div>
 *   <footer eoCardFooter>…</footer>
 * </article>
 */
@Directive({
  selector: "[eoCard]",
})
export class EoCard extends EoAccent {
  protected readonly hostClass = computed(() => classes.card({ color: this.color() }));
}

/**
 * @description
 * The heading of a card.
 */
@Directive({ selector: "[eoCardHeader]", host: { "[class]": "hostClass" } })
export class EoCardHeader {
  protected readonly hostClass = classes.cardHeader();
}

/**
 * @description
 * The content of a card.
 */
@Directive({ selector: "[eoCardBody]", host: { "[class]": "hostClass" } })
export class EoCardBody {
  protected readonly hostClass = classes.cardBody();
}

/**
 * @description
 * The footer of a card, usually buttons.
 */
@Directive({ selector: "[eoCardFooter]", host: { "[class]": "hostClass" } })
export class EoCardFooter {
  protected readonly hostClass = classes.cardFooter();
}
