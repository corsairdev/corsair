# Memos for Corsair

Work with notes on your own Memos server: write, find, change and comment on memos, attach files, share them by link or with a space, and get events when memos change.

## Connect

In Memos, open Settings > My Account > Access Tokens and make a token. The server address is the one you open Memos at, such as https://memos.example.org. Corsair has to reach it over HTTPS, from the internet unless you run Corsair yourself.

Install `@corsair-dev/memos` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { memos } from '@corsair-dev/memos';

const corsair = createCorsair({
  plugins: [
    memos({
      baseUrl: process.env.MEMOS_BASE_URL,
      key: process.env.MEMOS_API_KEY,
    }),
  ],
});

const result = await corsair.memos.api.memos.list({"filter": "content.contains(\"roadmap\") && \"work\" in tags", "pageSize": 20});
```

## Good to know

Made for Memos 26.11 and later. The token acts as the person who made it. Records go by their name, such as memos/abc or spaces/xyz, and inputs take the names as replies give them. A comment is a memo with a parent, so the memo operations work on comments too. PRIVATE means only you and the administrators of the server, SPACE the members of its space, PROTECTED everyone with an account on the server, and PUBLIC anyone, where the server allows visitors.

[Memos API reference](https://usememos.com/docs/api)
