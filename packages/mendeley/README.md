# Mendeley for Corsair

Search the Mendeley catalog, manage a research library, annotate papers and collaborate in private groups.

## Connect

[Register your application](https://dev.mendeley.com/reference/topics/application_registration.html). For Hub, register `https://auth.corsair.dev/oauth/callback`. The example assumes an initialized Corsair database and a connected account.

Use a registered Mendeley OAuth application with the all scope. Save the same redirect URL for authorization and refresh. Managed sign-in depends on a registered Corsair application. Start with profiles.me and documents.list. Pass next_url back to the same operation to continue a list. Use files.list for the document ID and filehash needed by annotations. Supply a filename and MIME type for uploads, with a limit of 256 MiB per file. A content ticket from files.uploadContent can be linked to a document or added to a dataset. Check the resulting library before repeating a change after a timeout. Shared changes, group invitations, dataset publication and removals require approval. Mendeley documents that invitation email delivery is disabled. For the optional profile smoke test, set MENDELEY_LIVE=1 and MENDELEY_ACCESS_TOKEN, MENDELEY_CLIENT_ID and MENDELEY_CLIENT_SECRET.

```ts
import { createCorsair } from "corsair/core"
import { mendeley } from "@corsair-dev/mendeley"

const sdk = createCorsair({
  plugins: [mendeley({authType:'oauth_2'})],
  database,
  kek: process.env.CORSAIR_KEK!
})
await sdk.mendeley.api.profiles.me({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `profiles.me` | read | Get the connected researcher and their profile ID. |
| `profiles.get` | read | Look up the available profile fields for a member by ID. |
| `documents.get` | read | Read a reference by its library ID. |
| `documents.list` | read | List references in the personal library or a group, optionally filtered by modification date. |
| `documents.bibtex` | read | Export one reference as BibTeX. |
| `documents.listBibtex` | read | Export a page of references as BibTeX. |
| `documents.create` | write | Save a reference in the personal library with catalog publication disabled. |
| `documents.createShared` | destructive | Add a reference to a shared group library, visible to other members. |
| `documents.update` | destructive | Update a reference, which may be shared. Setting hidden to false allows catalog publication. Null clears a field. Use if_unmodified_since to avoid overwriting a newer revision. |
| `documents.trash` | destructive | Remove a reference from the library and send it to trash. |
| `documents.delete` | destructive | Permanently delete a reference from the library without using trash. |
| `documents.deleted` | read | List IDs removed from a library since a timestamp. |
| `trash.get` | read | Read a trashed reference. |
| `trash.list` | read | List references in personal or group trash. |
| `trash.restore` | destructive | Restore a reference to its original library, which may be shared. |
| `trash.delete` | destructive | Permanently remove a trashed reference. |
| `catalog.lookup` | read | Find catalog records by DOI, file hash or another identifier. |
| `catalog.get` | read | Read the catalog record and optional readership statistics. |
| `catalog.search` | read | Find references in the public catalog with a text query. |
| `catalog.advancedSearch` | read | Search the public catalog by title, author, publication or abstract. |
| `documents.search` | read | Find references in your personal library with a text query. |
| `documents.advancedSearch` | read | Search your personal library by title, author, publication or abstract. |
| `catalog.match` | read | Match citation metadata to a catalog ID and confidence score. |
| `annotations.list` | read | List notes and highlights for a document or group. |
| `annotations.get` | read | Read a single note or highlight. |
| `annotations.create` | write | Add a private note or highlight. |
| `annotations.share` | destructive | Share a note or highlight with group members. |
| `annotations.update` | destructive | Change a note or highlight, which may be visible to the group. |
| `annotations.delete` | destructive | Delete the note or highlight, including any copy shared with a group. |
| `folders.list` | read | List folders in your library or a group. |
| `folders.create` | write | Create a top-level personal folder. |
| `folders.createSubfolder` | destructive | Create a child folder under a potentially shared parent. |
| `folders.createShared` | destructive | Create a folder in a shared group library. |
| `folders.update` | destructive | Rename or move a folder, including a shared folder. |
| `folders.delete` | destructive | Delete the folder from its library, which may be shared. |
| `folders.documents` | read | List document IDs in a folder. Use documents.get to read each reference. |
| `folders.addDocument` | destructive | Add a document to a folder, which may be shared. |
| `folders.removeDocument` | destructive | Remove a document from the folder while keeping it in the library. |
| `files.list` | read | List file IDs, filenames and hashes by document or library. |
| `documents.importFile` | destructive | Extract a reference from an uploaded file. Mendeley may add its metadata to the catalog. |
| `files.uploadContent` | write | Upload bytes and obtain a content ticket to link to a file or dataset. |
| `files.upload` | destructive | Upload and attach a file to a document. Group members can read files on shared documents. |
| `files.link` | destructive | Attach a content ticket to a document. Group members can read files on shared documents. |
| `files.download` | read | Download the attachment through its temporary storage link. |
| `files.delete` | destructive | Permanently delete the attachment. Mendeley cannot recover it. |
| `groups.list` | read | List groups the connected researcher belongs to. |
| `groups.get` | read | Read a group by ID. |
| `groups.members` | read | List group members, roles and join dates. |
| `groups.listV2` | read | List private groups through the v2 API. |
| `groups.create` | destructive | Create a private group for collaboration. |
| `groups.update` | destructive | Change the group name, description, disciplines or tags for all members. |
| `groups.delete` | destructive | Delete a group and remove access for its members. |
| `groups.details` | read | Read the group using the v2 representation. |
| `groups.listMembers` | read | List group members with the v2 API. |
| `groups.removeMember` | destructive | Revoke a member’s access to the group. |
| `groups.setRole` | destructive | Grant or remove group administrator privileges. |
| `groups.invite` | destructive | Invite researchers to access the group. Inspect each recipient for failures. Email delivery is disabled according to Mendeley. |
| `invitations.list` | read | List invitations for a group. |
| `invitations.mine` | read | List invitations for the connected researcher. |
| `invitations.accept` | destructive | Accept an invitation and join the group. |
| `invitations.decline` | destructive | Decline an invitation to the group. |
| `invitations.revoke` | destructive | Withdraw a pending group invitation. |
| `invitations.resend` | destructive | Request another invitation. Mendeley documents that email delivery is disabled. |
| `datasets.list` | read | List public datasets, optionally by article DOI. Pass field paths such as results.contributors.first_name. The ID is always requested. |
| `datasets.get` | read | Read a published dataset by its short ID and optional version. |
| `drafts.list` | read | List draft datasets by your role. |
| `drafts.get` | read | Read a draft available to the connected account. |
| `drafts.create` | write | Create an unpublished research dataset. |
| `drafts.update` | write | Edit the metadata of an unpublished dataset. |
| `drafts.addFile` | write | Attach uploaded content to an unpublished dataset. |
| `drafts.publish` | destructive | Publish the next public dataset version, including its files and contributor details. |
| `drafts.delete` | destructive | Delete the unpublished draft dataset. |
| `reference.academicStatuses` | read | List academic statuses. |
| `reference.disciplines` | read | List disciplines and subdisciplines. |
| `reference.identifiers` | read | List document identifier types. |
| `reference.subjectAreas` | read | List subject areas. |
| `reference.roles` | read | List user roles. |
| `institutions.trees` | read | Find institution trees containing an institution. Large trees can return 403. |
| `institutions.tree` | read | Read an institution subtree. |
| `institutions.list` | read | Find institutions using a hint, email address, name or location. |
| `institutions.get` | read | Read an institution by ID. |
| `locations.suggest` | read | Suggest locations by name prefix. |
| `locations.get` | read | Read a location by ID. |
| `datasets.downloadFile` | read | Download a dataset file using its content_details.id from the dataset record. Temporary links stay private. |
| `drafts.downloadFile` | read | Download a dataset file using its content_details.id from the dataset record. Temporary links stay private. |
