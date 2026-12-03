import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';

/** Particle counts by density. */
const COUNTS = { low: 12, medium: 24, high: 40 } as const;

/** Spread, size, speed and sway of one particle; deterministic, so server and client agree. */
export interface TtParticle {
  x: string;
  size: string;
  duration: string;
  delay: string;
  sway: string;
}

export function particles(count: number): TtParticle[] {
  return Array.from({ length: count }, (_, i) => {
    const duration = 9 + ((i * 5) % 7);
    return {
      x: `${String((i * 37 + 11) % 100)}%`,
      size: `${String(0.75 + ((i * 3) % 5) * 0.2)}rem`,
      duration: `${String(duration)}s`,
      // A negative delay starts each particle mid-way, so the screen is never empty.
      delay: `-${((i * 1.7) % duration).toFixed(1)}s`,
      sway: `${String(((i * 13) % 9) - 4)}rem`,
    };
  });
}

/**
 * Particles drifting over the page in the active seasonal theme: snowflakes, bats, daisies or
 * plum blossoms. Decorative and never in the pointer's way. Under reduced motion the particles
 * stand still; in forced colors and print they disappear.
 *
 * Moving content that lasts more than 5 seconds needs a way to pause it (WCAG 2.2.2): bind
 * `running` to a control the user can reach, such as a switch in the page settings.
 *
 * ```html
 * <tt-ambient [running]="effects()" />
 * <section style="position: relative"><tt-ambient contained density="low" /> …</section>
 * ```
 */
@Component({
  selector: 'tt-ambient',
  template: `
    @for (p of particles(); track $index) {
      <span
        [style.--x]="p.x"
        [style.--size]="p.size"
        [style.--duration]="p.duration"
        [style.--delay]="p.delay"
        [style.--sway]="p.sway"
      ></span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'tt-ambient',
    'aria-hidden': 'true',
    '[attr.data-tt-paused]': 'running() ? null : ""',
    '[attr.data-tt-contained]': 'contained() ? "" : null',
  },
})
export class TtAmbient {
  /** How many particles: 12, 24 or 40. */
  readonly density = input<keyof typeof COUNTS>('medium');
  /** `false` pauses the particles where they are. */
  readonly running = input(true, { transform: booleanAttribute });
  /** Fill the nearest positioned ancestor instead of the viewport. */
  readonly contained = input(false, { transform: booleanAttribute });

  protected readonly particles = computed(() => particles(COUNTS[this.density()]));
}
