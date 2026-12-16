# @corsair-dev/siteleaf

Manage Siteleaf sites, collections, pages, documents, files and publishing from Corsair.

## Install

```bash
pnpm add @corsair-dev/siteleaf
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.create` | `siteleaf.api.collections.create` | `destructive` | Create a collection. |
| `collections.delete` | `siteleaf.api.collections.delete` | `destructive` | Delete a collection. Removes the selected resource. |
| `collections.get` | `siteleaf.api.collections.get` | `read` | Get a collection. |
| `collections.list` | `siteleaf.api.collections.list` | `read` | List collections. Pass page and per_page to paginate. Continue with the nextPage value when present. |
| `collections.listFiles` | `siteleaf.api.collections.listFiles` | `read` | List collection files. Pass page and per_page to paginate. Continue with the nextPage value when present. |
| `collections.update` | `siteleaf.api.collections.update` | `destructive` | Update a collection. |
| `collections.uploadFile` | `siteleaf.api.collections.uploadFile` | `destructive` | Create a collection file. |
| `documents.create` | `siteleaf.api.documents.create` | `destructive` | Create a document. |
| `documents.delete` | `siteleaf.api.documents.delete` | `destructive` | Delete a document. Removes the selected resource. |
| `documents.get` | `siteleaf.api.documents.get` | `read` | Get a document. |
| `documents.list` | `siteleaf.api.documents.list` | `read` | List documents. Pass page and per_page to paginate. Continue with the nextPage value when present. |
| `documents.update` | `siteleaf.api.documents.update` | `destructive` | Update a document. |
| `jobs.cancel` | `siteleaf.api.jobs.cancel` | `destructive` | Cancel a job. Stops an active publish, preview, or sync job. |
| `jobs.get` | `siteleaf.api.jobs.get` | `read` | Listen to a job. Read the streamed status events until the job stream ends. |
| `pages.create` | `siteleaf.api.pages.create` | `destructive` | Create a page. |
| `pages.delete` | `siteleaf.api.pages.delete` | `destructive` | Delete a page. Removes the selected resource. |
| `pages.get` | `siteleaf.api.pages.get` | `read` | Get a page. |
| `pages.list` | `siteleaf.api.pages.list` | `read` | List pages. Pass page and per_page to paginate. Continue with the nextPage value when present. |
| `pages.update` | `siteleaf.api.pages.update` | `destructive` | Update a page. |
| `roles.create` | `siteleaf.api.roles.create` | `destructive` | Create a role. Changes account access to the site. |
| `roles.delete` | `siteleaf.api.roles.delete` | `destructive` | Delete a role. Changes account access to the site. Removes the selected resource. |
| `roles.get` | `siteleaf.api.roles.get` | `read` | Get a role. |
| `roles.update` | `siteleaf.api.roles.update` | `destructive` | Update a role. Changes account access to the site. |
| `sites.create` | `siteleaf.api.sites.create` | `destructive` | Create a site. Creates a new site under the authenticated account. |
| `sites.delete` | `siteleaf.api.sites.delete` | `destructive` | Delete a site. Removes the selected resource. |
| `sites.get` | `siteleaf.api.sites.get` | `read` | Get a site. |
| `sites.list` | `siteleaf.api.sites.list` | `read` | List your sites. Pass page and per_page to paginate. Continue with the nextPage value when present. |
| `sites.listCategories` | `siteleaf.api.sites.listCategories` | `read` | List post categories. |
| `sites.listTags` | `siteleaf.api.sites.listTags` | `read` | List post tags. |
| `sites.publish` | `siteleaf.api.sites.publish` | `destructive` | Publish a site. Starts a publishing job and can make the site public. Use the returned job_id to read status. |
| `sites.update` | `siteleaf.api.sites.update` | `destructive` | Update a site. |
| `source.deleteFile` | `siteleaf.api.source.deleteFile` | `destructive` | Delete a file. Removes the selected resource. |
| `source.get` | `siteleaf.api.source.get` | `read` | Get files. Returns a file or directory listing. Omit name to list the root source directory. |
| `source.putFile` | `siteleaf.api.source.putFile` | `destructive` | Create or replace a file. Uploads a multipart source file and replaces any file at the same path. |
| `users.getMe` | `siteleaf.api.users.getMe` | `read` | Get the currently authenticated user. |
| `users.list` | `siteleaf.api.users.list` | `read` | List users. Pass page and per_page to paginate. Continue with the nextPage value when present. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/siteleaf

## License

Apache-2.0
