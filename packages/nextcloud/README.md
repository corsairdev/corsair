# Nextcloud for Corsair

Manage files, calendars, contacts, notes and shares on your Nextcloud server.

## Connect

Use an app password and its login name. Each server can also register its own OAuth client. File uploads refuse overwrites unless you choose replace. Calendar writes can send invitations. Target Nextcloud 35 or newer, with Notes 6.1 for attachments. Copy your HTTPS server address, including the installation directory. Create an app password under Personal settings → Security. Use the login name associated with that password. DAV calls look up the account ID automatically.

For OAuth, configure server on the plugin and register the exact callback under Administration → Security. Save server with the OAuth account. Nextcloud grants broad account access without scopes. Use a separate configuration per server.

Use files.list for the root and files.listFolder for a relative path. Supply calendar and address book IDs from the collection hrefs and resource names including .ics or .vcf. The name field is already decoded. Use calendar.query for a UTC range and contacts.query to find a contact by name. Send complete iCalendar and vCard files. Read the ETag before replacing content. For notes, repeat chunkSize with each returned chunkCursor until null. Share reads include existing public URLs. Treat them as sensitive. Check the individual DAV statuses for partial failures.

Set NEXTCLOUD_LIVE=1, NEXTCLOUD_SERVER, NEXTCLOUD_USERNAME and NEXTCLOUD_API_KEY to run the optional account check.

```ts
import { createCorsair } from "corsair/core"
import { nextcloud } from "@corsair-dev/nextcloud"

const { nextcloud: cloud } = createCorsair({
  plugins: [nextcloud({server: process.env.NEXTCLOUD_SERVER, username: process.env.NEXTCLOUD_USERNAME, key: process.env.NEXTCLOUD_API_KEY})]
})
await cloud.api.files.list({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `account.get` | read | Read the signed-in user ID and profile. |
| `files.list` | read | List files and folders in the account root. |
| `files.listFolder` | read | List a folder and its immediate children. |
| `files.stat` | read | Read properties and ETag of a file or folder. |
| `files.createFolder` | write | Create a folder without replacing an existing entry. |
| `files.move` | write | Move an item without overwriting its destination. |
| `files.copy` | write | Copy an item without overwriting its destination. |
| `files.setFavorite` | write | Set or clear a favorite. |
| `files.download` | read | Download a file by relative path. |
| `files.upload` | write | Create a new resource without overwriting. |
| `files.replace` | destructive | Replace the complete resource, losing omitted data. |
| `files.delete` | destructive | Delete the resource. Folder deletion is recursive. |
| `calendar.list` | read | List available calendars. |
| `calendar.listItems` | read | List resource names and ETags in the collection. |
| `calendar.download` | read | Download the complete ics resource. |
| `calendar.create` | destructive | Create a new resource without overwriting. May notify attendees. |
| `calendar.replace` | destructive | Replace the complete resource, losing omitted data. May notify attendees. |
| `calendar.delete` | destructive | Delete the resource. May notify attendees. |
| `contacts.list` | read | List available address books. |
| `contacts.listItems` | read | List resource names and ETags in the collection. |
| `contacts.download` | read | Download the complete vcf resource. |
| `contacts.create` | write | Create a new resource without overwriting. |
| `contacts.replace` | destructive | Replace the complete resource, losing omitted data. |
| `contacts.delete` | destructive | Delete the resource. |
| `notes.list` | read | List notes and return the next chunk cursor. |
| `notes.get` | read | Read a note with its ETag. |
| `notes.create` | write | Create a note. |
| `notes.update` | write | Edit supplied fields. Supply the previous ETag to prevent lost changes. |
| `notes.updateSettings` | write | Edit note preferences. |
| `notes.getSettings` | read | Read note preferences. |
| `notes.downloadAttachment` | read | Download an attachment using the path in the note. |
| `notes.uploadAttachment` | write | Attach a file and return its relative name. |
| `notes.deleteAttachment` | destructive | Delete an attachment. |
| `notes.delete` | destructive | Delete the note. |
| `shares.list` | read | List local shares. |
| `shares.listRemote` | read | List accepted federated shares. |
| `shares.listPending` | read | List pending federated shares. |
| `shares.get` | read | Read a share. |
| `shares.getRemote` | read | Read a federated share. |
| `shares.delete` | destructive | Revoke a share. |
| `shares.deleteRemote` | destructive | Remove a federated share. |
| `shares.accept` | destructive | Accept a federated share. |
| `shares.decline` | destructive | Decline a federated share. |
| `shares.sendEmail` | destructive | Email the share recipients. |
| `shares.create` | destructive | Grant access. Type 3 creates a public link. May email the recipient or allow public uploads. Prefer permissions over legacy publicUpload. |
| `shares.update` | destructive | Change access, expiration or upload permissions. Prefer permissions over legacy publicUpload. |

| `calendar.query` | read | Read events overlapping a UTC interval (YYYYMMDDTHHMMSSZ). The end is exclusive. |

| `contacts.query` | read | Find vCards by formatted name. The response includes address-data. |
