# BookStack for Corsair

Search and edit BookStack pages, organize books and shelves, export content, manage files and control access.

## Connect

End the installation address with a slash to keep every folder, including /api/docs/. Use BookStack v26.12.1 or newer. Your role needs Access System API. Under your profile, open API Tokens, create a token and save its ID and secret. Copy your HTTPS site address including any installation folder. Use count and offset until you reach total. Pass filters as a field or field:operator map, for example {"name:like":"%guide%"}. Search uses page numbers. Use pages.editText for text alone. Full update operations can move content, replace whole tag lists or remove covers. The upload limit is 50,000 KiB and the download limit is 256 MiB. Files use a URL or a Corsair file. Attachment links remain URLs.

Covers the documented content and administration endpoints except for the three API documentation routes. BookStack sends unsigned webhook requests. HTML returned by pages, revisions and comments needs sanitizing before display.

To run the optional live read, set BOOKSTACK_SERVER, BOOKSTACK_TOKEN_ID, BOOKSTACK_API_KEY and BOOKSTACK_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { bookstack } from "@corsair-dev/bookstack"

const sdk = createCorsair({
  plugins: [bookstack({server: process.env.BOOKSTACK_SERVER, tokenId: process.env.BOOKSTACK_TOKEN_ID, key: process.env.BOOKSTACK_API_KEY})]
})
await sdk.bookstack.api.books.list({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `pages.list` | read | Get a listing of pages visible to the user. |
| `pages.create` | write | Create a new page in the system. |
| `pages.get` | read | View the details of a single page. |
| `pages.update` | destructive | Use raw_html from pages.get for HTML edits to preserve includes. Saving HTML clears Markdown, so use markdown only for non-empty Markdown content. For empty markdown, edit raw_html. Supplied tags replace the full list. Changing the parent moves the page. |
| `pages.editText` | write | Use raw_html from pages.get for HTML edits to preserve includes. Saving HTML clears Markdown, so use markdown only for non-empty Markdown content. For empty markdown, edit raw_html. |
| `pages.delete` | destructive | Delete a page. |
| `pages.exportHtml` | read | Export a page as a contained HTML file. |
| `pages.exportPdf` | read | Export a page as a PDF file. |
| `pages.exportPlainText` | read | Export a page as a plain text file. |
| `pages.exportMarkdown` | read | Export a page as a markdown file. |
| `pages.exportZip` | read | Export a page as a contained ZIP file. |
| `chapters.list` | read | Get a listing of chapters visible to the user. |
| `chapters.create` | write | Create a new chapter in the system. |
| `chapters.get` | read | View the details of a single chapter. |
| `chapters.update` | destructive | Update the details of a single chapter. Supplied tags replace all current tags. |
| `chapters.editText` | write | Edit text without moving the item or replacing files or lists. |
| `chapters.delete` | destructive | Delete a chapter. |
| `chapters.exportHtml` | read | Export a chapter as a contained HTML file. |
| `chapters.exportPdf` | read | Export a chapter as a PDF file. |
| `chapters.exportPlainText` | read | Export a chapter as a plain text file. |
| `chapters.exportMarkdown` | read | Export a chapter as a markdown file. |
| `chapters.exportZip` | read | Export a chapter as a contained ZIP file. |
| `books.list` | read | Get a listing of books visible to the user. |
| `books.create` | write | Create a new book in the system. |
| `books.get` | read | View the details of a single book. |
| `books.update` | destructive | Update the details of a single book. Supplied tags replace all current tags. |
| `books.editText` | write | Edit text without moving the item or replacing files or lists. |
| `books.delete` | destructive | Delete a single book. |
| `books.exportHtml` | read | Export a book as a contained HTML file. |
| `books.exportPdf` | read | Export a book as a PDF file. |
| `books.exportPlainText` | read | Export a book as a plain text file. |
| `books.exportMarkdown` | read | Export a book as a markdown file. |
| `books.exportZip` | read | Export a book as a contained ZIP export file. |
| `shelves.list` | read | Get a listing of shelves visible to the user. |
| `shelves.create` | write | Create a new shelf in the system. |
| `shelves.get` | read | View the details of a single shelf. |
| `shelves.update` | destructive | Update the details of a single shelf. Supplied tags replace all current tags. Supplied books replace the membership list. |
| `shelves.editText` | write | Edit text without moving the item or replacing files or lists. |
| `shelves.delete` | destructive | Delete a single shelf. |
| `attachments.list` | read | Get a listing of attachments visible to the user. |
| `attachments.create` | write | Create a new attachment in the system. |
| `attachments.get` | read | Get the details and content of a single attachment of the given ID. |
| `attachments.update` | destructive | Update the details of a single attachment. |
| `attachments.editText` | write | Edit text without moving the item or replacing files or lists. |
| `attachments.delete` | destructive | Delete an attachment of the given ID. |
| `auditLog.list` | read | Get a listing of audit log events in the system. |
| `comments.list` | read | Get a listing of comments visible to the user. |
| `comments.create` | destructive | Create a new comment on a page. |
| `comments.get` | read | Read the details of a single comment, along with its direct replies. |
| `comments.update` | destructive | Update the content or archived status of an existing comment. |
| `comments.delete` | destructive | Delete a single comment from the system. |
| `contentPermissions.get` | read | Read the configured content-level permissions for the item of the given type and ID. |
| `contentPermissions.update` | destructive | Update the configured content-level permission overrides for the item of the given type and ID. The supplied role list replaces existing overrides. |
| `imageGallery.list` | read | Get a listing of images in the system. |
| `imageGallery.create` | write | Create a new image in the system. |
| `imageGallery.downloadByUrl` | read | Read the image file data for a single image in the system, using the provided URL to identify the image instead of its ID, which is provided as a \"URL\" query parameter. |
| `imageGallery.get` | read | View the details of a single image. |
| `imageGallery.download` | read | Read the image file data for a single image in the system. |
| `imageGallery.update` | destructive | Update the details of an existing image in the system. |
| `imageGallery.editText` | write | Edit text without moving the item or replacing files or lists. |
| `imageGallery.delete` | destructive | Delete an image from the system. |
| `imports.list` | read | List existing ZIP imports visible to the user. |
| `imports.create` | write | Start a new import from a ZIP file. |
| `imports.get` | read | Read details of a pending ZIP import. |
| `imports.run` | destructive | Run the import process for an uploaded ZIP import. |
| `imports.delete` | destructive | Delete a pending ZIP import from the system. |
| `recycleBin.list` | read | Get a top-level listing of the items in the recycle bin. |
| `recycleBin.restore` | destructive | Restore a single deletion from the recycle bin. |
| `recycleBin.purge` | destructive | Permanently erase this item and its contents. |
| `revisions.list` | read | Get a listing of all visible page revisions across all pages. |
| `revisions.get` | read | View the details of a single saved page revision. |
| `revisions.restore` | destructive | Restore the contents of the revision, of the given ID, updating the current state of the related page to this revision's content. |
| `revisions.changes` | read | Get the changes (as a HTML-based diff) of a revision when compared to the previous available revision for the same page. |
| `revisions.delete` | destructive | Delete the revision of the given ID. |
| `roles.list` | read | Get a listing of roles in the system. |
| `roles.create` | destructive | Create a new role in the system. |
| `roles.get` | read | View the details of a single role. |
| `roles.update` | destructive | Update an existing role in the system. |
| `roles.delete` | destructive | Delete a role from the system. |
| `search.all` | read | Run a search query against all main content types (shelves, books, chapters & pages) in the system. |
| `search.book` | read | Run a search query against the contents of a single book, searching its pages and chapters. |
| `search.chapter` | read | Run a search query against the contents of a single chapter. |
| `system.get` | read | Read details regarding the BookStack instance. |
| `tags.listNames` | read | Get a list of tag names used in the system. |
| `tags.listValues` | read | Get a list of tag values, which have been set for the given tag name, which must be provided as a query parameter on the request. |
| `users.list` | read | Get a listing of users in the system. |
| `users.create` | destructive | Create a new user in the system. May send an invitation. |
| `users.get` | read | View the details of a single user. |
| `users.update` | destructive | Update an existing user in the system. |
| `users.delete` | destructive | Delete a user from the system. |
