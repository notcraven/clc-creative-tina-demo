# CLC Creative: TinaCMS demo

Test copy of clc-creative.com where the blog posts and the top banner can be edited in TinaCMS. The live site is a separate repository and is not affected.

- Site: https://notcraven.github.io/clc-creative-tina-demo/
- Editor: https://notcraven.github.io/clc-creative-tina-demo/admin/

## Where content lives
- Blog posts: `content/posts/*.md`
- Banner: `content/settings/banner.json`
- Every other page: plain HTML in `public/`, copied from the live site

Saving in the editor commits to `main`, and the GitHub Action rebuilds the site in a minute or two.

Search engines are told not to index this copy (`noindex` tags and robots.txt).
