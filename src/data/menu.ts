import { MenuItem, CustomizationOption, Review } from '../types';

// Customization options reusable across menu items
export const bunOptions: CustomizationOption = {
  id: 'bun',
  name: 'Choice of Bun',
  type: 'single',
  required: true,
  choices: [
    { name: 'Toasted Artisanal Brioche', priceModifier: 0 },
    { name: 'Gluten-Free Sweet Bun', priceModifier: 1.50 },
    { name: 'Crisp Butter Lettuce Wrap', priceModifier: 0 },
    { name: 'Warm Pretzel Bun', priceModifier: 1.00 }
  ]
};

export const temperatureOptions: CustomizationOption = {
  id: 'temperature',
  name: 'Patty Doneness',
  type: 'single',
  required: true,
  choices: [
    { name: 'Medium Rare (Warm Red Center)', priceModifier: 0 },
    { name: 'Medium (Hot Pink Center)', priceModifier: 0 },
    { name: 'Medium Well (Slightly Pink)', priceModifier: 0 },
    { name: 'Well Done (Fully Cooked)', priceModifier: 0 }
  ]
};

export const toppingOptions: CustomizationOption = {
  id: 'toppings',
  name: 'Premium Upgrades',
  type: 'multiple',
  choices: [
    { name: 'Crispy Applewood Bacon', priceModifier: 2.00 },
    { name: 'Sautéed Wild Mushrooms', priceModifier: 1.50 },
    { name: 'Fresh Avocado Slices', priceModifier: 2.00 },
    { name: 'Melted Double Aged Cheddar', priceModifier: 1.50 },
    { name: 'Fried Pasture-Raised Egg', priceModifier: 2.00 },
    { name: 'Caramelized Sweet Onions', priceModifier: 1.00 }
  ]
};

export const sauceOptions: CustomizationOption = {
  id: 'sauces',
  name: 'Extra Signature Sauces',
  type: 'multiple',
  choices: [
    { name: 'House Secret Burgh Glaze', priceModifier: 0.50 },
    { name: 'Black Truffle Aioli', priceModifier: 0.75 },
    { name: 'Fiery Habanero Relish', priceModifier: 0.50 },
    { name: 'Smoky Bourbon BBQ Sauce', priceModifier: 0.50 },
    { name: 'Zesty Herb Garlic Mayo', priceModifier: 0.50 }
  ]
};

export const menuItems: MenuItem[] = [
  {
    id: 'burgh-legend',
    name: 'The Burgh Legend',
    description: 'Our award-winning flagship burger featuring double flame-grilled smashed Angus beef, double melted white vintage cheddar, secret Burgh glaze, and house maple bacon jam on toasted brioche.',
    price: 16.50,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    tags: ['Best Seller', 'Signature', 'Chef Special'],
    customizable: true,
    customizationOptions: [temperatureOptions, bunOptions, toppingOptions, sauceOptions],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    nutrition: { calories: 890, protein: 48, carbs: 42, fat: 54 }
  },
  {
    id: 'truffle-deluxe',
    name: 'Smoky Truffle Deluxe',
    description: '100% custom dry-aged beef patty, house-infused black truffle aioli, sautéed local wild chanterelles, melted Swiss gruyère, crispy golden shallots, and fresh organic baby arugula.',
    price: 18.00,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=600',
    tags: ['Luxury', 'Umami Rich'],
    customizable: true,
    customizationOptions: [temperatureOptions, bunOptions, toppingOptions, sauceOptions],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    nutrition: { calories: 940, protein: 46, carbs: 40, fat: 61 }
  },
  {
    id: 'sriracha-habanero',
    name: 'Spicy Sriracha Habanero',
    description: 'Juicy grass-fed beef patty with molten pepper jack cheese, blistered habanero-jalapeño relish, fresh sriracha garlic glaze, crisp butter lettuce, and vine-ripened tomatoes.',
    price: 15.50,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=600',
    tags: ['Very Spicy', 'Flame Grilled'],
    customizable: true,
    customizationOptions: [temperatureOptions, bunOptions, toppingOptions, sauceOptions],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    nutrition: { calories: 810, protein: 42, carbs: 38, fat: 48 }
  },
  {
    id: 'crispy-chicken-maple',
    name: 'Whiskey Maple Crispy Chicken',
    description: 'Buttermilk-brined free-range chicken breast deep-fried till golden, tossed in high-grade Tennessee whiskey maple syrup glaze, layered with crunchy tangy red cabbage slaw and pickles.',
    price: 15.00,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=600',
    tags: ['Crunchy', 'Sweet & Savory'],
    customizable: true,
    customizationOptions: [bunOptions, toppingOptions, sauceOptions],
    allergens: ['Gluten', 'Dairy', 'Egg'],
    nutrition: { calories: 780, protein: 39, carbs: 55, fat: 34 }
  },
  {
    id: 'avocado-goddess',
    name: 'Avocado Green Goddess',
    description: 'Crafted quinoa, black bean & roasted sweet corn patty, covered in fresh sliced Hass avocado, organic alfalfa sprouts, and a signature herbed green goddess sauce on a vegan whole-grain bun.',
    price: 14.50,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=600',
    tags: ['Vegetarian', 'Vegan Option', 'Healthy Fit'],
    customizable: true,
    customizationOptions: [bunOptions, toppingOptions, sauceOptions],
    allergens: ['Gluten'],
    nutrition: { calories: 590, protein: 21, carbs: 68, fat: 23 }
  },
  {
    id: 'truffle-fries',
    name: 'Truffle Parmesan Fries',
    description: 'Hand-cut premium Russet potatoes twice-fried in organic oil, tossed with white Alba truffle oil, grated aged Parmigiano-Reggiano, and fresh organic chopped rosemary. Served with garlic aioli.',
    price: 7.50,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=600',
    tags: ['Customer Choice', 'Vegetarian'],
    customizable: false,
    allergens: ['Dairy', 'Egg'],
    nutrition: { calories: 480, protein: 8, carbs: 52, fat: 26 }
  },
  {
    id: 'sweet-potato-loaded',
    name: 'Loaded Bacon Sweet Potato Fries',
    description: 'Crisp sweet potato fries loaded with liquid aged cheddar sauce, crumbled organic hickory bacon, sliced green chives, and a dollop of house chipotle lime sour cream.',
    price: 8.50,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=600',
    tags: ['Loaded', 'Savory Sweet'],
    customizable: false,
    allergens: ['Dairy'],
    nutrition: { calories: 590, protein: 11, carbs: 64, fat: 31 }
  },
  {
    id: 'onion-rings',
    name: 'Crispy Panko Onion Rings',
    description: 'Jumbo sweet Georgia onion rings dipped in craft IPA batter, double-coated with Japanese panko breadcrumbs, and fried to perfect crunch. Served with smoky bourbon BBQ.',
    price: 6.00,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?auto=format&fit=crop&q=80&w=600',
    tags: ['Crispy', 'Vegetarian'],
    customizable: false,
    allergens: ['Gluten'],
    nutrition: { calories: 350, protein: 5, carbs: 42, fat: 16 }
  },
  {
    id: 'burgh-salad',
    name: 'Burgh Garden Salad',
    description: 'Crisp organic mixed baby greens, heirloom baby cherry tomatoes, shaved Persian cucumbers, fire-roasted sunflower seeds, and a zesty house lemon-basil vinaigrette.',
    price: 7.00,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    tags: ['Vegetarian', 'Gluten-Free', 'Vegan'],
    customizable: false,
    allergens: [],
    nutrition: { calories: 180, protein: 3, carbs: 12, fat: 14 }
  },
  {
    id: 'craft-root-beer',
    name: 'Craft IPA Root Beer',
    description: 'Micro-brewed botanical draft root beer infused with pure Louisiana sarsaparilla, cured Madagascar vanilla bean, and organic dark cane sugar. Rich, creamy foam head.',
    price: 4.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&q=80&w=600',
    tags: ['House Brewed', 'Botanical'],
    customizable: false,
    allergens: [],
    nutrition: { calories: 160, protein: 0, carbs: 41, fat: 0 }
  },
  {
    id: 'salted-caramel-shake',
    name: 'Salted Caramel Shake',
    description: 'Hand-spun super premium vanilla bean gelato, homemade slow-cooked salted caramel reduction, fine French fleur de sel, topped with freshly whipped double cream.',
    price: 6.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    tags: ['Dessert Thick', 'Sweet & Salty'],
    customizable: false,
    allergens: ['Dairy'],
    nutrition: { calories: 650, protein: 12, carbs: 75, fat: 32 }
  },
  {
    id: 'fresh-lemonade',
    name: 'Classic Agave Lemonade',
    description: 'Freshly squeezed organic lemons, cold-muddled with fresh aromatic spearmint leaves, filtered spring water, and organic agave nectar. Served over crushed ice.',
    price: 4.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    tags: ['Refreshing', 'Organic', 'Vegan'],
    customizable: false,
    allergens: [],
    nutrition: { calories: 110, protein: 0, carbs: 28, fat: 0 }
  },
  {
    id: 'skillet-cookie',
    name: 'Cast Iron Skillet Cookie',
    description: 'Indulgent, hot-baked massive dark chocolate chunk cookie served soft and gooey in a cast iron skillet, topped with melting organic bourbon vanilla gelato and raw cacao fudge drizzle.',
    price: 8.00,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    tags: ['Served Warm', 'Indulgent'],
    customizable: false,
    allergens: ['Gluten', 'Dairy', 'Egg', 'Soy'],
    nutrition: { calories: 680, protein: 9, carbs: 82, fat: 36 }
  },
  {
    id: 'cheesecake',
    name: 'Classic NYC Berry Cheesecake',
    description: 'Velvety slow-baked vanilla bean cream cheese on a thick buttery Graham cracker crust, smothered with a rustic home-cooked wild mountain strawberry and blackberry compote.',
    price: 8.00,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600',
    tags: ['Classic', 'Rich Dessert'],
    customizable: false,
    allergens: ['Gluten', 'Dairy', 'Egg'],
    nutrition: { calories: 510, protein: 8, carbs: 49, fat: 28 }
  }
];

export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    name: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Burgh Legend is literally the best burger I have ever tasted in my entire life. The bacon jam combines perfectly with their signature glaze. Absolutely premium quality!',
    date: '2026-07-08'
  },
  {
    id: 'rev-2',
    name: 'Marcus Vance',
    rating: 5,
    comment: 'Pure burger artistry. The Smoky Truffle Deluxe has an incredibly deep umami taste. The truffle aioli is smooth, flavorful, and not overwhelming. 10/10 recommendation.',
    date: '2026-07-05'
  },
  {
    id: 'rev-3',
    name: 'Leah Ross',
    rating: 4,
    comment: 'Amazing attention to detail. The hand-cut truffle fries are wonderfully crispy and rosemary-scented. Online ordering was incredibly seamless, and my delivery arrived piping hot!',
    date: '2026-07-01'
  }
];
