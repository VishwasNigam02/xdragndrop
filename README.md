# Drag & Drop Digits

A small React app for reordering the digits 0 to 9 by dragging their boxes.

**Live demo:** https://xdragndrop-phi.vercel.app

## Features

- Drag a box onto another one to move it there. The digits in between shift by one place instead of swapping.
- The box you drag gets a blue border, and the box you would drop it on turns green.
- Works with a keyboard too: press Tab to reach a digit, then use the arrow keys to move it.
- Every move is announced to screen readers.
- The grid adapts to phones, tablets and desktops.

## Built with

- React 18 (function component and `useState`)
- The browser's own drag and drop events, without a library
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xdragndrop.git
cd xdragndrop
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps the order of the digits in state, along with the index of the dragged box and of the box under the pointer.
- `moveDigit` takes the digit out of the array and inserts it at its new place, which shifts the ones in between.
- The mouse and the keyboard both use `moveDigit`, so they follow the same rule.
- `src/App.css` holds the styles.
