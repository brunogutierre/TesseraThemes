import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { TtIcon } from './icon';
import { TT_ICONS } from './icons';
import type { TtIconName } from './icons';

const ALL_NAMES = Object.entries(TT_ICONS).flatMap(([theme, icons]) =>
  icons.map((icon) => `${theme}:${icon}` as TtIconName),
);

const meta: Meta<TtIcon> = {
  title: 'Components/Icon',
  component: TtIcon,
  decorators: [moduleMetadata({ imports: [TtIcon] })],
  argTypes: { name: { control: 'select', options: ALL_NAMES } },
};
export default meta;
type Story = StoryObj<TtIcon>;

export const Playground: Story = {
  args: { name: 'christmas:snowflake', label: 'Snowflake' },
  render: (args) => ({
    props: args,
    template: `<tt-icon [name]="name" [label]="label" style="--tt-icon-size: 4rem" />`,
  }),
};

/** All 56 icons, by theme. They keep their colors in every theme and mode. */
export const AllIcons: Story = {
  render: () => ({
    props: { themes: Object.entries(TT_ICONS) },
    template: `
      @for (entry of themes; track entry[0]) {
        <h3 style="margin-block: 1rem 0.5rem; text-transform: capitalize">{{ entry[0].replaceAll('-', ' ') }}</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr)); gap: 0.75rem">
          @for (icon of entry[1]; track icon) {
            <figure style="display: grid; justify-items: center; gap: 0.25rem; margin: 0">
              <tt-icon [name]="entry[0] + ':' + icon" style="--tt-icon-size: 2.5rem" />
              <figcaption style="font-size: 0.75rem">{{ icon }}</figcaption>
            </figure>
          }
        </div>
      }`,
  }),
};

/** Next to text, an icon takes the text's size. */
export const InText: Story = {
  render: () => ({
    template: `
      <p style="font-size: 1rem"><tt-icon name="easter:egg" /> Egg hunt starts at 10:00</p>
      <p style="font-size: 1.5rem"><tt-icon name="lunar-new-year:lantern" /> Lantern festival</p>`,
  }),
};
