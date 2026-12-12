import { defineConfig } from 'tinacms';

// Tina Cloud credentials come from GitHub Actions secrets (never commit them).
const branch = process.env.GITHUB_BRANCH || process.env.HEAD || 'main';

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID || '9f5671be-902d-46d7-9f3b-10fbc21d4409',
  token: process.env.TINA_TOKEN || null,

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
    basePath: 'clc-creative-tina-demo',
  },
  media: {
    tina: { mediaRoot: 'images/uploads', publicFolder: 'public' },
  },
  schema: {
    collections: [
      {
        name: 'post',
        label: 'Blog posts',
        path: 'content/posts',
        format: 'md',
        ui: {
          filename: {
            slugify: (values) =>
              (values?.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          },
        },
        defaultItem: () => ({ date: new Date().toISOString() }),
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'string', name: 'description', label: 'Short description (shows in Google and on the blog page)', required: true, ui: { component: 'textarea' } },
          { type: 'datetime', name: 'date', label: 'Publish date', required: true },
          { type: 'boolean', name: 'draft', label: 'Draft (hide from the site)' },
          { type: 'string', name: 'seoTitle', label: 'Search title (optional)' },
          { type: 'number', name: 'order', label: 'Order on same-day posts', ui: { component: 'hidden' } },
          {
            type: 'object', name: 'sources', label: 'Sources', list: true,
            ui: { itemProps: (item) => ({ label: item?.label || 'Source' }) },
            fields: [
              { type: 'string', name: 'label', label: 'Source title' },
              { type: 'string', name: 'url', label: 'Link' },
            ],
          },
          { type: 'rich-text', name: 'body', label: 'Post', isBody: true },
        ],
      },
      {
        name: 'banner',
        label: 'Top banner',
        path: 'content/settings',
        format: 'json',
        match: { include: 'banner' },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'string', name: 'text', label: 'Banner text', required: true },
          { type: 'boolean', name: 'show', label: 'Show the banner' },
        ],
      },
    ],
  },
});
