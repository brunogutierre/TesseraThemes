import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { loadStyles } from '../../test-utils/styles';
import { resolveColor, toRgba } from '../../test-utils/color';
import type { TtIconName } from '../icon/icons';
import { TtSeal } from './seal';

@Component({
  imports: [TtSeal],
  template: `
    <div [attr.data-tes-theme]="theme()" data-tes-mode="light">
      <tt-seal [shape]="shape()" [icon]="icon()">-20%</tt-seal>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly theme = signal('christmas');
  readonly shape = signal<'round' | 'stamp'>('round');
  readonly icon = signal<TtIconName | undefined>(undefined);
}

async function render(): Promise<{ host: Host; seal: HTMLElement; stable: () => Promise<void> }> {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const seal = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('tt-seal')!;
  return { host: fixture.componentInstance, seal, stable: () => fixture.whenStable() };
}

beforeAll(loadStyles);

describe('TtSeal', () => {
  it('reads its label as plain text, with a decorative icon', async () => {
    const { host, seal, stable } = await render();
    host.icon.set('christmas:gift');
    await stable();
    expect(seal.textContent.trim()).toBe('-20%');
    expect(seal.querySelector('tt-icon')?.getAttribute('aria-hidden')).toBe('true');
    expect(seal.hasAttribute('role')).toBe(false);
  });

  it('fills a round seal with the theme seal colors', async () => {
    const { seal } = await render();
    const style = getComputedStyle(seal);
    expect(toRgba(style.backgroundColor)).toEqual(resolveColor('--tt-seal-fill', seal));
    expect(toRgba(style.color)).toEqual(resolveColor('--tt-seal-ink', seal));
  });

  it('draws a stamp as an outline in the fill color', async () => {
    const { host, seal, stable } = await render();
    host.shape.set('stamp');
    await stable();
    const style = getComputedStyle(seal);
    expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(toRgba(style.color)).toEqual(resolveColor('--tt-seal-fill', seal));
    expect(style.borderTopStyle).toBe('double');
  });

  it("uses Tessera's primary colors outside the seasonal themes", async () => {
    const { host, seal, stable } = await render();
    host.theme.set('enterprise');
    await stable();
    const style = getComputedStyle(seal);
    expect(toRgba(style.backgroundColor)).toEqual(resolveColor('--tes-color-primary', seal));
    expect(toRgba(style.color)).toEqual(resolveColor('--tes-color-on-primary', seal));
  });

  it('scales with --tt-seal-size', async () => {
    const { seal } = await render();
    seal.style.setProperty('--tt-seal-rotate', '0deg');
    seal.style.setProperty('--tt-seal-size', '120px');
    expect(seal.getBoundingClientRect().width).toBe(120);
  });
});
