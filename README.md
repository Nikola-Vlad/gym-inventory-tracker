# Gym Inventory Tracker

A small TypeScript project that tracks gym stock like equipment, apparel and nutrition. You can add, find, update and remove items, sort them, and get alerts when stock is low.

## Features

- Add a new item to the stock
- Find an item by id
- Update the quantity of an item
- Remove an item
- Low stock alert
- Sort items by quantity

More details in [docs/features.md](docs/features.md).

## Tech used

- TypeScript
- Node.js

## How to run

1. Clone the repo:
   `git clone https://github.com/Nikola-Vlad/gym-inventory-tracker.git`
2. Go into the folder:
   `cd gym-inventory-tracker`
3. Install packages:
   `npm install`
4. Build the project:
   `npm run build`
5. Run it:
   `npm start`

## What I learned

- How TypeScript catches mistakes early, using interfaces, union types and optional values
- Writing small, typed functions to add, find, update, remove and sort stock
- Working like a professional: one feature branch per feature, then a pull request into main, with docs for each feature