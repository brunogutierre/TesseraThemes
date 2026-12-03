import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { loadStyles } from '../../test-utils/styles';
import { TtAmbient, particles } from './ambient';

@Component({
  imports: [TtAmbient],
  template: `
    <section
      data-tes-theme="christmas"
      data-tes-mode="light"
      style="position: relative; block-size: 300px"
    >
      <tt-ambient contained [density]="density()" [running]="running()" />
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly density = signal<'low' | 'medium' | 'high'>('low');
  readonly running = signal(true);
}

async function render(): Promise<{
  host: Host;
  ambient: HTMLElement;
  stable: () => Promise<void>;
}> {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const ambient = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('tt-ambient')!;
  return { host: fixture.componentInstance, ambient, stable: () => fixture.whenStable() };
}

beforeAll(loadStyles);

describe('TtAmbient', () => {
  it('is hidden from assistive technology and never takes a click', async () => {
    const { ambient } = await render();
    expect(ambient.getAttribute('aria-hidden')).toBe('true');
    expect(getComputedStyle(ambient).pointerEvents).toBe('none');
  });

  it('fills its section when contained', async () => {
    const { ambient } = await render();
    expect(getComputedStyle(ambient).position).toBe('absolute');
    expect(ambient.getBoundingClientRect().height).toBe(300);
  });

  it('renders 12, 24 or 40 particles of the theme art', async () => {
    const { host, ambient, stable } = await render();
    expect(ambient.children).toHaveLength(12);
    host.density.set('high');
    await stable();
    expect(ambient.children).toHaveLength(40);
    const first = ambient.children[0] as HTMLElement;
    expect(getComputedStyle(first).backgroundImage).toContain('christmas/snowflake.svg');
    expect(getComputedStyle(first).animationName).toBe('tt-ambient-fall');
  });

  it('pauses where the particles are when running is false', async () => {
    const { host, ambient, stable } = await render();
    const first = ambient.children[0] as HTMLElement;
    expect(getComputedStyle(first).animationPlayState).toBe('running');
    host.running.set(false);
    await stable();
    expect(getComputedStyle(first).animationPlayState).toBe('paused');
  });

  it('places particles the same way on every render, so server and client agree', () => {
    expect(particles(24)).toEqual(particles(24));
    const spread = new Set(particles(24).map((p) => p.x));
    expect(spread.size).toBeGreaterThan(20);
  });
});
