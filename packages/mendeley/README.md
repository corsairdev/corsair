# @corsair-dev/mendeley

Search the Mendeley catalog, manage a research library, annotate papers and collaborate in private groups.

## Install

```bash
pnpm add @corsair-dev/mendeley
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.create` | `mendeley.api.annotations.create` | `write` | Add a private note or highlight. |
| `annotations.delete` | `mendeley.api.annotations.delete` | `destructive` | Delete the note or highlight, including any copy shared with a group. |
| `annotations.get` | `mendeley.api.annotations.get` | `read` | Read a single note or highlight. |
| `annotations.list` | `mendeley.api.annotations.list` | `read` | List notes and highlights for a document or group. |
| `annotations.share` | `mendeley.api.annotations.share` | `destructive` | Share a note or highlight with group members. |
| `annotations.update` | `mendeley.api.annotations.update` | `destructive` | Change a note or highlight, which may be visible to the group. |
| `catalog.advancedSearch` | `mendeley.api.catalog.advancedSearch` | `read` | Search the public catalog by title, author, publication or abstract. |
| `catalog.get` | `mendeley.api.catalog.get` | `read` | Read the catalog record and optional readership statistics. |
| `catalog.lookup` | `mendeley.api.catalog.lookup` | `read` | Find catalog records by DOI, file hash or another identifier. |
| `catalog.match` | `mendeley.api.catalog.match` | `read` | Match citation metadata to a catalog ID and confidence score. |
| `catalog.search` | `mendeley.api.catalog.search` | `read` | Find references in the public catalog with a text query. |
| `datasets.downloadFile` | `mendeley.api.datasets.downloadFile` | `read` | Download a dataset file using its content_details.id from the dataset record. Temporary links stay private. |
| `datasets.get` | `mendeley.api.datasets.get` | `read` | Read a published dataset by its short ID and optional version. |
| `datasets.list` | `mendeley.api.datasets.list` | `read` | List public datasets, optionally by article DOI. Pass field paths such as results.contributors.first_name. The ID is always requested. |
| `documents.advancedSearch` | `mendeley.api.documents.advancedSearch` | `read` | Search your personal library by title, author, publication or abstract. |
| `documents.bibtex` | `mendeley.api.documents.bibtex` | `read` | Export one reference as BibTeX. |
| `documents.create` | `mendeley.api.documents.create` | `write` | Save a reference in the personal library with catalog publication disabled. |
| `documents.createShared` | `mendeley.api.documents.createShared` | `destructive` | Add a reference to a shared group library, visible to other members. |
| `documents.delete` | `mendeley.api.documents.delete` | `destructive` | Permanently delete a reference from the library without using trash. If the reference is in a group library, this applies for every member. |
| `documents.deleted` | `mendeley.api.documents.deleted` | `read` | List IDs removed from a library since a timestamp. |
| `documents.edit` | `mendeley.api.documents.edit` | `write` | Correct the title, authors, tags or other details of a reference, which may be shared. Null clears a field. To avoid overwriting a newer edit, pass the last_modified you read as if_unmodified_since. The check has one-second precision, so an edit within a second of that time is not detected. |
| `documents.get` | `mendeley.api.documents.get` | `read` | Read a reference by its library ID. |
| `documents.importFile` | `mendeley.api.documents.importFile` | `destructive` | Extract a reference from an uploaded file. Mendeley may add its metadata to the catalog. |
| `documents.list` | `mendeley.api.documents.list` | `read` | List references in the personal library or a group, optionally filtered by modification date. |
| `documents.listBibtex` | `mendeley.api.documents.listBibtex` | `read` | Export a page of references as BibTeX. |
| `documents.search` | `mendeley.api.documents.search` | `read` | Find references in your personal library with a text query. |
| `documents.trash` | `mendeley.api.documents.trash` | `destructive` | Remove a reference from the library and send it to trash. If the reference is in a group library, this applies for every member. |
| `documents.update` | `mendeley.api.documents.update` | `destructive` | Update a reference, including whether it is hidden. Setting hidden to false allows catalog publication. Use documents.edit for every other field. Null clears a field. To avoid overwriting a newer edit, pass the last_modified you read as if_unmodified_since. The check has one-second precision, so an edit within a second of that time is not detected. |
| `drafts.addFile` | `mendeley.api.drafts.addFile` | `write` | Attach uploaded content to an unpublished dataset. |
| `drafts.create` | `mendeley.api.drafts.create` | `write` | Create an unpublished research dataset. |
| `drafts.delete` | `mendeley.api.drafts.delete` | `destructive` | Delete the unpublished draft dataset. |
| `drafts.downloadFile` | `mendeley.api.drafts.downloadFile` | `read` | Download a dataset file using its content_details.id from the dataset record. Temporary links stay private. |
| `drafts.get` | `mendeley.api.drafts.get` | `read` | Read a draft available to the connected account. |
| `drafts.list` | `mendeley.api.drafts.list` | `read` | List draft datasets by your role. |
| `drafts.publish` | `mendeley.api.drafts.publish` | `destructive` | Publish the next public dataset version, including its files and contributor details. |
| `drafts.update` | `mendeley.api.drafts.update` | `write` | Edit the metadata of an unpublished dataset. |
| `files.delete` | `mendeley.api.files.delete` | `destructive` | Permanently delete the attachment. Mendeley cannot recover it. If its reference is in a group library, this applies for every member. |
| `files.download` | `mendeley.api.files.download` | `read` | Download the attachment through its temporary storage link. |
| `files.link` | `mendeley.api.files.link` | `destructive` | Attach a content ticket to a document. Group members can read files on shared documents. |
| `files.list` | `mendeley.api.files.list` | `read` | List file IDs, filenames and hashes by document or library. |
| `files.upload` | `mendeley.api.files.upload` | `destructive` | Upload and attach a file to a document. Group members can read files on shared documents. |
| `files.uploadContent` | `mendeley.api.files.uploadContent` | `write` | Upload bytes and obtain a content ticket to link to a file or dataset. |
| `folders.addDocument` | `mendeley.api.folders.addDocument` | `write` | Add a document to a folder, which may be shared. |
| `folders.create` | `mendeley.api.folders.create` | `write` | Create a top-level personal folder. |
| `folders.createShared` | `mendeley.api.folders.createShared` | `destructive` | Create a folder in a shared group library. |
| `folders.createSubfolder` | `mendeley.api.folders.createSubfolder` | `write` | Create a child folder under a potentially shared parent. |
| `folders.delete` | `mendeley.api.folders.delete` | `destructive` | Delete the folder from its library, which may be shared. |
| `folders.documents` | `mendeley.api.folders.documents` | `read` | List document IDs in a folder. Use documents.get to read each reference. |
| `folders.list` | `mendeley.api.folders.list` | `read` | List folders in your library or a group. |
| `folders.removeDocument` | `mendeley.api.folders.removeDocument` | `write` | Remove a document from the folder while keeping it in the library. |
| `folders.update` | `mendeley.api.folders.update` | `write` | Rename or move a folder, including a shared folder. |
| `groups.create` | `mendeley.api.groups.create` | `destructive` | Create a private group for collaboration. |
| `groups.delete` | `mendeley.api.groups.delete` | `destructive` | Delete a group and remove access for its members. |
| `groups.details` | `mendeley.api.groups.details` | `read` | Read the group using the v2 representation. |
| `groups.get` | `mendeley.api.groups.get` | `read` | Read a group by ID. |
| `groups.invite` | `mendeley.api.groups.invite` | `destructive` | Invite researchers to access the group. Inspect each recipient for failures. Email delivery is disabled according to Mendeley. |
| `groups.list` | `mendeley.api.groups.list` | `read` | List groups the connected researcher belongs to. |
| `groups.listMembers` | `mendeley.api.groups.listMembers` | `read` | List group members with the v2 API. |
| `groups.listV2` | `mendeley.api.groups.listV2` | `read` | List private groups through the v2 API. |
| `groups.members` | `mendeley.api.groups.members` | `read` | List group members, roles and join dates. |
| `groups.removeMember` | `mendeley.api.groups.removeMember` | `destructive` | Revoke a member’s access to the group. |
| `groups.setRole` | `mendeley.api.groups.setRole` | `destructive` | Grant or remove group administrator privileges. |
| `groups.update` | `mendeley.api.groups.update` | `destructive` | Change the group name, description, disciplines or tags for all members. |
| `institutions.get` | `mendeley.api.institutions.get` | `read` | Read an institution by ID. |
| `institutions.list` | `mendeley.api.institutions.list` | `read` | Find institutions using a hint, email address, name or location. |
| `institutions.tree` | `mendeley.api.institutions.tree` | `read` | Read an institution subtree. |
| `institutions.trees` | `mendeley.api.institutions.trees` | `read` | Find institution trees containing an institution. Large trees can return 403. |
| `invitations.accept` | `mendeley.api.invitations.accept` | `destructive` | Accept an invitation and join the group. |
| `invitations.decline` | `mendeley.api.invitations.decline` | `destructive` | Decline an invitation to the group. |
| `invitations.list` | `mendeley.api.invitations.list` | `read` | List invitations for a group. |
| `invitations.mine` | `mendeley.api.invitations.mine` | `read` | List invitations for the connected researcher. |
| `invitations.resend` | `mendeley.api.invitations.resend` | `destructive` | Request another invitation. Mendeley documents that email delivery is disabled. |
| `invitations.revoke` | `mendeley.api.invitations.revoke` | `destructive` | Withdraw a pending group invitation. |
| `locations.get` | `mendeley.api.locations.get` | `read` | Read a location by ID. |
| `locations.suggest` | `mendeley.api.locations.suggest` | `read` | Suggest locations by name prefix. |
| `profiles.get` | `mendeley.api.profiles.get` | `read` | Look up the available profile fields for a member by ID. |
| `profiles.me` | `mendeley.api.profiles.me` | `read` | Get the connected researcher and their profile ID. |
| `reference.academicStatuses` | `mendeley.api.reference.academicStatuses` | `read` | List academic statuses. |
| `reference.disciplines` | `mendeley.api.reference.disciplines` | `read` | List disciplines and subdisciplines. |
| `reference.identifiers` | `mendeley.api.reference.identifiers` | `read` | List document identifier types. |
| `reference.roles` | `mendeley.api.reference.roles` | `read` | List user roles. |
| `reference.subjectAreas` | `mendeley.api.reference.subjectAreas` | `read` | List subject areas. |
| `trash.delete` | `mendeley.api.trash.delete` | `destructive` | Permanently remove a trashed reference. If the reference is in a group library, this applies for every member. |
| `trash.get` | `mendeley.api.trash.get` | `read` | Read a trashed reference. |
| `trash.list` | `mendeley.api.trash.list` | `read` | List references in personal or group trash. |
| `trash.restore` | `mendeley.api.trash.restore` | `write` | Restore a reference to its original library, which may be shared. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mendeley

## License

Apache-2.0
