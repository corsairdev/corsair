# Formidable Forms for Corsair

Build Formidable Forms forms on your WordPress site, set up their emails, read the entries people send in and manage their payments.

## Connect

In WordPress, open Users > Profile, find Application Passwords, add one and copy it. Spaces in it are fine. A password made inside Formidable does not work here. Give the username of that user and the address of the site, exactly as the site opens, with or without www. Then turn on "Enable AI access" under Formidable > Global Settings > MCP.

Install `@corsair-dev/formidableforms` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { formidableforms } from '@corsair-dev/formidableforms';

const corsair = createCorsair({
  plugins: [
    formidableforms({
      siteUrl: process.env.FORMIDABLEFORMS_SITE_URL,
      username: process.env.FORMIDABLEFORMS_USERNAME,
      key: process.env.FORMIDABLEFORMS_API_KEY,
    }),
  ],
});

const result = await corsair.formidableforms.api.entries.list({"form_id": "bread-order", "page_size": 20});
```

## Good to know

Needs WordPress 6.9 and Formidable Forms 7.0 or later, with "Enable AI access" turned on under Formidable > Global Settings > MCP. The free plugin is enough for forms, fields, entries, emails, styles, payments and subscriptions. Statistics and applications need Formidable Forms Pro, views need the Formidable Views add-on. When the site does not have what an operation needs, the error says so.

Corsair may do what the WordPress user may. Administrators can do everything. For other users, set the rights under Formidable > Global Settings > Permissions.

Forms, fields and entries go by their id or by their key. Answers in an entry stand under the key of each field.

Sending a form runs its emails and other actions. Entries cannot be created or changed here.

Two changes at the same moment can undo each other in Formidable. Send changes one after another, wait for each answer, and leave the form builder closed meanwhile.

If the WordPress user may not save unfiltered HTML (site administrators in a multisite network, or a site that switches it off), WordPress takes scripts and other special HTML out of the whole form when its options change, and out of a field with each change to it.

Dates are in UTC.

Formidable Forms has no signed webhooks, so this plugin has no events.

[Formidable Forms API reference](https://formidableforms.com/knowledgebase/formidable-abilities-api/)
