# Evernote for Corsair

Search and manage notes, tasks, notebooks, tags and spaces through the official Evernote MCP server.

```sh
pnpm add corsair @corsair-dev/evernote
```

Connect a supported paid Evernote account through the [official MCP server](https://dev.evernote.com/mcp). The server is in beta. Free accounts do not have access. Sign in using OAuth with PKCE. The application must support [dynamic client registration](https://dev.evernote.com/mcp/authentication) at `https://accounts.evernote.com/auth/register` with a public client, an HTTPS callback or HTTP loopback and token endpoint authentication method `none`. Store the returned client ID. This plugin does not register an app.

Use `evernote({authType: 'oauth_2'})`. Verify callback state, call `exchangeEvernoteCode(redirectUri, clientId, code, verifier)` and save the client ID, access token, refresh token and absolute expiry in seconds in the SDK account. Request `read` for search and retrieval, `create` for new records, `write` for changes and attachments, and `delete` to trash notes or remove tasks.

Tool replies keep MCP `content` and any `structuredContent`. Find a note with `notes.search`, then use its noteId for `notes.get`. Page with startIndex and maxResults. For tasks send nextCursor as cursor. Use `tasks.search` for individual accounts and `tasks.searchAssigned` for business accounts.

Create an empty note first, then use `notes.edit` to append an ENML fragment such as `<p>Hello</p>`. To attach a file, call `attachments.upload` and insert the returned en-media tag with `notes.edit`. If a change fails after submission, inspect the note before trying again. The MCP server has no documented signed webhooks.

## Examples

**Find notes with the work tag**

```ts
await corsair.evernote.api.notes.search({"query": "tag:work", "maxResults": 10, "startIndex": 0})
```

**Create an empty note**

```ts
await corsair.evernote.api.notes.create({"title": "My note"})
```

