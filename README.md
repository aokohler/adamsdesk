# Adam's Desk

Making life easier with AI. The live site is the `docs` folder, served by GitHub Pages.

## Add a post

1. Copy `posts/hebrew-app.html` to a new file. Its name becomes the web address.
2. Edit the title, date, tags and summary on the first line, then the text below it.
3. Run `node build.mjs` and push.

## Turn on visit counting

Put your Umami website ID in `site.config.json` under `websiteId`, run `node build.mjs` and push.

Never edit files in `docs` by hand, because each build replaces them.
