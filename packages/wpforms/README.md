# WPForms for Corsair

Build WPForms forms on your WordPress site, change their fields and texts, and read the entries people send in.

## Connect

In WordPress, open Users > Profile, find Application Passwords, add one and copy it. Spaces in it are fine. Give the username of that user and the address of the site, exactly as the site opens, with or without www.

Install `@corsair-dev/wpforms` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { wpforms } from '@corsair-dev/wpforms';

const corsair = createCorsair({
  plugins: [
    wpforms({
      siteUrl: process.env.WPFORMS_SITE_URL,
      username: process.env.WPFORMS_USERNAME,
      key: process.env.WPFORMS_API_KEY,
    }),
  ],
});

const result = await corsair.wpforms.api.forms.list({"limit": 20});
```

## Good to know

Needs WordPress 6.9 and WPForms 1.9.9 or later, Lite or Pro. Changes need WPForms 1.10.2. If WPForms says that changes are switched off, turn on "Enable MCP Write Access" under WPForms > Tools > AI MCP. Entries need WPForms Pro: Lite only emails them.

Corsair sees and changes what the WordPress user may. Take an administrator: WPForms lets nobody else in, unless WPForms Pro gives another role access under WPForms > Settings > Access.

Forms go by their id. Field ids are numbers inside one form, and forms.get shows them. A field with the id 0, which some templates have, cannot be changed here. WPForms has no call to delete a form or a field, to change their order, or to set notifications and spam protection.

WPForms saves the whole form with each change, so two changes at the same moment can undo each other. Send changes to one form one after another, wait for each answer, and leave the form builder closed meanwhile.

If the WordPress user may not save unfiltered HTML (site administrators in a multisite network, or sites that switch it off), WPForms removes the HTML from the whole form with each change. For everyone it takes out backslashes, for example in CSS, as its own form builder does.

Entries are what visitors wrote, with their IP address. Dates are in the time zone of the site.

WPForms sends webhooks only with a paid add-on that is set up in WordPress and does not publish how its messages are signed, so this plugin has no events.

[WPForms API reference](https://wpforms.com/developers/wpforms-rest-api/)
