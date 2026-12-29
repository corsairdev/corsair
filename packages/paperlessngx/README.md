# Paperless-ngx for Corsair

Work with the document archive on your own Paperless-ngx server: search, upload, download, tag, edit, merge and share documents, and manage tags, custom fields, mail rules, OCR templates and workflows.

## Connect

In Paperless-ngx, open your profile from the menu at the top right and copy the API Auth Token, or make one there. The server address is the one you open Paperless-ngx at, such as https://paperless.example.org. Corsair has to reach it over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/paperlessngx` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { paperlessngx } from '@corsair-dev/paperlessngx';

const corsair = createCorsair({
  plugins: [
    paperlessngx({
      baseUrl: process.env.PAPERLESSNGX_BASE_URL,
      key: process.env.PAPERLESSNGX_API_KEY,
    }),
  ],
});

const result = await corsair.paperlessngx.api.documents.search({"text": "invoice", "correspondent__id__in": [3], "page_size": 20});
```

## Good to know

Made for Paperless-ngx 3.0 and later. The operations under ocrTemplates and documents.runZoneOcr need 3.6, and documents.runWorkflow needs 3.5. The token acts as the person it belongs to and sees what that person sees. Uploads and most changes to files run in the background: the reply names a task, and tasks.list with that task_id says how that task went. For merge, rotate, editPdf, removePassword and reprocess the task only starts the work, so look at the document afterwards. Adding or changing a document can start the workflows of the server, which may send email or call other addresses. Deleted documents go to the trash first. An object without an owner is open to every user of the server. Workflows show only the server of the address an action calls, and [set] for its headers, values, body and passwords. To change such an action, give the real ones again. Webhook events are not covered, because Paperless-ngx does not sign them.

[Paperless-ngx API reference](https://docs.paperless-ngx.com/api/)
