# Backblaze B2 for Corsair

Manage B2 buckets, files, multipart uploads, file versions, retention, application keys and signed bucket notifications.

Create an application key under B2 Cloud Storage → Application Keys. Save the key ID and application key together. Connect authorizes the key and lists buckets, so allow listBuckets. The SDK reuses v4 authorization for up to five minutes and lists only the buckets allowed for a restricted key. Use nextFileName and nextFileId as the starting values on the following page. For notifications, configure a 32-character signing secret on a bucket rule and store it as webhook_signature. The receiver checks the raw HMAC-SHA256 signature and returns event and object identifiers, event types and timestamps. Deduplicate by event ID. Upload a Corsair file or a part up to 25 MiB. For larger files, start an upload, send numbered parts, then finish with their SHA-1 values in order. Parts must be at least 5 MB except the last. Downloads accept a range such as bytes=0-1048575, up to 25 MiB per call. byteLength measures the returned data and totalSize gives the full size when available. Use buckets.update to enable permanent Object Lock on a private bucket. Omit defaultServerSideEncryption to keep the current setting. A null mode resets encryption to SSE-B2 with AES256. Only key creation returns the new application key. Save it immediately.

Install with `pnpm add corsair @corsair-dev/backblaze zod`.

```ts
import { createCorsair } from 'corsair/core';
import { backblaze } from '@corsair-dev/backblaze';

const client = createCorsair({
  plugins: [backblaze({ key: process.env.BACKBLAZE_API_KEY, keyId: process.env.BACKBLAZE_KEY_ID })],
});
const result = await client.backblaze.api.buckets.list({"body": {}});
```

Store credentials on the account for multi-tenant use. The factory options apply only to the implicit default account.

[API reference](https://www.backblaze.com/apidocs/b2-authorize-account)
