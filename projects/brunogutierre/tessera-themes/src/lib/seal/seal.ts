import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TtIcon } from '../icon/icon';
import type { TtIconName } from '../icon/icons';

/**
 * A festive seal: a short label such as "-20%", "New" or "Sold out" in a round badge or an
 * outlined stamp, tilted like a sticker. The label is real text, read by assistive technology
 * in place; the optional icon is decorative.
 *
 * ```html
 * <tt-seal>-20%</tt-seal>
 * <tt-seal shape="stamp" icon="christmas:gift">Gift ready</tt-seal>
 * ```
 *
 * Colors come from the active seasonal theme (`--tt-seal-fill`, `--tt-seal-ink`), and from
 * Tessera's primary colors in any other theme. Size: `--tt-seal-size` (5.5rem); tilt:
 * `--tt-seal-rotate` (-8deg). Keep the label short: two lines of words up to about 6 letters
 * ("-20%", "Gift ready", "Sold out"); words never break inside.
 */
@Component({
  selector: 'tt-seal',
  imports: [TtIcon],
  template: `
    @if (icon(); as icon) {
      <tt-icon [name]="icon" />
    }
    <span><ng-content /></span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tt-seal', '[attr.data-tt-shape]': 'shape()' },
})
export class TtSeal {
  /** `round`: a filled badge. `stamp`: an outlined postmark. */
  readonly shape = input<'round' | 'stamp'>('round');
  /** A festive icon above the label. */
  readonly icon = input<TtIconName>();
}
