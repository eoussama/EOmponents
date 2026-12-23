import { ChangeDetectionStrategy, Component, computed, Directive, input } from '@angular/core';
import { classes, type EoColor, type EoSize } from '@eomponents/core';
import { accent } from './shared';

/**
 * A callout. Set `role="alert"` for urgent messages or `role="status"` for
 * polite ones; leave it out for static content.
 *
 *   <eo-alert color="danger" title="Payment failed" role="alert">Try again.</eo-alert>
 */
@Component({
  selector: 'eo-alert, [eoAlert]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
    '[style.display]': '"block"',
  },
  template: `
    @if (title(); as text) {
      <p [class]="titleClass">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EoAlert {
  readonly color = input<EoColor>();
  readonly variant = input<'soft' | 'solid'>();
  readonly title = input<string>();

  protected readonly hostClass = computed(() =>
    classes.alert({ color: this.color(), variant: this.variant() }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
  protected readonly titleClass = classes.alertTitle();
}

/**
 * A surface grouping related content:
 *
 *   <article eoCard color="blue">
 *     <h3 eoCardHeader>Title</h3>
 *     <div eoCardBody>…</div>
 *     <footer eoCardFooter>…</footer>
 *   </article>
 */
@Directive({
  selector: '[eoCard]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoCard {
  /** Draws a coloured bar along the top edge. */
  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.card({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
}

@Directive({ selector: '[eoCardHeader]', host: { '[class]': 'hostClass' } })
export class EoCardHeader {
  protected readonly hostClass = classes.cardHeader();
}

@Directive({ selector: '[eoCardBody]', host: { '[class]': 'hostClass' } })
export class EoCardBody {
  protected readonly hostClass = classes.cardBody();
}

@Directive({ selector: '[eoCardFooter]', host: { '[class]': 'hostClass' } })
export class EoCardFooter {
  protected readonly hostClass = classes.cardFooter();
}

/**
 * The big landing banner:
 *
 *   <header eoLandleg color="dark" gradient="radial" title="Hello" subtitle="World">
 *     <div eoLandlegActions><button eoButton>Start</button></div>
 *   </header>
 */
@Component({
  selector: 'eo-landleg, [eoLandleg]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
  template: `
    @if (title(); as text) {
      <h1 [class]="titleClass">{{ text }}</h1>
    }
    @if (subtitle(); as text) {
      <p [class]="subtitleClass">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EoLandleg {
  readonly color = input<EoColor>();
  readonly size = input<EoSize | 'full'>();
  readonly gradient = input<'linear' | 'radial'>();
  readonly align = input<'center' | 'start'>();
  readonly title = input<string>();
  readonly subtitle = input<string>();

  protected readonly hostClass = computed(() =>
    classes.landleg({
      color: this.color(),
      size: this.size(),
      gradient: this.gradient(),
      align: this.align(),
    }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
  protected readonly titleClass = classes.landlegTitle();
  protected readonly subtitleClass = classes.landlegSubtitle();
}

/** The row of buttons or links under a landleg's text. */
@Directive({ selector: '[eoLandlegActions]', host: { '[class]': 'hostClass' } })
export class EoLandlegActions {
  protected readonly hostClass = classes.landlegActions();
}

/** A progress bar: `<progress eoProgress color="green" value="3" max="10">`. Omit `value` for the indeterminate animation. */
@Directive({
  selector: 'progress[eoProgress]',
  host: {
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoProgress {
  readonly color = input<EoColor>();

  protected readonly hostClass = computed(() => classes.progress({ color: this.color() }));
  protected readonly hostStyle = computed(() => accent(this.color()));
}

/** A loading indicator: `<eo-spinner />` or `<span eoSpinner>`. */
@Directive({
  selector: 'eo-spinner, [eoSpinner]',
  host: {
    role: 'status',
    '[attr.aria-label]': 'label()',
    '[class]': 'hostClass()',
    '[style]': 'hostStyle()',
  },
})
export class EoSpinner {
  readonly color = input<EoColor>();
  readonly size = input<EoSize>();
  /** Announced by screen readers. */
  readonly label = input('Loading');

  protected readonly hostClass = computed(() =>
    classes.spinner({ color: this.color(), size: this.size() }),
  );
  protected readonly hostStyle = computed(() => accent(this.color()));
}
