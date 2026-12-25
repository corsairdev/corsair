# @corsair-dev/googledrive

Google drive plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/googledrive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.copy` | `googledrive.api.files.copy` | `write` | Copy a file in Google Drive |
| `files.createFromText` | `googledrive.api.files.createFromText` | `write` | Create a Drive file from text. With mimeType application/vnd.google-apps.spreadsheet, CSV content becomes a filled Google Sheet; with application/vnd.google-apps.document, text, Markdown or HTML becomes a Google Doc; any other type makes a regular file. Up to 25 MB. |
| `files.delete` | `googledrive.api.files.delete` | `destructive` | Permanently delete a file [DESTRUCTIVE · IRREVERSIBLE] |
| `files.download` | `googledrive.api.files.download` | `read` | Download a file with its name, type and size. Up to about 700 KB the content comes back inline: a text file as text, any other file as base64. A larger file comes back without its content: where the host keeps files, with an id to pass to another app (on Corsair, a fileId with a download url and the start of its text), otherwise with contentOmitted. Google Docs, Sheets and Slides can't be downloaded; use files.export. |
| `files.export` | `googledrive.api.files.export` | `read` | Export a Google Docs, Sheets, Slides or Drawings file to a regular format: Markdown for Docs, CSV (first sheet only) for Sheets, PDF for Slides and PNG for Drawings unless mimeType names another, such as docx, xlsx or pptx. Drive exports up to 10 MB. The result comes back like files.download: inline up to about 700 KB, otherwise as fileId where the host saved it, or with contentOmitted. |
| `files.exportText` | `googledrive.api.files.exportText` | `read` | Google Docs only; returns the plain text of all tabs, cut at 500,000 characters. For other files use files.export or files.download. |
| `files.get` | `googledrive.api.files.get` | `read` | Metadata of one file; set fields to choose which, e.g. "id,name,modifiedTime,owners,webViewLink,size". For content use files.download, files.export or files.exportText. |
| `files.list` | `googledrive.api.files.list` | `read` | Lists files, returning only id, name and mimeType unless fields is set. Includes trashed files unless q has "trashed = false". Page with nextPageToken. |
| `files.move` | `googledrive.api.files.move` | `write` | Move a file to a different folder |
| `files.share` | `googledrive.api.files.share` | `write` | Share a file by granting permissions to users |
| `files.update` | `googledrive.api.files.update` | `write` | Change a file's metadata (name, description, star, trash, folders), or replace its content with content (text) or file (a URL, base64 or Files id). CSV replaces a Google Sheet's content, text a Google Doc's. |
| `files.upload` | `googledrive.api.files.upload` | `write` | Upload a file to Drive from a URL, base64 or (on Corsair) a Files id, up to 25 MB. Set mimeType to a Google type to convert it: an .xlsx or CSV into a Sheet, a .docx into a Doc, a .pptx into Slides. |
| `folders.create` | `googledrive.api.folders.create` | `write` | Create a new folder |
| `folders.delete` | `googledrive.api.folders.delete` | `destructive` | Permanently delete a folder and its contents [DESTRUCTIVE · IRREVERSIBLE] |
| `folders.get` | `googledrive.api.folders.get` | `read` | Get metadata for a specific folder |
| `folders.list` | `googledrive.api.folders.list` | `read` | Lists folders only. For what is inside a folder use files.list with q "'FOLDER_ID' in parents and trashed = false". |
| `folders.share` | `googledrive.api.folders.share` | `write` | Share a folder by granting permissions to users |
| `search.filesAndFolders` | `googledrive.api.search.filesAndFolders` | `read` | Files and folders matching a Drive q, returning only id, name and mimeType unless fields is set. Includes trashed files unless q has "trashed = false". |
| `sharedDrives.create` | `googledrive.api.sharedDrives.create` | `write` | Create a new shared drive |
| `sharedDrives.delete` | `googledrive.api.sharedDrives.delete` | `destructive` | Permanently delete a shared drive [DESTRUCTIVE · IRREVERSIBLE] |
| `sharedDrives.get` | `googledrive.api.sharedDrives.get` | `read` | Get info about a shared drive |
| `sharedDrives.list` | `googledrive.api.sharedDrives.list` | `read` | List shared drives |
| `sharedDrives.update` | `googledrive.api.sharedDrives.update` | `write` | Update a shared drive |
| `storage.getQuota` | `googledrive.api.storage.getQuota` | `read` | Get the user's Google Drive storage quota and usage |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## For AI agents: `googledrivemcp`

Google asks AI agents to reach Google Drive through its own MCP server. This package has a second plugin for that, which needs `corsair` 0.2.210 or newer. `googledrivemcp()` has the operations of `googledrive()` under the same names and with the same inputs, and calls `https://drivemcp.googleapis.com/mcp/v1`. Use `googledrive()` for your own interface and `googledrivemcp()` for an agent.

```ts
import { googledrivemcp } from '@corsair-dev/googledrive/mcp';

createCorsair({ plugins: [googledrivemcp()], /* … */ });
```

- **OAuth client.** Give it a client of its own, marked "Use this client for an AI-powered agent" in Google Auth Platform. Its project needs `drive.googleapis.com` and `drivemcp.googleapis.com` turned on. The permissions are the ones `googledrive()` asks for.
- **Approvals.** Google can ask the person before a call runs. The call then fails with an approval link, and runs when it is repeated after they approve. This needs a `provider_request TEXT` column on `corsair_permissions`.
- **Storage.** It saves nothing it reads.

An input that Google's tools can't do fails with `NotCoveredError` before anything is sent. `googledrivemcp().remoteTools.covers(operation, input)` says so ahead of the call. What † marks can only be known from the file itself, so it fails after a read, and before anything is changed.

On a company account Google can also ask the person before an agent reads a file of someone outside the company.

<!-- coverage -->
| Operation | Google tool | What differs | What it refuses |
|-----------|-------------|--------------|-----------------|
| `files.list` | `search_files` | Files in the trash come back only when the query asks for them. A page is at most 100 files. Without orderBy the best match comes first. The list has no kind or incompleteSearch. An owner has only a name and an email. | fields other than id, name, mimeType, kind, description, starred, trashed, parents, createdTime, modifiedTime, viewedByMeTime, sharedWithMeTime, webViewLink, size, fileExtension, driveId, writersCanShare, properties, appProperties, and the name and email of owners and lastModifyingUser; *; query terms other than name, fullText, mimeType, times, parents, owners, writers, readers, visibility, properties, trashed, starred and sharedWithMe; orderBy other than one of modifiedTime and viewedByMeTime; the domain corpus; spaces other than drive; includePermissionsForView; a page token from the googledrive plugin |
| `files.get` | `get_file_metadata`, `get_file_permissions` | An owner has only a name and an email. A permission has only id, type, role, name, email, expirationTime and pendingOwner. | permissions fields other than those; fields other than id, name, mimeType, kind, description, starred, trashed, parents, createdTime, modifiedTime, viewedByMeTime, sharedWithMeTime, webViewLink, size, fileExtension, driveId, writersCanShare, properties, appProperties, and the name and email of owners and lastModifyingUser; *; acknowledgeAbuse; includePermissionsForView |
| `files.createFromText` | `create_file` | nothing | description; more than one folder; a Google type the text does not turn into |
| `files.upload` | `create_file` | nothing | description; more than one folder; a Google type the file does not turn into † |
| `files.update` | `update_file`, `get_file_metadata`, `upload_file_revision`, `trash_file` | Google asks the person to approve it when others can see the file. Moving to the trash is asked every time, and the answer then has only the id. A new folder takes the place of the old one. After new content the answer has the type the file had before. | new content for a Google Doc, Sheet or Slides file †; more than one of details, content and trash in one call; taking a file out of the trash; removeParents without addParents; more than one folder |
| `files.delete` | **none** |  |  |
| `files.copy` | `copy_file` | nothing | more than one folder |
| `files.move` | `update_file` | Google asks the person to approve it when others can see the file. The new folder takes the place of the old one, whatever removeParents says. | a move without addParents, or to more than one folder |
| `files.download` | `get_file_metadata`, `download_file_content` | nothing | acknowledgeAbuse |
| `files.export` | `get_file_metadata`, `download_file_content` | nothing |  |
| `files.exportText` | `get_file_metadata`, `read_file_content` | The text is laid out by Google’s own reader, not as one heading for each tab. Google says a very large file may be incomplete. |  |
| `files.share` | `share_file`, `get_file_permissions` | Google asks the person to approve it. Someone who has access already gets a higher role, never a lower one. | a whole domain; the owner role; no role; a person or group without an email; allowFileDiscovery; an email message; sharing with someone without a notice to them |
| `folders.create` | `create_file` | nothing | description; more than one folder |
| `folders.get` | `get_file_metadata` | nothing | includePermissionsForView |
| `folders.list` | `search_files` | Files in the trash come back only when the query asks for them. A page is at most 100 files. Without orderBy the best match comes first. The list has no kind or incompleteSearch. | query terms other than name, fullText, mimeType, times, parents, owners, writers, readers, visibility, properties, trashed, starred and sharedWithMe; orderBy other than one of modifiedTime and viewedByMeTime; the domain corpus; spaces other than drive; includePermissionsForView; a page token from the googledrive plugin |
| `folders.delete` | **none** |  |  |
| `folders.share` | `share_file`, `get_file_permissions` | As files.share. | the same as files.share |
| `sharedDrives.create` | **none** |  |  |
| `sharedDrives.get` | `get_shared_drive_metadata` | No kind, theme or colour. | useDomainAdminAccess |
| `sharedDrives.list` | `list_shared_drives` | No kind, theme or colour. | useDomainAdminAccess; a query on anything but the name; a page token from the googledrive plugin |
| `sharedDrives.update` | **none** |  |  |
| `sharedDrives.delete` | **none** |  |  |
| `search.filesAndFolders` | `search_files` | Files in the trash come back only when the query asks for them. A page is at most 100 files. Without orderBy the best match comes first. The list has no kind or incompleteSearch. An owner has only a name and an email. | fields other than id, name, mimeType, kind, description, starred, trashed, parents, createdTime, modifiedTime, viewedByMeTime, sharedWithMeTime, webViewLink, size, fileExtension, driveId, writersCanShare, properties, appProperties, and the name and email of owners and lastModifyingUser; *; query terms other than name, fullText, mimeType, times, parents, owners, writers, readers, visibility, properties, trashed, starred and sharedWithMe; orderBy other than one of modifiedTime and viewedByMeTime; the domain corpus; spaces other than drive; includePermissionsForView; a page token from the googledrive plugin |
| `storage.getQuota` | **none** |  |  |
<!-- /coverage -->

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googledrive

## License

Apache-2.0
