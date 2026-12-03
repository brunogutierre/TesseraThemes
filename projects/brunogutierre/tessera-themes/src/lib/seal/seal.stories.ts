import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { TesButton, TesCard } from '@brunogutierre/tessera';
import { TtSeal } from './seal';

const meta: Meta<TtSeal & { label: string }> = {
  title: 'Components/Seal',
  component: TtSeal,
  decorators: [moduleMetadata({ imports: [TtSeal, TesCard, TesButton] })],
  argTypes: { shape: { control: 'inline-radio', options: ['round', 'stamp'] } },
};
export default meta;
type Story = StoryObj<TtSeal & { label: string }>;

export const Playground: Story = {
  args: { shape: 'round', label: '-20%' },
  render: (args) => ({
    props: args,
    template: `<tt-seal [shape]="shape" [icon]="icon">{{ label }}</tt-seal>`,
  }),
};

/** Both shapes, with and without an icon. Switch the theme in the toolbar to recolor them. */
export const Shapes: Story = {
  render: () => ({
    template: `
      <div class="sb-row" style="gap: 1.5rem">
        <tt-seal>-20%</tt-seal>
        <tt-seal icon="christmas:gift">Gift ready</tt-seal>
        <tt-seal shape="stamp">Sold out</tt-seal>
        <tt-seal shape="stamp" icon="halloween:pumpkin">Hot deal</tt-seal>
        <tt-seal icon="lunar-new-year:lantern" style="--tt-seal-size: 7rem">New year</tt-seal>
      </div>`,
  }),
};

/** A seal in the corner of a product card. */
export const OnACard: Story = {
  render: () => ({
    template: `
      <article tes-card style="position: relative; max-inline-size: 18rem">
        <tt-seal style="position: absolute; inset-block-start: 0.75rem; inset-inline-end: 0.75rem; --tt-seal-size: 4.5rem">-30%</tt-seal>
        <h3 style="margin-block-start: 0">Winter coat</h3>
        <p><s>$180</s>&nbsp;<strong>$126</strong></p>
        <button tes-button variant="primary">Add to cart</button>
      </article>`,
  }),
};
