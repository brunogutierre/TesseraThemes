import type { TtIconName } from '../../lib/icon/icons';
import type { TtThemeName } from '../../lib/core/themes';

export interface Product {
  name: string;
  detail: string;
  price: string;
  icon: TtIconName;
  /** Optional seal on the card, such as "-20%". */
  seal?: string;
}

/** Copy for one fictional seasonal storefront. Brands and products are invented. */
export interface Season {
  brand: string;
  nav: string[];
  headline: string;
  lead: string;
  seal: string;
  cta: string;
  products: Product[];
  newsletter: string;
}

export const SEASONS: Record<TtThemeName, Season> = {
  christmas: {
    brand: 'Hearthside Market',
    nav: ['Gifts', 'Decor', 'Kitchen'],
    headline: 'Gifts that glow',
    lead: 'Handmade presents, wrapped and delivered before the 24th.',
    seal: '-20%',
    cta: 'Shop gifts',
    products: [
      {
        name: 'Wool scarf',
        detail: 'Merino, red and green',
        price: '$48',
        icon: 'christmas:gift',
        seal: 'New',
      },
      {
        name: 'Ornament set',
        detail: '6 hand-painted baubles',
        price: '$32',
        icon: 'christmas:ornament',
      },
      {
        name: 'Gingerbread kit',
        detail: 'House, icing and candy',
        price: '$24',
        icon: 'christmas:gingerbread',
        seal: '-20%',
      },
      {
        name: 'Door wreath',
        detail: 'Fresh fir and holly',
        price: '$56',
        icon: 'christmas:wreath',
      },
    ],
    newsletter: 'Get the advent deals, one surprise a day.',
  },
  halloween: {
    brand: 'Hollow Lane Costumes',
    nav: ['Costumes', 'Decor', 'Treats'],
    headline: 'Dress up, light up',
    lead: 'Costumes for the whole family and treats for every knock at the door.',
    seal: '2 for 1',
    cta: 'Find a costume',
    products: [
      {
        name: 'Witch hat',
        detail: 'Felt, wide brim',
        price: '$19',
        icon: 'halloween:witch-hat',
        seal: 'Hot',
      },
      {
        name: 'Pumpkin lantern',
        detail: 'LED, flickers like a candle',
        price: '$27',
        icon: 'halloween:pumpkin',
      },
      {
        name: 'Candy cauldron',
        detail: '2 kg of mixed treats',
        price: '$22',
        icon: 'halloween:cauldron',
        seal: '2 for 1',
      },
      {
        name: 'Black cat ears',
        detail: 'Velvet headband',
        price: '$9',
        icon: 'halloween:black-cat',
      },
    ],
    newsletter: 'Spooky deals in your inbox, every Friday the 13th and more.',
  },
  easter: {
    brand: 'Meadow Bakery',
    nav: ['Cakes', 'Chocolate', 'Flowers'],
    headline: 'Spring, baked fresh',
    lead: 'Carrot cakes, chocolate bunnies and egg-hunt kits for a sunny weekend.',
    seal: 'Fresh',
    cta: 'Order for Sunday',
    products: [
      {
        name: 'Egg-hunt kit',
        detail: '12 eggs, basket, map',
        price: '$29',
        icon: 'easter:basket',
        seal: 'New',
      },
      {
        name: 'Carrot cake',
        detail: 'Serves 8, cream cheese icing',
        price: '$36',
        icon: 'easter:carrot',
      },
      {
        name: 'Chocolate bunny',
        detail: 'Milk chocolate, 250 g',
        price: '$15',
        icon: 'easter:chocolate-bunny',
        seal: '-15%',
      },
      {
        name: 'Tulip bouquet',
        detail: '10 stems, mixed colors',
        price: '$25',
        icon: 'easter:tulip',
      },
    ],
    newsletter: 'Seasonal bakes and pre-order reminders.',
  },
  // Cultural care, as in the art brief: no characters, and no prices with the digit four.
  'lunar-new-year': {
    brand: 'Jade Lantern Tea House',
    nav: ['Tea', 'Gift boxes', 'Lanterns'],
    headline: 'A prosperous new year',
    lead: 'Tea, sweets and red envelopes to share with family and friends.',
    seal: 'Gift box',
    cta: 'Browse gift boxes',
    products: [
      {
        name: 'Reunion gift box',
        detail: 'Tea, sweets and tangerines',
        price: '$88',
        icon: 'lunar-new-year:tangerine',
        seal: 'Popular',
      },
      {
        name: 'Red envelopes',
        detail: 'Pack of 8, gold foil',
        price: '$8',
        icon: 'lunar-new-year:envelope',
      },
      {
        name: 'Silk lanterns',
        detail: 'Pair, 30 cm',
        price: '$36',
        icon: 'lunar-new-year:lantern',
        seal: '-18%',
      },
      {
        name: 'Dumpling set',
        detail: 'Bamboo steamer and recipes',
        price: '$29',
        icon: 'lunar-new-year:dumpling',
      },
    ],
    newsletter: 'Festival recipes and early access to gift boxes.',
  },
};
