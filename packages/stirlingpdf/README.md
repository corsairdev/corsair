# Stirling PDF for Corsair

Work with PDF files on your own Stirling PDF server or on its hosted API: merge, split, rotate, compress, convert, read scans, fill forms, stamp, redact, protect and sign.

## Connect

In Stirling PDF, open the account settings and copy the API key. The server address is the one you open Stirling PDF at, such as https://pdf.example.org, or https://api.stirling.com for the hosted API. Corsair has to reach your own server over HTTPS, from the internet unless you run Corsair yourself, and the login has to be turned on there, because keys belong to accounts.

Install `@corsair-dev/stirlingpdf` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { stirlingpdf } from '@corsair-dev/stirlingpdf';

const corsair = createCorsair({
  plugins: [
    stirlingpdf({
      baseUrl: process.env.STIRLINGPDF_BASE_URL,
      key: process.env.STIRLINGPDF_API_KEY,
    }),
  ],
});

const result = await corsair.stirlingpdf.api.convert.toMarkdown({"file": {"url": "https://example.org/lease.pdf"}});
```

## Good to know

Made for Stirling PDF 3.6 and later. A tool that changes or converts a file gives a new one; others tell something about a file, the server or the account. The file you give stays as it is, and neither file is kept in Stirling PDF. Its audit log, where it is on, can keep the name of the file. When a tool makes several files, they come as one zip file. Some tools need a program on the server, such as Tesseract for OCR, and an administrator can turn tools off; the answer says so then. The hosted API counts credits for each call. Pages are counted from 1, but pageIndex counts from 0. Positions are in points, 72 to an inch, and y is counted from the bottom of the page unless it says otherwise.

[Stirling PDF API reference](https://docs.stirlingpdf.com/API/)
