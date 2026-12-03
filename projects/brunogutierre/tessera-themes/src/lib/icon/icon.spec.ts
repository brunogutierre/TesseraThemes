import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { commands } from 'vitest/browser';
import { loadStyles } from '../../test-utils/styles';
import { TtIcon } from './icon';
import { TT_ICONS } from './icons';
import type { TtIconName } from './icons';

@Component({
  imports: [TtIcon],
  template: `<p style="font-size: 16px"><tt-icon [name]="name()" [label]="label()" /></p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly name = signal<TtIconName>('christmas:snowflake');
  readonly label = signal<string | undefined>(undefined);
}

const ALL_NAMES = Object.entries(TT_ICONS).flatMap(([theme, icons]) =>
  icons.map((icon) => `${theme}:${icon}` as TtIconName),
);

async function render(): Promise<{ host: Host; icon: HTMLElement; stable: () => Promise<void> }> {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const icon = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('tt-icon')!;
  return { host: fixture.componentInstance, icon, stable: () => fixture.whenStable() };
}

beforeAll(loadStyles);

describe('TtIcon', () => {
  it('is decorative without a label', async () => {
    const { icon } = await render();
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(icon.hasAttribute('role')).toBe(false);
  });

  it('is an image named by its label', async () => {
    const { host, icon, stable } = await render();
    host.label.set('Holiday sale');
    await stable();
    expect(icon.getAttribute('role')).toBe('img');
    expect(icon.getAttribute('aria-label')).toBe('Holiday sale');
    expect(icon.hasAttribute('aria-hidden')).toBe(false);
  });

  it('draws the file named after its theme and icon', async () => {
    const { host, icon, stable } = await render();
    expect(getComputedStyle(icon).backgroundImage).toContain('/art/christmas/icon-snowflake.svg');
    host.name.set('lunar-new-year:plum-blossom');
    await stable();
    expect(getComputedStyle(icon).backgroundImage).toContain(
      '/art/lunar-new-year/icon-plum-blossom.svg',
    );
  });

  it('follows the font size, and --tt-icon-size overrides it', async () => {
    const { icon } = await render();
    expect(icon.getBoundingClientRect().width).toBe(24);
    icon.style.setProperty('--tt-icon-size', '40px');
    expect(icon.getBoundingClientRect().height).toBe(40);
  });

  it('has a drawing for every name, and a name for every drawing', async () => {
    const css = await commands.readFile(
      'projects/brunogutierre/tessera-themes/styles/components/icon.css',
    );
    const styled = [...css.matchAll(/data-tt-icon='([a-z-]+:[a-z-]+)'/g)].map((m) => m[1]);
    expect(styled.sort()).toEqual([...ALL_NAMES].sort());
    for (const name of ALL_NAMES) {
      const [theme = '', icon = ''] = name.split(':');
      const svg = await commands.readFile(
        `projects/brunogutierre/tessera-themes/styles/art/${theme}/icon-${icon}.svg`,
      );
      expect(svg, name).toContain('viewBox="0 0 24 24"');
    }
  });
});
