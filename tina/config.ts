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
        name: 'samplePage',
        label: 'Sample therapist site',
        path: 'content/sample',
        format: 'json',
        match: { include: 'home' },
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/clc-creative-tina-demo/sample/',
        },
        fields: [
          { type: 'string', name: 'practiceName', label: 'Practice name', required: true },
          {
            type: 'string', name: 'theme', label: 'Color theme',
            options: [
              { value: 'ocean', label: 'Ocean (deep teal)' },
              { value: 'plum', label: 'Plum' },
              { value: 'forest', label: 'Forest' },
              { value: 'terracotta', label: 'Terracotta' },
            ],
          },
          {
            type: 'string', name: 'fontPairing', label: 'Fonts',
            options: [
              { value: 'classic', label: 'Classic serif headings' },
              { value: 'modern', label: 'Modern sans serif' },
              { value: 'rounded', label: 'Soft and rounded' },
            ],
          },
          {
            type: 'object', name: 'blocks', label: 'Page sections', list: true,
            ui: { visualSelector: false },
            templates: [
              {
                name: 'hero', label: 'Hero (top of page)',
                ui: { itemProps: (i) => ({ label: `Hero: ${i?.headline || ''}` }) },
                fields: [
                  { type: 'string', name: 'eyebrow', label: 'Small line above the headline' },
                  { type: 'string', name: 'headline', label: 'Headline', ui: { component: 'textarea' } },
                  { type: 'string', name: 'text', label: 'Intro text', ui: { component: 'textarea' } },
                  { type: 'string', name: 'buttonLabel', label: 'Button label' },
                  { type: 'string', name: 'buttonLink', label: 'Button link (email or web address)' },
                  { type: 'image', name: 'image', label: 'Photo' },
                  { type: 'string', name: 'imageAlt', label: 'Photo description (alt text)', required: true },
                ],
              },
              {
                name: 'about', label: 'About the therapist',
                ui: { itemProps: (i) => ({ label: `About: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  { type: 'string', name: 'body', label: 'Bio (leave a blank line between paragraphs)', ui: { component: 'textarea' } },
                  { type: 'string', name: 'credentials', label: 'Credentials (one per line)', ui: { component: 'textarea' } },
                  { type: 'image', name: 'image', label: 'Headshot' },
                  { type: 'string', name: 'imageAlt', label: 'Headshot description (alt text)', required: true },
                ],
              },
              {
                name: 'team', label: 'Team (clinicians)',
                ui: { itemProps: (i) => ({ label: `Team: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  {
                    type: 'object', name: 'members', label: 'Clinicians', list: true,
                    ui: { itemProps: (m) => ({ label: m?.name || 'New clinician' }) },
                    fields: [
                      { type: 'string', name: 'name', label: 'Name' },
                      { type: 'string', name: 'credentials', label: 'Credentials and pronouns' },
                      { type: 'image', name: 'photo', label: 'Headshot' },
                      { type: 'string', name: 'photoAlt', label: 'Headshot description (alt text)' },
                      { type: 'string', name: 'bio', label: 'Short bio', ui: { component: 'textarea' } },
                      { type: 'boolean', name: 'accepting', label: 'Accepting new clients' },
                    ],
                  },
                ],
              },
              {
                name: 'services', label: 'Services',
                ui: { itemProps: (i) => ({ label: `Services: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  {
                    type: 'object', name: 'items', label: 'Services', list: true,
                    ui: { itemProps: (x) => ({ label: x?.title || 'New service' }) },
                    fields: [
                      { type: 'string', name: 'title', label: 'Title' },
                      { type: 'string', name: 'description', label: 'Description', ui: { component: 'textarea' } },
                    ],
                  },
                ],
              },
              {
                name: 'fees', label: 'Fees',
                ui: { itemProps: (i) => ({ label: `Fees: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  {
                    type: 'object', name: 'items', label: 'Prices', list: true,
                    ui: { itemProps: (x) => ({ label: x?.label || 'New price' }) },
                    fields: [
                      { type: 'string', name: 'label', label: 'What it is' },
                      { type: 'string', name: 'price', label: 'Price' },
                    ],
                  },
                  { type: 'string', name: 'note', label: 'Notes (insurance, sliding scale, Good Faith Estimate)', ui: { component: 'textarea' } },
                ],
              },
              {
                name: 'faq', label: 'FAQ',
                ui: { itemProps: (i) => ({ label: `FAQ: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  {
                    type: 'object', name: 'items', label: 'Questions', list: true,
                    ui: { itemProps: (x) => ({ label: x?.question || 'New question' }) },
                    fields: [
                      { type: 'string', name: 'question', label: 'Question' },
                      { type: 'string', name: 'answer', label: 'Answer', ui: { component: 'textarea' } },
                    ],
                  },
                ],
              },
              {
                name: 'contact', label: 'Contact',
                ui: { itemProps: (i) => ({ label: `Contact: ${i?.heading || ''}` }) },
                fields: [
                  { type: 'string', name: 'heading', label: 'Heading' },
                  { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
                  { type: 'string', name: 'email', label: 'Email' },
                  { type: 'string', name: 'phone', label: 'Phone' },
                  { type: 'string', name: 'hours', label: 'Hours' },
                  { type: 'string', name: 'buttonLabel', label: 'Button label' },
                ],
              },
            ],
          },
          { type: 'string', name: 'footerNote', label: 'Footer note', ui: { component: 'textarea' } },
          { type: 'string', name: 'seoTitle', label: 'Search title' },
          { type: 'string', name: 'seoDescription', label: 'Search description', ui: { component: 'textarea' } },
        ],
      },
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
