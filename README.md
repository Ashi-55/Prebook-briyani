# Your Biryani: a 3D restaurant website

A scroll-through 3D website for a biryani restaurant. Every pot, grain of rice and piece of coal is modelled in code with [Three.js](https://threejs.org). There are no ready-made 3D food models.

**Live demo:** https://your-biryani-3d.vercel.app

> This is a front-end prototype. Nothing is ordered or paid, and the dishes, prices and offers are examples.

![Four people's meal, made in code](img/combo-family.webp)

## What is on the page

| Part | What it does |
|---|---|
| Ring of fire | Seven biryani pots on glowing coals. Drag to turn them. |
| Set your table | The front pot flies to a wooden table. Every dish you add joins it. |
| Layer by layer | Meat, onions, rice and saffron fall into the pot, then the lid goes on. |
| Menu book | A book that opens as you scroll, with 18 dishes. |
| Whole meals | Four combos, for 1, 2, 4 and 12 people. |
| Feast | A slider from 25 to 300 people, with the pots, kilos and price per person. |
| Pack the box | The order drops into a box, which is closed, wrapped and sealed with wax. |
| Offers | Six full-screen posters. |

The order is shared by every part and kept in the browser (`localStorage`). The page works on phones and desktops, and turns down the motion for people who ask their device for less.

## Run it

You need [Node.js](https://nodejs.org). There is nothing to install or build.

```
node serve.js
```

Then open http://localhost:4600. Opening `index.html` by double-clicking will not work, because browsers block JavaScript modules from local files.

## Change it

| File | What is inside |
|---|---|
| `data.js` | Dishes, prices, combos, offers and texts. Start here. |
| `index.html` | Page structure, logo and page title |
| `style.css` | The design |
| `app.js` | Order, menu, buttons and scrolling |
| `world.js` | The 3D scenes and the camera |
| `food.js` | The food, pots and coals |
| `bake.html` | Tool page used to make the dish pictures in `img/` |
| `serve.js` | Small local web server |

## Put it online

Upload the folder to any static host, such as Vercel, Netlify or GitHub Pages. `serve.js` and `bake.html` are not needed online. The page asks search engines not to list it, so remove the `robots` line in `index.html` when you use it for a real restaurant.

## Credits

- [Three.js](https://threejs.org) r160, MIT licence (included as `three.js`)
- Fonts: [Shrikhand](https://fonts.google.com/specimen/Shrikhand) and [Mukta](https://fonts.google.com/specimen/Mukta), from Google Fonts
- The order of the sections was inspired by a public list of website prompts. The code, design and food models are original.
