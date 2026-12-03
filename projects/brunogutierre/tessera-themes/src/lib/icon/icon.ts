import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { TtIconName } from './icons';

/**
 * A festive icon: a two-tone illustration from one of the seasonal themes. Decorative by
 * default (hidden from assistive technology); give it a `label` when the icon alone carries
 * meaning.
 *
 * ```html
 * <tt-icon name="christmas:snowflake" />
 * <tt-icon name="halloween:pumpkin" label="Halloween sale" />
 * ```
 *
 * Icons keep their own colors, whatever the active theme. Size: `1.5em`, or `--tt-icon-size`.
 * The drawing comes from `styles/components/icon.css` (part of `tessera-themes.css`), so final art
 * replaces a file without a code change.
 */
@Component({
  selector: 'tt-icon',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'tt-icon',
    '[attr.data-tt-icon]': 'name()',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() ?? null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
  },
})
export class TtIcon {
  readonly name = input.required<TtIconName>();
  /** Accessible name. Without it the icon is decorative. */
  readonly label = input<string>();
}
