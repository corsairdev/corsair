# pCloud for Corsair

Browse pCloud files, transfer media, manage shared folders, organize collections and restore revisions or trash.

## Connect

Use a pCloud OAuth app from My Apps. Select the data region before authorization. Use api.pcloud.com for the US or eapi.pcloud.com for Europe. Save the returned hostname with the account and use the same region for the token exchange. For local sign-in configure one region per plugin instance. Hub needs regional token routing using the returned hostname. Register the exact redirect URI. OAuth requests manageshares for folder sharing. There are no named scopes or refresh grants. Reconnect if a token is revoked. You can also supply an existing OAuth bearer token as key with its hostname. Never supply your login password.

Use folderid 0 for the root. Copy numeric fileid and folderid from folders.list, not the prefixed id. Use changes.list with the last diffid to fetch more changes. For collections use page with pagesize. File uploads take a files array of URLs or Corsair files up to 256 MiB combined. files.upload renames colliding files. files.replace can overwrite them. Link lists include existing URLs and codes. Keep them private. Use the link code for public downloads. Check each linkresult when adding files to collections.

Server-side use only. pCloud restricts referrers on link operations. Use interactive requests within human rates. No signed webhook API. Omits password, login and recovery flows, token management, newsletter, and account lifecycle operations.

To run the optional live read, set PCLOUD_HOSTNAME, PCLOUD_API_KEY and PCLOUD_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { pcloud } from "@corsair-dev/pcloud"

const sdk = createCorsair({
  plugins: [pcloud({hostname: process.env.PCLOUD_HOSTNAME, key: process.env.PCLOUD_API_KEY})]
})
await sdk.pcloud.api.account.get({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `account.get` | read | Read account identity and storage usage. |
| `account.languages` | read | List supported languages. |
| `account.setLanguage` | write | Set the account language. |
| `support.send` | destructive | Send a message to pCloud support. |
| `account.getServer` | read | Describe the current server. |
| `account.getNearestServer` | read | Find the nearest API server. |
| `account.getIp` | read | Return the calling IP address. |
| `changes.list` | read | List file changes. Pass the returned diffid to continue. |
| `changes.history` | read | Read the history of a file. |
| `folders.create` | write | Create a child folder. |
| `folders.ensure` | write | Create a folder if missing. |
| `folders.list` | read | List immediate contents or the full folder tree. |
| `folders.move` | destructive | Move a folder, potentially changing inherited access. |
| `folders.rename` | write | Rename a folder in place. |
| `folders.delete` | destructive | Delete an empty folder. |
| `folders.deleteTree` | destructive | Delete the entire directory and all its contents. |
| `folders.copy` | write | Copy a folder without overwriting existing files. |
| `files.upload` | write | Upload files, renaming collisions. |
| `files.replace` | destructive | Upload files and overwrite matching names. |
| `files.progress` | read | Use the same API hostname and progresshash as the upload. Defaults to your account region. |
| `files.importUrl` | destructive | Fetch a remote URL into your folder. Can replace existing content. |
| `files.importAsync` | destructive | Start a remote import. Check files.progress before retrying. |
| `files.copy` | write | Copy a file without overwriting the destination. |
| `files.get` | read | Read file metadata. |
| `files.checksum` | read | Read the file checksums. |
| `files.move` | destructive | Move and optionally rename a file. Can overwrite a matching file. |
| `files.rename` | destructive | Rename a file. A conflicting name can replace another file. |
| `files.delete` | destructive | Delete a file. |
| `files.download` | read | Download a file from the returned content server. |
| `media.fileLink` | read | Get temporary links for file. |
| `media.videoLink` | read | Get temporary links for video. |
| `media.videoVariants` | read | Get temporary links for video variants. |
| `media.audioLink` | read | Get temporary links for audio. |
| `media.playlistLink` | read | Get temporary links for HLS playlist. |
| `media.downloadText` | read | Download a text file with optional character conversion. |
| `archives.download` | read | Download a ZIP. Use fileids for specific files, folderids for whole folders or folderid for all contents of one folder. Folder ID 0 includes the whole account. |
| `archives.getLink` | read | Get a temporary ZIP link. Use fileids for specific files, folderids for whole folders or folderid for all contents of one folder. Folder ID 0 includes the whole account. |
| `archives.save` | destructive | Save a ZIP, potentially replacing the destination file. Use fileids for specific files, folderids for whole folders or folderid for all contents of one folder. Folder ID 0 includes the whole account. |
| `archives.progress` | read | Check ZIP creation progress. |
| `archives.extract` | destructive | Extract files. Overwrite replaces conflicting files. If unfinished, send hostname and progresshash to archives.extractionProgress. |
| `archives.extractionProgress` | read | Pass hostname, progresshash and optionally lines from archives.extract to check the same server. |
| `shares.invite` | destructive | Invite another user with a permissions bitmask. |
| `shares.list` | read | List incoming and outgoing shares and requests. |
| `shares.getRequest` | read | Inspect an invitation with the code from the email. |
| `shares.cancel` | destructive | Cancel a pending share request. |
| `shares.accept` | destructive | Accept a share. The always flag also accepts future requests. |
| `shares.decline` | destructive | Decline a share and optionally block the sender. |
| `shares.remove` | destructive | Remove an existing share. |
| `shares.update` | destructive | Change a share permission bitmask. |
| `publicLinks.createFile` | destructive | Make the file accessible by public link. Save the URL now. |
| `publicLinks.createFolder` | destructive | Make the folder accessible by public link. Save the URL now. |
| `publicLinks.createTree` | destructive | Publish a named selection by public link. Use fileids for specific files, folderids for whole folders or folderid for all contents of one folder. Folder ID 0 includes the whole account. |
| `publicLinks.createCollection` | destructive | Make the collection accessible by public link. Save the URL now. |
| `publicLinks.list` | read | List existing links and codes for your account. Anyone with a valid link may use it. |
| `publicLinks.listShort` | read | List existing links and codes for your account. Anyone with a valid link may use it. |
| `publicLinks.delete` | destructive | Revoke public access. |
| `publicLinks.update` | destructive | Change public link limits, password or expiry. |
| `publicLinks.inspect` | read | Read public link metadata with the code from the shared URL. |
| `publicLinks.download` | read | Download a public file using its link code. |
| `publicLinks.copy` | write | Copy a shared file into your account without overwriting. |
| `publicLinks.downloadZip` | read | Download a public folder as ZIP. |
| `publicLinks.zipLink` | read | Request a temporary public ZIP link. |
| `publicLinks.saveZip` | destructive | Save a public archive to your account. Can replace files. |
| `publicLinks.videoVariants` | read | Get public video variants. |
| `publicLinks.audioLink` | read | Get a public audio stream. |
| `publicLinks.downloadText` | read | Download text from a public file. |
| `publicLinks.downloadThumbnail` | read | Download a thumbnail at the requested size. |
| `publicLinks.thumbnailLink` | read | Get a temporary thumbnail link. |
| `publicLinks.thumbnailLinks` | read | Get thumbnail links and individual result codes. |
| `publicLinks.saveThumbnail` | write | Save a thumbnail without overwriting. |
| `thumbnails.download` | read | Download a thumbnail at the requested size. |
| `thumbnails.getLink` | read | Get a temporary thumbnail link. |
| `thumbnails.getLinks` | read | Get thumbnail links and individual result codes. |
| `thumbnails.save` | write | Save a thumbnail without overwriting. |
| `uploadLinks.create` | destructive | Allow other people to upload files into a folder. Save the link now. |
| `uploadLinks.list` | read | List existing links and codes for your account. Anyone with a valid link may use it. |
| `uploadLinks.delete` | destructive | Revoke upload access. |
| `uploadLinks.update` | destructive | Change upload limits or expiration. |
| `uploadLinks.inspect` | read | Inspect an upload link by code. |
| `uploadLinks.upload` | destructive | Send files to an upload link. |
| `uploadLinks.progress` | read | Check upload link progress. |
| `uploadLinks.copy` | destructive | Send a file to an upload link. |
| `revisions.list` | read | List file revisions. |
| `revisions.revert` | destructive | Replace the live file with a previous revision. |
| `trash.list` | read | Browse deleted items. |
| `trash.previewFile` | read | Preview the destination of a restored file. |
| `trash.restoreFile` | destructive | Restore the file into live storage. |
| `trash.purgeFile` | destructive | Permanently delete the file from trash. |
| `trash.previewFolder` | read | Preview the destination of a restored folder. |
| `trash.restoreFolder` | destructive | Restore the folder into live storage. |
| `trash.purgeFolder` | destructive | Permanently delete the folder from trash. Folder ID 0 empties the entire trash. |
| `collections.list` | read | List media collections. |
| `collections.get` | read | Get a collection and a page of its items. |
| `collections.create` | write | Create a collection. Check linkresult for per-file outcomes. |
| `collections.rename` | write | Rename a collection. |
| `collections.delete` | destructive | Delete a collection. |
| `collections.addFiles` | write | Add files. Inspect linkresult for failed file IDs. |
| `collections.removeFiles` | destructive | Remove files from a collection. |
| `collections.move` | write | Move an item within a collection. |
| `transfers.send` | destructive | Upload files and email transfer links to the listed recipients. |
| `transfers.progress` | read | Check transfer progress. |
