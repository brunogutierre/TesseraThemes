import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';
import { TtShowcaseStorefront } from './storefront';

/**
 * A storefront for a fictional shop in each seasonal theme. Each story pins its theme; the
 * toolbar's mode (and the story test runner's) still switches light and dark.
 */
const meta: Meta = {
  title: 'Showcase',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

function storefront(season: string): Story {
  return {
    globals: { theme: season },
    render: () => ({
      moduleMetadata: { imports: [TtShowcaseStorefront] },
      template: `<tt-showcase-storefront season="${season}" />`,
    }),
    play: async ({ canvas, canvasElement, userEvent }) => {
      const ambient = canvasElement.querySelector('tt-ambient');
      await userEvent.click(canvas.getByRole('switch', { name: 'Seasonal animations' }));
      await expect(ambient).toHaveAttribute('data-tt-paused');
      await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
      await expect(canvas.getByText('Enter your email')).toBeVisible();
    },
  };
}

export const Christmas: Story = { name: 'Christmas · Gift shop', ...storefront('christmas') };
export const Halloween: Story = { name: 'Halloween · Costume shop', ...storefront('halloween') };
export const Easter: Story = { name: 'Easter · Bakery', ...storefront('easter') };
export const LunarNewYear: Story = {
  name: 'Lunar New Year · Tea house',
  ...storefront('lunar-new-year'),
};
