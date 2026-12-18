# marcobraggion.com

My portfolio: who I am, what I do, and a page for each project. I drew the characters, designed the pages and built them.

**[marcobraggion.com](https://marcobraggion.com)**

![The home page in the light and in the dark theme](.github/preview.webp)

## Built with

- **React 18** and **React Router**, on Create React App
- **Plain CSS**, one file for each component
- **Framer Motion** for the animations, **Material UI** for the icons
- **EmailJS** to deliver the messages of the contact form
- **GitHub Pages** to host it all

## Worth a look

- **Two themes, one list of colours.** Every colour is in [`styles.css`](src/styles.css): a palette, and names that say what each colour is for. The dark theme only gives other values to those names. [`theme.js`](src/theme.js) follows the system, remembers the choice and opens the new theme as a circle from the button.
- **Galleries that never crop a picture.** The pictures of a project are written as rows and columns in [`projects.js`](src/data/projects.js), and [`galleryLayout.js`](src/components/galleryLayout.js) calculates the widths that keep all the edges aligned, at any size of the page.
- **Nobody else is contacted before a click.** Own fonts, no cookies, no analytics: a YouTube video loads only when you press play.
- **Light on the device.** What moves all the time is left to the graphics card: a page that nobody touches costs almost nothing, even on a slow phone.
- **Keyboard and screen readers.** Real buttons and links, native `<dialog>` windows, and accessibility rules checked by `npm run lint`.

## Run it

You need Node.js 18 or later.

```bash
git clone https://github.com/marcoates/MB-website.git
cd MB-website
npm install
npm start
```

The contact form needs the keys of an EmailJS account: copy `.env.example` to `.env` and write them there. Without them the website works, but the messages are not sent.

| Command          | What it does                              |
| ---------------- | ----------------------------------------- |
| `npm start`      | opens the website while you work on it    |
| `npm test`       | runs the tests                            |
| `npm run lint`   | checks the code and its accessibility     |
| `npm run build`  | makes the version to publish, in `build/` |
| `npm run deploy` | builds and publishes it on GitHub Pages   |

## Where things are

```
src/
├── data/            the contents: projects, work, education, tools, FAQ, contacts
├── pages/           Home, About me, Project
├── components/      the blocks of the pages, each with its own CSS
├── hooks/           the logic shared by the carousels
├── assets/          pictures and animations
├── styles.css       colours, sizes, the line around the blocks
├── animations.css   the motion made with CSS: rows, pop-ups, everything that never stops
├── animations.js    the motion made with Framer Motion: what comes in, what opens
└── theme.js         light and dark
```

To add a project, add an entry to [`src/data/projects.js`](src/data/projects.js): its page, its picture in the portfolio and the filters come by themselves. The format of the pictures is explained at the top of that file, and `npm test` checks that nothing is missing.

## Using my code

If this website has inspired you and you would like to use parts of its code, I would be flattered! I only ask you to give credit with a link to this repository.

Ideas and suggestions are welcome: open an issue, send a pull request, or write to me from the [website](https://marcobraggion.com) or on [LinkedIn](https://linkedin.com/in/marco-braggion).
