/**
 * The festive icons of each theme, as drawn in `styles/art/<theme>/icon-<name>.svg`.
 * The art briefs in `docs/art/<theme>.md` describe each one.
 */
export const TT_ICONS = {
  christmas: [
    'bell',
    'candy-cane',
    'elf',
    'gift',
    'gingerbread',
    'ornament',
    'reindeer',
    'santa',
    'snowflake',
    'snowman',
    'star',
    'stocking',
    'tree',
    'wreath',
  ],
  halloween: [
    'bat',
    'black-cat',
    'broom',
    'candy',
    'cauldron',
    'ghost',
    'moon',
    'potion',
    'pumpkin',
    'skull',
    'spider',
    'tombstone',
    'web',
    'witch-hat',
  ],
  easter: [
    'basket',
    'bunny',
    'butterfly',
    'carrot',
    'chick',
    'chocolate-bunny',
    'daisy',
    'egg',
    'ladybug',
    'lamb',
    'nest',
    'sun',
    'tulip',
    'watering-can',
  ],
  'lunar-new-year': [
    'coin',
    'dragon',
    'drum',
    'dumpling',
    'envelope',
    'fan',
    'firecracker',
    'fireworks',
    'ingot',
    'knot',
    'lantern',
    'lion',
    'plum-blossom',
    'tangerine',
  ],
} as const;

type Icons = typeof TT_ICONS;

/** An icon name: its theme and the drawing, as in `christmas:snowflake`. */
export type TtIconName = {
  [Theme in keyof Icons]: `${Theme}:${Icons[Theme][number]}`;
}[keyof Icons];
