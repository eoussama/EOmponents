import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CONTRAST_THRESHOLD,
  accentStyle,
  autoInit,
  classes,
  configure,
  contrast,
  cx,
  getTheme,
  getToken,
  onColor,
  onThemeChange,
  parseColor,
  rangePercent,
  resolveTheme,
  setPrefix,
  setTheme,
  tabs,
  toOklch,
  toggleTheme,
} from '../src';

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.removeAttribute('style');
  document.documentElement.removeAttribute('data-eo-theme');
  setPrefix('eo');
});

describe('class builders', () => {
  it('joins class values', () => {
    expect(cx('a', false, null, ['b', { c: true, d: 0 }], undefined, 'e')).toBe('a b c e');
  });

  it('builds component classes', () => {
    expect(classes.btn()).toBe('eo-btn');
    expect(classes.btn({ color: 'blue', size: 'lg', variant: 'invert', block: true })).toBe(
      'eo-btn eo-btn--invert eo-btn--lg eo-btn--block eo-blue',
    );
    expect(classes.btn({ size: 'md', variant: 'solid' })).toBe('eo-btn');
    expect(classes.cig({ round: true, variant: 'invert', color: 'red' })).toBe(
      'eo-cig eo-cig--invert eo-cig--round eo-red',
    );
    expect(classes.landleg({ size: 'full', gradient: 'radial', color: 'dark' })).toBe(
      'eo-landleg eo-landleg--full eo-landleg--radial eo-dark',
    );
    expect(classes.fieldInput()).toBe('eo-field__input');
    expect(classes.tabs({ vertical: true })).toBe('eo-tabs eo-tabs--vertical');
  });

  it('applies arbitrary colours inline instead of as a class', () => {
    expect(classes.btn({ color: '#ff00aa' })).toBe('eo-btn');
    expect(accentStyle('blue')).toBeUndefined();
    expect(accentStyle(undefined)).toBeUndefined();
    expect(accentStyle('#ffffff')).toEqual({
      '--eo-accent': '#ffffff',
      '--eo-on-accent': 'oklch(0.14 0 89.88)',
    });
    expect(accentStyle('var(--brand)')).toEqual({ '--eo-accent': 'var(--brand)' });
  });

  it('follows a custom prefix', () => {
    setPrefix('ui');
    expect(classes.btn({ color: 'blue', size: 'sm' })).toBe('ui-btn ui-btn--sm ui-blue');
    expect(accentStyle('#000')).toHaveProperty('--ui-accent', '#000');
    expect(() => setPrefix('9 lives')).toThrow(TypeError);
  });
});

describe('colour', () => {
  it('parses the common notations', () => {
    expect(parseColor('#428bca')).toEqual([66, 139, 202]);
    expect(parseColor('#fff')).toEqual([255, 255, 255]);
    expect(parseColor('#428bcaff')).toEqual([66, 139, 202]);
    expect(parseColor('rgb(66, 139, 202)')).toEqual([66, 139, 202]);
    expect(parseColor('rgb(66 139 202 / 50%)')).toEqual([66, 139, 202]);
    expect(parseColor('var(--nope)')).toBeNull();
  });

  it('converts to OKLCH', () => {
    const blue = toOklch([66, 139, 202]);
    expect(blue.l).toBeCloseTo(0.62, 1);
    expect(blue.h).toBeGreaterThan(240);
    expect(blue.h).toBeLessThan(260);
    expect(toOklch([255, 255, 255]).l).toBeCloseTo(1, 3);
    expect(toOklch([0, 0, 0]).l).toBeCloseTo(0, 3);
  });

  it('measures contrast', () => {
    expect(contrast('#000', '#fff')).toBeCloseTo(21, 5);
    expect(contrast('#fff', '#fff')).toBeCloseTo(1, 5);
    expect(contrast('var(--x)', '#fff')).toBeNull();
  });

  it('picks light ink on dark colours and dark ink on light ones', () => {
    expect(onColor('#1f2931')).toMatch(/^oklch\(0\.98 /);
    expect(onColor('#773aac')).toMatch(/^oklch\(0\.98 /);
    expect(onColor('#f8b806')).toMatch(/^oklch\(0\.14 /);
    expect(onColor('#f5f5f5')).toMatch(/^oklch\(0\.14 /);
    expect(onColor('var(--x)')).toBeNull();
    expect(CONTRAST_THRESHOLD).toBe(0.58);
  });
});

describe('configure', () => {
  it('sets colours, tokens and spacing as custom properties', () => {
    configure({ colors: { blue: '#2563eb' }, tokens: { radius: '8px', 'key-depth': 5 }, spacing: { 3: '2rem' } });
    const style = document.documentElement.style;

    expect(style.getPropertyValue('--eo-color-blue')).toBe('#2563eb');
    expect(style.getPropertyValue('--eo-on-blue')).toMatch(/^oklch\(0\.98 /);
    expect(style.getPropertyValue('--eo-radius')).toBe('8px');
    expect(style.getPropertyValue('--eo-key-depth')).toBe('5');
    expect(style.getPropertyValue('--eo-space-3')).toBe('2rem');
    expect(getToken('radius')).toBe('8px');
  });

  it('restores exactly what it changed', () => {
    document.documentElement.style.setProperty('--eo-radius', '1px');
    document.documentElement.style.setProperty('--untouched', 'yes');
    setTheme('light');

    const restore = configure({ theme: 'dark', colors: { red: '#f00' }, tokens: { radius: '9px' } });
    expect(getTheme()).toBe('dark');
    restore();

    const style = document.documentElement.style;
    expect(style.getPropertyValue('--eo-radius')).toBe('1px');
    expect(style.getPropertyValue('--eo-color-red')).toBe('');
    expect(style.getPropertyValue('--eo-on-red')).toBe('');
    expect(style.getPropertyValue('--untouched')).toBe('yes');
    expect(getTheme()).toBe('light');
  });

  it('can scope changes to a subtree', () => {
    const section = document.body.appendChild(document.createElement('section'));
    configure({ target: section, theme: 'dark', tokens: { radius: '0' } });

    expect(section.getAttribute('data-eo-theme')).toBe('dark');
    expect(section.style.getPropertyValue('--eo-radius')).toBe('0');
    expect(document.documentElement.style.getPropertyValue('--eo-radius')).toBe('');
    expect(getTheme()).toBeNull();
  });
});

describe('theme', () => {
  it('sets, resolves and toggles', () => {
    expect(getTheme()).toBeNull();
    expect(resolveTheme()).toBe('light');

    setTheme('dark');
    expect(document.documentElement.getAttribute('data-eo-theme')).toBe('dark');
    expect(toggleTheme()).toBe('light');
    expect(toggleTheme()).toBe('dark');

    setTheme(null);
    expect(document.documentElement.hasAttribute('data-eo-theme')).toBe(false);
  });

  it('resolves auto from the operating system', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('dark'), addEventListener() {}, removeEventListener() {} }));
    setTheme('auto');
    expect(resolveTheme()).toBe('dark');
    vi.unstubAllGlobals();
  });

  it('notifies listeners, including on direct attribute changes', async () => {
    const seen: string[] = [];
    const stop = onThemeChange(({ resolved }) => seen.push(resolved));

    setTheme('dark');
    await Promise.resolve();
    document.documentElement.setAttribute('data-eo-theme', 'light');
    await Promise.resolve();
    stop();
    setTheme('dark');
    await Promise.resolve();

    expect(seen).toEqual(['dark', 'light']);
  });
});

describe('tabs', () => {
  let root: HTMLElement;

  const tab = (index: number): HTMLElement => root.querySelectorAll<HTMLElement>('[role="tab"]')[index]!;
  const panel = (index: number): HTMLElement => root.querySelectorAll<HTMLElement>('[role="tabpanel"]')[index]!;
  const press = (index: number, key: string): void => {
    tab(index).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  };

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="eo-tabs" data-eo-tabs>
        <div role="tablist">
          <button role="tab">One</button>
          <button role="tab" disabled>Two</button>
          <button role="tab">Three</button>
        </div>
        <div role="tabpanel">1</div>
        <div role="tabpanel">2</div>
        <div role="tabpanel">3</div>
      </div>`;
    root = document.querySelector<HTMLElement>('.eo-tabs')!;
  });

  it('wires ids, ARIA and visibility', () => {
    const controller = tabs(root);

    expect(controller.selected).toBe(0);
    expect(tab(0).getAttribute('aria-selected')).toBe('true');
    expect(tab(0).tabIndex).toBe(0);
    expect(tab(2).tabIndex).toBe(-1);
    expect(tab(0).getAttribute('aria-controls')).toBe(panel(0).id);
    expect(panel(0).getAttribute('aria-labelledby')).toBe(tab(0).id);
    expect(panel(0).hidden).toBe(false);
    expect(panel(2).hidden).toBe(true);
    expect(tabs(root)).toBe(controller);
  });

  it('selects on click and reports the change', () => {
    const onChange = vi.fn();
    const heard = vi.fn();
    root.addEventListener('eo:change', heard);
    tabs(root, { onChange });

    tab(2).click();
    expect(panel(2).hidden).toBe(false);
    expect(panel(0).hidden).toBe(true);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ index: 2 }));
    expect(heard).toHaveBeenCalledTimes(1);

    tab(2).click();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('moves with the keyboard, skipping disabled tabs and wrapping', () => {
    const controller = tabs(root);

    press(0, 'ArrowRight');
    expect(controller.selected).toBe(2);
    expect(document.activeElement).toBe(tab(2));

    press(2, 'ArrowRight');
    expect(controller.selected).toBe(0);

    press(0, 'ArrowLeft');
    expect(controller.selected).toBe(2);

    press(2, 'Home');
    expect(controller.selected).toBe(0);

    press(0, 'End');
    expect(controller.selected).toBe(2);
  });

  it('ignores disabled tabs', () => {
    const controller = tabs(root);
    tab(1).click();
    controller.select(1);
    expect(controller.selected).toBe(0);
  });

  it('only moves focus in manual activation', () => {
    const controller = tabs(root, { activation: 'manual' });
    press(0, 'ArrowRight');
    expect(document.activeElement).toBe(tab(2));
    expect(controller.selected).toBe(0);
  });

  it('honours an initial selection and picks up new tabs on refresh', () => {
    const controller = tabs(root, { selected: 2 });
    expect(controller.selected).toBe(2);

    root.querySelector('[role="tablist"]')!.insertAdjacentHTML('beforeend', '<button role="tab">Four</button>');
    root.insertAdjacentHTML('beforeend', '<div role="tabpanel">4</div>');
    controller.refresh();
    controller.select(3);

    expect(panel(3).hidden).toBe(false);
    expect(tab(3).getAttribute('aria-controls')).toBe(panel(3).id);
  });

  it('notices tabs added later on its own', async () => {
    const controller = tabs(root);
    root.querySelector('[role="tablist"]')!.insertAdjacentHTML('beforeend', '<button role="tab">Four</button>');
    root.insertAdjacentHTML('beforeend', '<div role="tabpanel">4</div>');
    await new Promise((resolve) => setTimeout(resolve));

    expect(tab(3).getAttribute('aria-selected')).toBe('false');
    expect(panel(3).hidden).toBe(true);
    controller.select(3);
    expect(panel(3).hidden).toBe(false);
  });

  it('keeps nested tab sets independent', () => {
    panel(0).innerHTML = `
      <div class="eo-tabs" id="inner">
        <div role="tablist"><button role="tab">A</button><button role="tab">B</button></div>
        <div role="tabpanel">a</div><div role="tabpanel">b</div>
      </div>`;
    const outer = tabs(root);
    const inner = tabs(document.getElementById('inner')!);

    inner.select(1);
    expect(outer.selected).toBe(0);
    expect(document.querySelectorAll('#inner [role="tabpanel"]')[0]!.hasAttribute('hidden')).toBe(true);
    expect(panel(0).hidden).toBe(false);
  });

  it('stops reacting once destroyed', () => {
    const controller = tabs(root);
    controller.destroy();
    tab(2).click();
    expect(panel(2).hidden).toBe(true);
  });
});

describe('autoInit', () => {
  it('initialises tabs and ranges found in the page', () => {
    document.body.innerHTML = `
      <div data-eo-tabs><div role="tablist"><button role="tab">A</button></div><div role="tabpanel">a</div></div>
      <input type="range" class="eo-range" min="0" max="200" value="50" />`;
    autoInit();

    const range = document.querySelector<HTMLInputElement>('.eo-range')!;
    expect(document.querySelector('[role="tab"]')!.getAttribute('aria-selected')).toBe('true');
    expect(range.style.getPropertyValue('--eo-range-fill')).toBe('25%');

    range.value = '150';
    range.dispatchEvent(new Event('input', { bubbles: true }));
    expect(range.style.getPropertyValue('--eo-range-fill')).toBe('75%');
    expect(rangePercent(range)).toBe(75);
  });

  it('opens and closes dialogs from data attributes', () => {
    document.body.innerHTML = `
      <button data-eo-open="d">Open</button>
      <dialog id="d"><button data-eo-close="saved">Close</button></dialog>`;
    const dialog = document.querySelector('dialog')!;
    dialog.showModal ??= function showModal(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    dialog.close ??= function close(this: HTMLDialogElement, value?: string) {
      this.removeAttribute('open');
      if (value !== undefined) this.returnValue = value;
    };
    autoInit();

    document.querySelector<HTMLElement>('[data-eo-open]')!.click();
    expect(dialog.open).toBe(true);

    document.querySelector<HTMLElement>('[data-eo-close]')!.click();
    expect(dialog.open).toBe(false);
    expect(dialog.returnValue).toBe('saved');
  });

  it('toggles the theme from a data attribute', () => {
    document.body.innerHTML = '<button data-eo-theme-toggle>Theme</button>';
    autoInit();
    document.querySelector('button')!.click();
    expect(getTheme()).toBe('dark');
  });
});
