# CLC Creative: TinaCMS demo

Test copy of clc-creative.com where the blog posts and the top banner can be edited in TinaCMS, plus a one-page sample therapist site where every section is editable. The live site is a separate repository and is not affected.

- Site: https://notcraven.github.io/clc-creative-tina-demo/
- Editor: https://notcraven.github.io/clc-creative-tina-demo/admin/
- Sample therapist site: https://notcraven.github.io/clc-creative-tina-demo/sample/ (edit under "Sample therapist site"; content in `content/sample/home.json`)

## Where content lives
- Blog posts: `content/posts/*.md`
- Banner: `content/settings/banner.json`
- Every other page: plain HTML in `public/`, copied from the live site

Saving in the editor commits to `main`, and the GitHub Action rebuilds the site in a minute or two.

Search engines are told not to index this copy (`noindex` tags and robots.txt).
