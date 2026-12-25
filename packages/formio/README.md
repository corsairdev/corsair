# Form.io for Corsair

Build forms, read and change their entries, and set up actions and roles on your own Form.io server.

## Connect

On the open source server, set API_KEYS in its environment to a long random key and restart it. On the Enterprise server, open the project, then Settings > API Keys, and create a key. Enter the address of the server, with the path of the project on Enterprise, such as https://forms.example.org/myproject. Corsair has to be able to reach it over HTTPS.

Install `@corsair-dev/formio` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { formio } from '@corsair-dev/formio';

const corsair = createCorsair({
  plugins: [
    formio({
      baseUrl: process.env.FORMIO_BASE_URL,
      key: process.env.FORMIO_API_KEY,
    }),
  ],
});

const result = await corsair.formio.api.submissions.list({"formId": "6b2e05fb0dc20655197b1bb8", "filter": {"data.email": "ana@example.org"}, "sort": "-created"});
```

## Good to know

Works with the open source server from 4.6 and with a project of the Enterprise server. Operations that need Enterprise say so. The key has full rights on the server or project. Form.io treats a key it does not know as a visitor, so the plugin checks the key before it shows or saves anything a visitor could. Form.io drops values of fields a form does not have, so the plugin reads the form first and refuses them. The webhooks of Form.io are not signed, so this plugin has no triggers.

[Form.io API reference](https://apidocs.form.io/)
