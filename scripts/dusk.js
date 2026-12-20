// Keep the custom views outside the installed NexT package.
const fs = require('node:fs');
const path = require('node:path');

hexo.extend.filter.register('before_generate', function () {
  for (const [view, file] of Object.entries({
    'index.njk': 'index.njk',
    'post.njk': 'post.njk',
    'archive.njk': 'listing.njk',
    'category.njk': 'listing.njk',
    'tag.njk': 'listing.njk',
    '_partials/footer.njk': 'footer.njk',
    '_partials/header/brand.njk': 'nav.njk'
  })) {
    this.theme.setView(view, fs.readFileSync(path.join(this.base_dir, 'dusk', file), 'utf8'));
  }
});

// Pandoc wraps long paragraphs and marks inline LaTeX with delimiters.
hexo.extend.helper.register('journal_text', function (html) {
  return this.strip_html(html.split('</p>')[0])
    .replace(/\\\(\\LaTeX\\\)|\$\\LaTeX\$/g, 'LaTeX')
    .replace(/\s+/g, ' ').trim();
});
