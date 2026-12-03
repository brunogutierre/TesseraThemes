import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { TesChoice, TesSwitch } from '@brunogutierre/tessera';
import { TtAmbient } from './ambient';
import { TtGarland } from '../garland/garland';
import { TtSeal } from '../seal/seal';

const meta: Meta<TtAmbient> = {
  title: 'Components/Garland and ambient',
  component: TtAmbient,
  decorators: [moduleMetadata({ imports: [TtAmbient, TtGarland, TtSeal, TesSwitch, TesChoice] })],
  argTypes: { density: { control: 'inline-radio', options: ['low', 'medium', 'high'] } },
};
export default meta;
type Story = StoryObj<TtAmbient>;

/** A garland across a hero, with particles drifting inside it. Switch themes in the toolbar. */
export const Hero: Story = {
  args: { density: 'medium', running: true },
  render: (args) => ({
    props: args,
    template: `
      <section style="position: relative; overflow: hidden; block-size: 22rem; border-radius: var(--tes-radius-lg); background: var(--tes-color-surface); border: 1px solid var(--tes-color-border)">
        <tt-garland />
        <tt-ambient contained [density]="density" [running]="running" />
        <div style="position: relative; z-index: 2; display: grid; place-items: center; gap: 1rem; padding: 3rem 1rem; text-align: center">
          <h2 style="margin: 0; font-size: 2rem">Seasonal sale</h2>
          <p style="margin: 0">Everything in the store, this week only.</p>
          <tt-seal>-30%</tt-seal>
        </div>
      </section>`,
  }),
};

/** WCAG 2.2.2: moving content needs a pause control. Bind \`running\` to a switch. */
export const WithPauseControl: Story = {
  render: () => ({
    props: { running: true },
    template: `
      <section style="position: relative; overflow: hidden; block-size: 16rem; background: var(--tes-color-surface)">
        <tt-ambient contained density="low" [running]="running" />
        <label tes-choice style="position: relative; z-index: 2; margin: 1rem">
          <input type="checkbox" tes-switch [checked]="running" (change)="running = !running" />
          Seasonal animations
        </label>
      </section>`,
  }),
};
