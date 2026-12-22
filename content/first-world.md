# Make a world (/first-world)

The guide (founder, 2026-10-24: the pitch on top, the full guide below).
No audience label or kicker. The way in is WebVerse: drop a model, press
Get a link. Publishing from inside Blender with the add-on is the second
way, lower down, with its whole guide. This file is the words twin of
`src/pages/FirstWorld.jsx`; keep them in step. The WebVerse button and
field names were read from the live page on 2026-12-11; each file kind
in "What you can drop in" except .skp was opened on the live page that
day.

## Hero (text left, recording right)

**A render flattens what you built.**

Drop your model into WebVerse, get a link, and people walk around in it.

[Open WebVerse](https://webverse.fivesqd.com/) · [Explore worlds on WorldHub](https://www.worldhub.me/)

WebVerse opens 3D worlds in your browser, on any device. Nothing to install.

*(Recording: the same loop as the home page, `public/video/hero-2026-12-11.webm`.
Was: Get the add-on first; the add-on moved down to the second way.)*

## Three steps from your model to a link

Three text tiles:
1. **Drop it in.** Open WebVerse and drop your file on it. You're
   standing in it a moment later. Nothing to install.
2. **Press Get a link.** Sign in once with Google, GitHub or a link we
   email you. Your world goes up on WorldHub.
3. **Send the link.** Paste it in a message. Whoever taps it walks in.

## The full guide

Every step, with what you will see on screen.

### What you can drop in

A Blender file (.blend), a SketchUp file (.skp), or a model exported as
.glb, .fbx, .obj or .dae.

### Drop it in

*(Picture: WebVerse's "Upload Any 3D Model and Walk Into It" panel,
`webverse-drop-panel.webp`.)*
Go to webverse.fivesqd.com and drop the file on the page, or choose
**From your computer**. It opens in the tab and stays on your device
until you press **Get a link**. A Blender file is converted in a small
window of its own first; when it says it is ready, press **Open it**.

### Make it look right

*(Picture: the card after a model opens, Make it a place,
`webverse-make-it-a-place.webp`.)*
Under **Sky and light**, choose **As made**, **Daylight** or **My own
sky**. Walk to where visitors should arrive and press **Start here**. To
link another world, paste its address under **Doors** and press **Add a
door**.

### Get a link

[slot, for the founder: the Get a link page on WorldHub, with the world's
Name, Only People I Allow, and Post it and get the link; it needs a
signed-in session]
Press **Get a link** and sign in. Give the world a name and press **Post
it and get the link**. You're back in your world, and it has an address
anyone can open.

### Who may enter

Tick **Only People I Allow** and visitors are asked to sign in; only the
people you allow get in. Left unticked, anyone can find it and walk in.

### Share

*(Picture: a published world in a Chrome tab with its address showing,
`loft-browser-tab.webp`.)*
The address your world opens at is the one to share, for example
`https://worlds.worldhub.me/w/…`. Anyone can open it in a browser;
nothing to install.

### Walking around

*(Picture: the loft at phone size with both sticks and the Jump, Fly and
Chat buttons, taken on 2026-11-13 in Chrome with a phone's viewport and
touch on the founder's machine.)*
- Click in the world to look around with the mouse; Esc gives the mouse
  back.
- W A S D to move, Space to jump.
- F to fly, where the world allows it: Space up, Shift down.
- H shows these again.
- On a phone or tablet: the left stick moves, the right stick looks,
  **Jump** and **Fly** sit above the right stick, and **Chat** above the
  left.

### Now look at what you made

Your world is a web page.

- **Read it.** In the corner of your world's page, **What is this?** opens
  to three links: **Open the document** shows the text behind the world
  (its title, where you start, the sky, the model; that is the whole
  world), **Download this world** hands you its files as one zip, and
  **Make your own** brings people here. Or add `/index.veml` to the
  address yourself.
- **Link it to another world.** A door lights up when you look at it, and
  a click takes you through. That is how one world becomes part of many.

## From Blender, with the add-on

Publishing from inside Blender: install the add-on, sign in once, press
**Save and Publish**. Publish again and the same link shows the new
version.

[Get the add-on]({ADDON_URL})

The Blender guide as it stood before 2026-12-11, step for step (button
names checked against the add-on's source and the shipped zip on
2026-11-11):

#### What you need

- Blender 4.5 or newer, free from blender.org.
- The add-on: [download]({ADDON_URL}). It uses Node.js to build your world;
  if Node.js is not installed, the panel offers **Get Node.js**.

#### Install the add-on

[slot: Blender's Add-ons list with the VEML add-on ticked]
1. In Blender: **Edit → Preferences → Add-ons**.
2. Open the menu at the top right and choose **Install from Disk…**, then
   pick the file you downloaded.
3. Tick **VEML Import/Export** to turn it on.

Already had an older version? Remove it first, then install this one.

#### Sign in once

[slot: the add-on's Sign In button, and the browser tab it opens]
In the add-on's preferences, press **Sign In**. Your browser opens
WorldHub; sign in with Google, GitHub, or a link we email you, and Blender
picks it up on its own. You stay signed in; there is a **Sign Out** beside
it.

#### Publish

[slot: the Save as My World box with Save and Publish, cropped at 2x]
Save your .blend file, then open the **Scene** tab of the Properties
editor and find the **VEML World** panel. In its **Save as My World** box,
press **Save and Publish**. The first time takes a little longer. When it
is done, your world opens in the browser. If you are not signed in, the
box offers **Sign In** right there.

Where do people start? Select a camera, open its **Object** tab, and tick
**VEML Entry Point** in the **VEML Entity** panel. Otherwise they start at
the scene's camera.

#### Who may enter

[slot: the Only People I Allow tick, with the Allowed Viewers field it
reveals]
Leave **Only People I Allow** unticked and anyone with the link gets in.
Tick it, and visitors are asked to sign in; the people on your **Allowed
Viewers** list get in, nobody else. Visitors who are signed in appear
under their own names.

#### Link it to another world

*(Picture: the Link field, `blender-link-field.webp`.)*
Select an object in Blender, open its VEML Entity panel, and put another
world's address in the **Link** field. Change the scene and press Save
and Publish again; the same address shows the new version.
