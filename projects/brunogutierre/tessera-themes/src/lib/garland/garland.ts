import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * The active seasonal theme's garland: Christmas lights, Halloween or Easter pennants, or Lunar
 * New Year lanterns, repeated across the width of its container. Decorative: hidden from
 * assistive technology, in forced colors and in print. It twinkles for 4 seconds after it
 * appears, then stays still.
 *
 * ```html
 * <header><tt-garland /> …</header>
 * ```
 *
 * Height: `--tt-garland-size` (1.5rem). Outside the seasonal themes it draws nothing.
 */
@Component({
  selector: 'tt-garland',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tt-garland', 'aria-hidden': 'true' },
})
export class TtGarland {}
