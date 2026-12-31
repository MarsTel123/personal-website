# Cozy village website

A small top-down village you can walk around. Each house holds one web page.
Built with Phaser, TypeScript and Vite. It is a static site with no backend.

## Run it

Needs Node 18 or newer.

```sh
npm install
npm run dev      # play while you edit, at the address it prints
npm run build    # make the finished site in dist/
npm run preview  # look at the finished site
```

Upload everything inside `dist/` to any static host.

## Edit text

Every word is in `src/content.ts`:

- `title`: the logo, the line under it and the browser tab
- `houseNames`: the names on the roofs, the signpost and the pages
- `pages`: what each house's page shows. Give a page its own text like this:

  ```ts
  house2: {
    title: houseNames.house2,
    image: 'images/example.png',   // put the file in public/images
    imageAlt: 'What the picture shows',
    lines: ['First paragraph.', 'Second paragraph.'],
    buttons: [{ label: 'Visit', url: 'https://example.com' }],
    note: '',                      // hides "Content coming soon"
  },
  ```

- `texts`: the lines shown when you look at an object
- `ui`: menu labels and the controls list

## Change a map

Each map is one file in `src/maps`. The letters in `ground` are tiles, one letter each:

- Outdoors: `.` grass, `#` dirt path, `c` cobblestone, `~` water, `b` water under a bridge, `t` tall grass
- Indoors: `w` wall (two rows at the top), `f` floor

Every row must have the same number of letters. Path and water edges join up by themselves.

Objects are listed in `objects` as `{ type, x, y }`, where `x, y` is the object's **bottom-left** tile,
counting from 0 at the top left. The village also has a `props` layer, where letters stand for small
objects such as trees (see `legend`). `src/maps/objects.ts` lists every type and how many tiles it blocks.

To make an object do something, add one of these:

```ts
action: { text: 'bed' }        // a line from `texts`
action: { panel: 'house1' }    // a page from `pages`
```

Villagers are in `villagers` in `src/maps/village.ts`. Add `wander` to let one stroll inside a box.

## Add a house

1. Copy `src/maps/house1.ts` to `src/maps/house6.ts`. Change the exported name, the `id` and the desk's `panel` to `house6`.
   Pick a `room` look: `bedroom`, `workshop`, `library`, `studio` or `post`.
2. Import it in `src/maps/index.ts` and add it to the list there.
3. In `src/content.ts`, add `house6` to `houseNames` and to `pages`.
4. In `src/maps/village.ts`, add `{ id: 'house6', roof: 'honey', x: 10, y: 20 }` to `houses`.
   A house covers 5 x 5 tiles going up from `x, y`, with its door in the middle of the bottom row.
   Keep the tile below the door clear.

If you forget a step, the browser console says which one.

## Change the art

`npm run art` redraws every image in `src/assets` from the scripts in `scripts/art`.
Edit the scripts, not the PNG files, because the PNGs are overwritten.
