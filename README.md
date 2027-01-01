# StockPulse: presentation version

A website for a (fictional) warehousing company. It has a public site, a login page, an
**admin dashboard** for stock management and a **customer portal** for ordering stock.

> **This is the look-only presentation version.** The admin dashboard and the customer
> portal keep their full design, but the action buttons (Add item, Export, Place order, ...)
> are deliberately not connected to any code, and all the numbers are fixed sample data.
> Page links, the admin sidebar, the portal tabs and the login still work.
> The fully working version (with real stock handling) is kept as a separate backup file.

---

## 1. How to run it

1. Keep the folder together (the page loads the other files from it).
2. Double-click `index.html`. It opens in your browser. No install, no server.
   - In Visual Studio: **File > Open > Folder**, choose this folder, right-click
     `index.html` > **Open With... > Browse**. Press F5 in the browser after each edit.
3. Logins for the demo:
   - Press the yellow **Demo admin login** or **Demo customer login** button, or
   - Admin: `admin@stockpulse.com` / `Admin@123` (type the captcha letters too).
   - Customer: any other valid email + a password of 8+ characters with a letter and a number.

The login is a demo only: it runs in the browser, so it is not real security.

---

## 2. What is in the folder

```
index.html        every page of the site (the STRUCTURE)
css/style.css     colours, spacing, layout, dark mode, phone layouts (the LOOK)
js/               the behaviour, split by job (see section 4)
images/           the photos
videos/           the background video on the home page (hero.mp4 + hero.webm)
README.md         this guide
```

The three web languages, in one sentence each:

| Language | Job | Where |
|---|---|---|
| **HTML** | what is on the page: headings, text, tables, buttons | `index.html` |
| **CSS** | how it looks: colours, fonts, spacing, layout | `css/style.css` |
| **JavaScript** | what happens when you click or scroll | `js/*.js` |

---

## 3. How the pages work (the one idea to understand)

The whole site is **one HTML file**. Every page is a block called `<main class="view">`:
Home, Services, Process, Facilities, Newsroom, Article, Login, Customer portal, Admin
dashboard, 404.

Only one block is visible at a time. Which one depends on the part of the web address after
the `#`:

| Address | Page shown |
|---|---|
| `index.html` or `#home` | Home |
| `#services`, `#process`, `#facilities` | the company pages |
| `#newsroom`, `#news/<name>` | newsroom list / one article |
| `#login` | login |
| `#platform` | customer portal |
| `#admin`, `#admin/inventory` ... | admin dashboard (admins only) |

`js/router.js` reads the address and writes it on the `<body>` tag as
`data-view="services"` (for example). The CSS then says
`[data-view=services] #pgServices { display:block }`, so that one page is shown and the rest
stay hidden. Changing page = changing one attribute. That is the whole trick.

Inside the admin dashboard and the customer portal the same idea is used a second time: each
screen is a `<div class="pane">`, and the router un-hides the one you picked.

---

## 4. The JavaScript files (read them in this order)

Each file starts with a comment that explains it.

| File | What it does | Size |
|---|---|---|
| `helpers.js` | tiny shortcuts used everywhere (`$` finds an element) | small |
| `articles.js` | the 4 newsroom articles, as plain data | data only |
| `charts.js` | draws the 2 line charts from a few numbers | medium |
| `newsroom.js` | turns the article data into cards and article pages | small |
| `auth.js` | login form checks, captcha picture, demo buttons, log out | medium |
| `router.js` | chooses which page/screen to show (section 3) | small |
| `main.js` | menu, tabs, hero video, and the first start-up | small |
| `effects.js` | scroll animations (progress bar, parallax, fading words) | medium |

Things that are **real code** in this version: page switching, the menu, newsroom cards and
articles, the login validation + captcha + lockout, the two charts, the scroll effects.

Things that are **look-only**: every button and field inside the admin dashboard and the
customer portal (except the sidebar links, the tabs and the dashboard tiles that jump to
another screen). They are plain HTML with no code attached.

---

## 5. The admin dashboard and customer portal (what each screen shows)

Admin sidebar, top to bottom:

1. **Overview**: key numbers, received/dispatched chart, stock health, low-stock list
2. **Inventory**: the stock list with category, zone, status, quantity and value
3. **Movements**: the ledger of every receipt, dispatch and adjustment
4. **Customer orders**: orders from customers waiting to be shipped
5. **Purchase orders**: stock ordered from suppliers
6. **Suppliers**: supplier contact list

Customer portal tabs: **Catalog** (browse and order), **My orders**, **Insights** (charts of
what the customer orders).

In the full version these screens were built by JavaScript from a small in-browser database.
For this version we saved what each screen looks like as fixed HTML, so the code is much
shorter and easier to explain.

---

## 6. Suggested running order for the presentation

1. **Home**: scroll slowly (video, fading words, parallax). Open the menu.
2. **Services, Process, Facilities**: the three company pages.
3. **Newsroom**: open an article, use the contents list on the left.
4. **Login**: show the validation messages and the captcha, then press *Demo admin login*.
5. **Admin dashboard**: click through the 6 screens in the sidebar. Mention that the buttons
   are for the design only in this version.
6. **Log out, then Demo customer login**: Catalog, My orders, Insights.
7. **Code tour** (about 5 minutes): `index.html` (one `<main>` per page) > `style.css`
   (colour variables at the top, `data-view` rule) > `router.js` > `auth.js` (captcha) >
   `charts.js`.

### Questions you may be asked

- *Why one HTML file?* So moving between pages is instant and there is no server needed.
- *Is the login secure?* No. It is a demo that runs in the browser. A real site checks the
  password on a server.
- *Where is the data?* In this version it is typed into the HTML. The full version stored
  stock in the browser (`localStorage`).
- *Does it work on phones?* Yes. The `@media (max-width: ...)` blocks in the CSS adapt it.
- *Dark mode?* The CSS reads the device setting (`prefers-color-scheme`) and swaps the colour
  variables at the top of the file.

---

## 7. Try a small change (good for showing the code is understandable)

- **Change the yellow accent:** in `css/style.css`, find `--y:#ffdb5c` near the top and put in
  another colour. Every yellow button and highlight changes.
- **Add a newsroom article:** in `js/articles.js`, copy one block (it starts with `{slug:"..."`),
  give it a new `slug` and text. A new card appears on the home page and in the newsroom.
- **Change the headline on the home page:** in `index.html`, search for `<h1>` inside the
  hero section.

---

## 8. Tools and credits

- Fonts: Instrument Sans and DM Mono, loaded from Google Fonts (needs internet; offline the
  browser uses a default font).
- Photos: Unsplash (names in the footer). No frameworks or libraries are used: only HTML, CSS
  and plain JavaScript.
