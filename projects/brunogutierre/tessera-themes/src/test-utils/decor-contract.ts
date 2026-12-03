/**
 * Static checks for the decoration rules of this package. They read the CSS object model, so a
 * theme cannot add decoration that breaks them, whatever the selector or theme.
 *
 * - A rule that creates a pseudo-element (sets `content`) must create it empty, out of the
 *   pointer's way, and switchable: `content: ''`, `pointer-events: none` and
 *   `display: var(--tt-decor-display, …)`.
 * - A decorative image (url, gradient, sticker or stripe) must read
 *   `var(--tt-decor-image, …)`, so forced colors, print and ttDecor="none" remove it.
 * - A rule that starts an animation must let reduced motion pause it:
 *   `animation-play-state: var(--tt-play, …)`.
 *
 * The `tessera-themes.components` layer is exempt: `tt-*` components draw content with meaning
 * (an icon with a label), which must stay visible in forced colors and print.
 */
export function decorViolations(rules: CSSRuleList, layer = ''): string[] {
  return [...rules].flatMap((rule) => {
    if (rule instanceof CSSLayerBlockRule) {
      return decorViolations(rule.cssRules, layer ? `${layer}.${rule.name}` : rule.name);
    }
    if (rule instanceof CSSGroupingRule && !(rule instanceof CSSStyleRule)) {
      return decorViolations(rule.cssRules, layer);
    }
    if (!(rule instanceof CSSStyleRule) || !layer.startsWith('tessera-themes')) return [];
    if (layer === 'tessera-themes.components') return [];
    return styleViolations(rule);
  });
}

function styleViolations(rule: CSSStyleRule): string[] {
  const style = rule.style;
  const problems: string[] = [];
  const content = style.getPropertyValue('content');
  if (content && style.getPropertyValue('display') !== 'none') {
    if (content !== '""' && content !== "''") problems.push('content must be empty');
    if (style.getPropertyValue('pointer-events') !== 'none') {
      problems.push('pointer-events must be none');
    }
    if (!style.getPropertyValue('display').includes('var(--tt-decor-display')) {
      problems.push('display must read --tt-decor-display');
    }
  }
  for (const property of ['background', 'background-image', 'mask', 'mask-image']) {
    // var() keeps its source whitespace in the object model: compare without it.
    const value = style.getPropertyValue(property).replace(/\s+/g, '');
    if (
      /url\(|gradient\(|var\(--tt-(sticker|candy)/.test(value) &&
      !value.includes('var(--tt-decor-image')
    ) {
      problems.push(`${property} must read --tt-decor-image`);
    }
  }
  const animation = style.getPropertyValue('animation-name');
  if (animation && animation !== 'none') {
    if (!style.getPropertyValue('animation-play-state').includes('var(--tt-play')) {
      problems.push('animation-play-state must read --tt-play');
    }
  }
  return problems.map((p) => `${rule.selectorText}: ${p}`);
}
