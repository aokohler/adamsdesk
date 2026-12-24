# Adam Kohler's website

Making life easier with AI. GitHub Pages serves this main folder. Everything you edit is in `src`.

## Add a post

1. Copy `src/posts/hebrew-app.html` to a new file. Its name becomes the web address.
2. Edit the title, date, tags and summary on the first line, then the text below it.
3. Run `node src/build.mjs` and push.

## Turn on visit counting

Put your Umami website ID in `src/site.config.json` under `websiteId`, run `node src/build.mjs` and push.

Only edit files in `src`. Each build replaces the ones outside it.
