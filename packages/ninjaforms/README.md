# Ninja Forms for Corsair

Build Ninja Forms forms on your WordPress site, set up their emails, put them on a page and read what people send in.

## Connect

In WordPress, open Users > Profile, find Application Passwords, add one and copy it. Spaces in it are fine. Give the username of that user and the address of the site, exactly as the site opens, with or without www. The user has to be an administrator.

Install `@corsair-dev/ninjaforms` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { ninjaforms } from '@corsair-dev/ninjaforms';

const corsair = createCorsair({
  plugins: [
    ninjaforms({
      siteUrl: process.env.NINJAFORMS_SITE_URL,
      username: process.env.NINJAFORMS_USERNAME,
      key: process.env.NINJAFORMS_API_KEY,
    }),
  ],
});

const result = await corsair.ninjaforms.api.forms.list({"limit": 20});
```

## Good to know

Needs WordPress 6.9 and Ninja Forms 3.14 or later. The free plugin is enough.

Ninja Forms keeps three things off for AI assistants until an administrator allows them: deleting a form, changing a submission, and deleting or trashing one. Corsair asks the site before each change and before it reads submissions, and stops when the site says no. The [Ninja Forms page about its abilities](https://ninjaforms.com/docs/abilities-api/) shows how to allow them.

Forms, fields, actions and submissions go by their id. Formulas and emails name a field by its key, which ends in a number. forms.get shows both.

Two changes to one form at the same moment undo each other in Ninja Forms. Send changes to one form one after another, wait for each answer, and leave the form builder closed meanwhile.

Emails set up here go out as HTML. Conditional logic, file uploads, payments and other add-ons are set in WordPress.

An answer with several choices comes back the way WordPress stores it, such as a:1:{i:0;s:3:"rye";}. submissions.export writes the choices out. Dates are in the time zone of the site.

Ninja Forms has no signed webhooks, so this plugin has no events.

[Ninja Forms API reference](https://ninjaforms.com/docs/abilities-api/)
