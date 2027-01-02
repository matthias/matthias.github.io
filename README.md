# The list of our plugins

A small site on GitHub Pages about our plugins for Pi Roam: a page for each repository (plugins for your business, connections, themes, the plugin directory), and one for each plugin. The pages link to each other.

The texts about a plugin are its README. `src/plugins.mjs` has the words of the pages, and says which plugins are listed, in which topic, and with which picture. The figures in `figures` are drawn in the browser; `assets/figures` has still pictures of them for browsers that can't. `src/icons.mjs` has the icon each plugin has in Pi, in the colours of a wizards theme: a new plugin needs its icon there.

The start of the site lists all of them, with the pictures from `assets/previews`. On small screens the menu has only the start and the open page.

`ON` in `src/plugins.mjs` switches each repository on or off. What is off has no page and isn't mentioned on the others; the build stops when it still is.

```bash
npm ci
```

```bash
npm run build
```

This writes the site to `dist`, with a folder for each repository that is complete in itself. The plugins' repositories are read from `sources`, or from beside this one. Themes needs two checkouts there: its branch `main` as `pi-roam-wizards-themes`, and `media` with the README's pictures as `themes-media`.

`RELEASED` in `src/plugins.mjs` says for each repository whether people can get it: it is public, and has a way to install that was tried. Until then its page says so, and nothing links to its code or packages.

GitHub can only build the site when every repository on it is public. Until then build it here, and `sh deploy.sh` puts `dist` on the branch `gh-pages`, which GitHub Pages serves. Later set the variable `PAGES` to `on` and let Pages build from the workflow.

`assets/previews` has the picture chats and social networks show for a link and the start of the site has on its cards, one for each repository and one for the start: 1200 by 630 pixels, cut from a screenshot.

## License

The figures are under [CC BY 4.0](figures/LICENSE).

`assets/root` lies at the bare address as it is. The file `google….html` in it proves to Google Search Console whose site this is: it has to stay. The build also writes `sitemap.xml` and `robots.txt`.
