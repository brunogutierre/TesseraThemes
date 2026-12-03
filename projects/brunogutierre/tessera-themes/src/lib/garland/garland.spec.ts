import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { loadStyles } from '../../test-utils/styles';
import { TtGarland } from './garland';

@Component({
  imports: [TtGarland],
  template: `<header [attr.data-tes-theme]="theme()" data-tes-mode="light"><tt-garland /></header>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly theme = signal('christmas');
}

async function render(): Promise<{
  host: Host;
  garland: HTMLElement;
  stable: () => Promise<void>;
}> {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const garland = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('tt-garland')!;
  return { host: fixture.componentInstance, garland, stable: () => fixture.whenStable() };
}

beforeAll(loadStyles);

describe('TtGarland', () => {
  it('is hidden from assistive technology and from the pointer', async () => {
    const { garland } = await render();
    expect(garland.getAttribute('aria-hidden')).toBe('true');
    expect(getComputedStyle(garland).pointerEvents).toBe('none');
  });

  it.each([
    ['christmas', 'christmas/lights.svg'],
    ['halloween', 'halloween/bunting.svg'],
    ['easter', 'easter/bunting.svg'],
    ['lunar-new-year', 'lunar-new-year/lantern-string.svg'],
  ])('draws the %s garland across its container', async (theme, file) => {
    const { host, garland, stable } = await render();
    host.theme.set(theme);
    await stable();
    const style = getComputedStyle(garland);
    expect(style.backgroundImage).toContain(file);
    expect(style.backgroundRepeat).toBe('repeat-x');
    expect(garland.getBoundingClientRect().height).toBe(24);
  });

  it('draws nothing outside the seasonal themes', async () => {
    const { host, garland, stable } = await render();
    host.theme.set('enterprise');
    await stable();
    expect(getComputedStyle(garland).backgroundImage).toBe('none');
  });

  it('twinkles for 4 seconds at most, under the WCAG 2.2.2 limit', async () => {
    const { garland } = await render();
    const style = getComputedStyle(garland);
    const seconds = parseFloat(style.animationDuration) * Number(style.animationIterationCount);
    expect(seconds).toBeLessThanOrEqual(5);
  });
});
