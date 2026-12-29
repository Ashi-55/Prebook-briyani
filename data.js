// Change names, texts, prices and colours here.
export const NAME = 'Your Biryani';
export const DISH = {
  chicken: { n: 'Chicken dum biryani', s: 'Chicken', t: 'Two whole legs on saffron rice, cooked in a sealed pot for 45 minutes.', p: 289, g: 0, c: 0xf2a81d },
  mutton: { n: 'Mutton biryani', s: 'Mutton', t: 'Slow-cooked on the bone, with dark, spicy rice from the bottom of the pot.', p: 399, g: 0, c: 0xe0447c },
  prawn: { n: 'Prawn biryani', s: 'Prawn', t: 'Big prawns, curry leaves and a little coconut in the rice.', p: 419, g: 0, c: 0x25a7c9 },
  fish: { n: 'Fish biryani', s: 'Fish', t: 'Thick slices of seer fish, fried first, then laid on lime rice.', p: 379, g: 0, c: 0x4f7be0 },
  egg: { n: 'Egg biryani', s: 'Egg', t: 'Three boiled eggs, fried onions and plenty of masala.', p: 219, g: 0, c: 0xf0682a },
  mushroom: { n: 'Mushroom biryani', s: 'Mushroom', t: 'Button mushrooms cooked in pepper masala.', p: 229, g: 0, c: 0xb06ad0 },
  veg: { n: 'Vegetable biryani', s: 'Veg', t: 'Paneer, peas, carrots and cashews. No meat, no egg.', p: 199, g: 0, c: 0x7dbb2e },
  c65: { n: 'Chicken 65', t: 'Fried hot, with curry leaves.', p: 199, g: 1 },
  lolly: { n: 'Chicken lollipop', t: 'Five pieces, held by the bone.', p: 189, g: 1 },
  parotta: { n: 'Parotta', t: 'Two flaky ones, straight off the pan.', p: 45, g: 1 },
  raita: { n: 'Onion raita', t: 'Cold curd with onion and cucumber.', p: 39, g: 1 },
  brinjal: { n: 'Brinjal curry', t: 'Sour and spicy, made for biryani.', p: 79, g: 1 },
  onion: { n: 'Onion and lime', t: 'Fresh rings, squeezed at the table.', p: 25, g: 1 },
  jamun: { n: 'Gulab jamun', t: 'Six warm ones in sugar syrup.', p: 89, g: 2 },
  payasam: { n: 'Paal payasam', t: 'Rice, milk, cashew and saffron.', p: 95, g: 2 },
  coffee: { n: 'Filter coffee', t: 'Strong, with froth, in a brass tumbler.', p: 35, g: 2 },
  rose: { n: 'Rose milk', t: 'Cold and sweet.', p: 69, g: 2 },
  soda: { n: 'Lime soda', t: 'Salt, sweet or half and half.', p: 59, g: 2 },
};
export const IDS = Object.keys(DISH), POTS = IDS.filter(i => DISH[i].g === 0);
export const CHAPTERS = ['Biryani', 'What goes with it', 'Sweet and cold'];
export const COMBOS = [
  { id: 'solo', n: 'Just me', who: 'For 1 person', p: 349, l: { chicken: 1, raita: 1, soda: 1 } },
  { id: 'two', n: 'Two of us', who: 'For 2 people', p: 899, l: { chicken: 1, mutton: 1, c65: 1, rose: 2 } },
  { id: 'family', n: 'Family table', who: 'For 4 people', p: 1499, l: { chicken: 2, mutton: 1, prawn: 1, c65: 1, raita: 2, jamun: 1 } },
  { id: 'party', n: 'Full house', who: 'For 12 people', p: 3799, l: { chicken: 5, mutton: 3, egg: 2, veg: 2, c65: 3, raita: 4, jamun: 2 } },
];
export const OFFERS = [
  { id: 'rain', w: 'Rain', d: 'mutton', p: 329, t: 'When it rains, our mutton biryani costs less.', c: 0xb3261e },
  { id: 'friday', w: 'Friday', d: 'prawn', p: 349, t: 'Prawn biryani. The prawns come in fresh every Friday morning.', c: 0x0b6f7a },
  { id: 'midnight', w: 'Midnight', d: 'chicken', p: 239, t: 'Chicken dum biryani after 11 at night, for people who are still awake.', c: 0x1b2560 },
  { id: 'monday', w: 'Monday', d: 'veg', p: 149, t: 'Vegetable biryani with paneer and cashews. Nobody will miss the meat.', c: 0x3f6f1f },
  { id: 'sunday', w: 'Sunday', d: 'fish', p: 319, t: 'Fish biryani for a slow family lunch.', c: 0x7a2a86 },
  { id: 'hello', w: 'Hello', d: 'egg', p: 129, t: 'Egg biryani, at this price on your very first order.', c: 0xd06a0c },
];
export const STEPS = [['All of it', 'Everything that goes into one pot of dum biryani.'], ['Meat', 'First the chicken, after a night in curd and masala.'], ['Onions', 'Fried until dark brown, with a handful of mint.'], ['Rice', 'Long rice, cooked only three quarters of the way.'], ['Saffron', 'Soaked in warm milk and poured over the top.'], ['Dum', 'Lid on, coals above and below. Now nobody opens it for 45 minutes.']];
// Feast: one big pot feeds 25 people. Price for each person = this share of the menu price.
export const FEAST = { pot: 25, min: 25, max: 300, share: .7, kilo: .4 };
