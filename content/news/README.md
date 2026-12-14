# How to publish news

The old website went stale because updating it meant logging into a website builder. Here, one news post is one file.

1. Copy an existing post in this folder. Name it `YYYY-MM-DD-short-title.md`. The date at the front keeps the files in order, and the rest of the name becomes the web address (`/news/short-title`).
2. Edit the block between the `---` lines:

   ```
   ---
   title: Our new project opens
   date: 2027-02-14
   category: Project          (Project, Award, Feature, Opening, Press …)
   cover: /images/news/my-photo.jpg
   excerpt: One sentence shown on the news cards.
   source: https://link-to-original-article (optional)
   ---
   ```

3. Write the post below the block in plain Markdown: blank lines between paragraphs, `## ` for a heading, `- ` for bullet points, `[text](link)` for links.
4. Put the cover photo in `public/images/news/`.
5. Publish (commit and push, or run `npm run build`).

The newest four posts appear on the homepage automatically, and all posts appear on `/news`.
Files that start with `_` are drafts and are not published.
