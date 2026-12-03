import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormField, email, form, required, submit } from '@angular/forms/signals';
import {
  TesButton,
  TesCard,
  TesChoice,
  TesFormField,
  TesInput,
  TesSwitch,
  TesToaster,
} from '@brunogutierre/tessera';
import type { TtThemeName } from '../../lib/core/themes';
import { TtAmbient } from '../../lib/ambient/ambient';
import { TtGarland } from '../../lib/garland/garland';
import { TtIcon } from '../../lib/icon/icon';
import { TtSeal } from '../../lib/seal/seal';
import { SEASONS } from './seasons';

/**
 * A seasonal storefront for a fictional shop: every Tessera component it uses is decorated by
 * the theme, and the tt-* components add the garland, the particles, the seals and the icons.
 */
@Component({
  selector: 'tt-showcase-storefront',
  imports: [
    FormField,
    TesButton,
    TesCard,
    TesChoice,
    TesFormField,
    TesInput,
    TesSwitch,
    TtAmbient,
    TtGarland,
    TtIcon,
    TtSeal,
  ],
  templateUrl: './storefront.html',
  styleUrl: './storefront.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TtShowcaseStorefront {
  readonly #toaster = inject(TesToaster);
  readonly season = input.required<TtThemeName>();
  protected readonly copy = computed(() => SEASONS[this.season()]);

  /** WCAG 2.2.2: the moving particles get a pause control. */
  protected readonly animations = signal(true);

  protected readonly model = signal({ email: '' });
  protected readonly signup = form(this.model, (p) => {
    required(p.email, { message: 'Enter your email' });
    email(p.email, { message: 'Enter an email such as name@example.com' });
  });
  protected readonly emailError = computed(() => {
    const field = this.signup.email();
    return field.touched() ? (field.errors()[0]?.message ?? null) : null;
  });

  protected subscribe(event: Event): void {
    event.preventDefault();
    void submit(this.signup, () => {
      this.#toaster.show({ message: 'You are on the list. See you soon!', tone: 'success' });
      return Promise.resolve();
    });
  }
}
