# @corsair-dev/onenote

Connect OneNote to Corsair with 116 operations.

## Install

```bash
pnpm add @corsair-dev/onenote
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `notebooks.copy` | `onenote.api.notebooks.copy` | `write` | Invoke action copyNotebook. |
| `notebooks.copyForGroup` | `onenote.api.notebooks.copyForGroup` | `write` | Invoke action copyNotebook. |
| `notebooks.copyForSite` | `onenote.api.notebooks.copyForSite` | `write` | Invoke action copyNotebook. |
| `notebooks.copyForUser` | `onenote.api.notebooks.copyForUser` | `write` | Invoke action copyNotebook. |
| `notebooks.create` | `onenote.api.notebooks.create` | `write` | Create notebook in OneNote using the documented API. |
| `notebooks.createForGroup` | `onenote.api.notebooks.createForGroup` | `write` | Create new navigation property to notebooks for groups. |
| `notebooks.createForSite` | `onenote.api.notebooks.createForSite` | `write` | Create new navigation property to notebooks for sites. |
| `notebooks.createForUser` | `onenote.api.notebooks.createForUser` | `write` | Create new navigation property to notebooks for users. |
| `notebooks.get` | `onenote.api.notebooks.get` | `read` | Get notebook in OneNote using the documented API. |
| `notebooks.getForGroup` | `onenote.api.notebooks.getForGroup` | `read` | Get notebooks from groups. |
| `notebooks.getForSite` | `onenote.api.notebooks.getForSite` | `read` | Get notebooks from sites. |
| `notebooks.getForUser` | `onenote.api.notebooks.getForUser` | `read` | Get notebooks from users. |
| `notebooks.getFromWebUrl` | `onenote.api.notebooks.getFromWebUrl` | `write` | Invoke action getNotebookFromWebUrl. |
| `notebooks.getFromWebUrlForUser` | `onenote.api.notebooks.getFromWebUrlForUser` | `write` | Invoke action getNotebookFromWebUrl. |
| `notebooks.list` | `onenote.api.notebooks.list` | `read` | List notebooks in OneNote using the documented API. |
| `notebooks.listForGroup` | `onenote.api.notebooks.listForGroup` | `read` | Get notebooks from groups. |
| `notebooks.listForSite` | `onenote.api.notebooks.listForSite` | `read` | Get notebooks from sites. |
| `notebooks.listForUser` | `onenote.api.notebooks.listForUser` | `read` | Get notebooks from users. |
| `notebooks.listRecent` | `onenote.api.notebooks.listRecent` | `read` | Invoke function getRecentNotebooks. |
| `notebooks.listRecentForUser` | `onenote.api.notebooks.listRecentForUser` | `read` | Invoke function getRecentNotebooks. |
| `operations.get` | `onenote.api.operations.get` | `read` | Get onenoteOperation. |
| `operations.getForGroup` | `onenote.api.operations.getForGroup` | `read` | Get operations from groups. |
| `operations.getForSite` | `onenote.api.operations.getForSite` | `read` | Get operations from sites. |
| `operations.getForUser` | `onenote.api.operations.getForUser` | `read` | Get operations from users. |
| `pages.copyToSection` | `onenote.api.pages.copyToSection` | `write` | Invoke action copyToSection. |
| `pages.copyToSectionForGroup` | `onenote.api.pages.copyToSectionForGroup` | `write` | Invoke action copyToSection. |
| `pages.copyToSectionForSite` | `onenote.api.pages.copyToSectionForSite` | `write` | Invoke action copyToSection. |
| `pages.copyToSectionForUser` | `onenote.api.pages.copyToSectionForUser` | `write` | Invoke action copyToSection. |
| `pages.create` | `onenote.api.pages.create` | `write` | Create onenotePage in OneNote using the documented API. |
| `pages.createForGroup` | `onenote.api.pages.createForGroup` | `write` | Create new navigation property to pages for groups. |
| `pages.createForSite` | `onenote.api.pages.createForSite` | `write` | Create new navigation property to pages for sites. |
| `pages.createForUser` | `onenote.api.pages.createForUser` | `write` | Create new navigation property to pages for users. |
| `pages.createInSection` | `onenote.api.pages.createInSection` | `write` | Create page in OneNote using the documented API. |
| `pages.createInSectionForGroup` | `onenote.api.pages.createInSectionForGroup` | `write` | Create new navigation property to pages for groups. |
| `pages.createInSectionForSite` | `onenote.api.pages.createInSectionForSite` | `write` | Create new navigation property to pages for sites. |
| `pages.createInSectionForUser` | `onenote.api.pages.createInSectionForUser` | `write` | Create new navigation property to pages for users. |
| `pages.delete` | `onenote.api.pages.delete` | `destructive` | Delete page in OneNote using the documented API. |
| `pages.deleteForGroup` | `onenote.api.pages.deleteForGroup` | `destructive` | Delete navigation property pages for groups. |
| `pages.deleteForSite` | `onenote.api.pages.deleteForSite` | `destructive` | Delete navigation property pages for sites. |
| `pages.deleteForUser` | `onenote.api.pages.deleteForUser` | `destructive` | Delete navigation property pages for users. |
| `pages.get` | `onenote.api.pages.get` | `read` | Get page in OneNote using the documented API. |
| `pages.getContent` | `onenote.api.pages.getContent` | `read` | Get content for the navigation property pages from me. |
| `pages.getContentForGroup` | `onenote.api.pages.getContentForGroup` | `read` | Get content for the navigation property pages from groups. |
| `pages.getContentForSite` | `onenote.api.pages.getContentForSite` | `read` | Get content for the navigation property pages from sites. |
| `pages.getContentForUser` | `onenote.api.pages.getContentForUser` | `read` | Get content for the navigation property pages from users. |
| `pages.getForGroup` | `onenote.api.pages.getForGroup` | `read` | Get pages from groups. |
| `pages.getForSite` | `onenote.api.pages.getForSite` | `read` | Get pages from sites. |
| `pages.getForUser` | `onenote.api.pages.getForUser` | `read` | Get pages from users. |
| `pages.list` | `onenote.api.pages.list` | `read` | List onenotePages in OneNote using the documented API. |
| `pages.listForGroup` | `onenote.api.pages.listForGroup` | `read` | Get pages from groups. |
| `pages.listForSite` | `onenote.api.pages.listForSite` | `read` | Get pages from sites. |
| `pages.listForUser` | `onenote.api.pages.listForUser` | `read` | Get pages from users. |
| `pages.listInSection` | `onenote.api.pages.listInSection` | `read` | List pages in OneNote using the documented API. |
| `pages.listInSectionForGroup` | `onenote.api.pages.listInSectionForGroup` | `read` | Get pages from groups. |
| `pages.listInSectionForSite` | `onenote.api.pages.listInSectionForSite` | `read` | Get pages from sites. |
| `pages.listInSectionForUser` | `onenote.api.pages.listInSectionForUser` | `read` | Get pages from users. |
| `pages.updateContent` | `onenote.api.pages.updateContent` | `write` | Edit the HTML content of a OneNote page. |
| `pages.updateContentForGroup` | `onenote.api.pages.updateContentForGroup` | `write` | Edit the HTML content of a OneNote page. |
| `pages.updateContentForSite` | `onenote.api.pages.updateContentForSite` | `write` | Edit the HTML content of a OneNote page. |
| `pages.updateContentForUser` | `onenote.api.pages.updateContentForUser` | `write` | Edit the HTML content of a OneNote page. |
| `resources.download` | `onenote.api.resources.download` | `read` | Get resource in OneNote using the documented API. |
| `resources.downloadForGroup` | `onenote.api.resources.downloadForGroup` | `read` | Get content for the navigation property resources from groups. |
| `resources.downloadForSite` | `onenote.api.resources.downloadForSite` | `read` | Get content for the navigation property resources from sites. |
| `resources.downloadForUser` | `onenote.api.resources.downloadForUser` | `read` | Get content for the navigation property resources from users. |
| `sectionGroups.createInNotebook` | `onenote.api.sectionGroups.createInNotebook` | `write` | Create sectionGroup in OneNote using the documented API. |
| `sectionGroups.createInNotebookForGroup` | `onenote.api.sectionGroups.createInNotebookForGroup` | `write` | Create new navigation property to sectionGroups for groups. |
| `sectionGroups.createInNotebookForSite` | `onenote.api.sectionGroups.createInNotebookForSite` | `write` | Create new navigation property to sectionGroups for sites. |
| `sectionGroups.createInNotebookForUser` | `onenote.api.sectionGroups.createInNotebookForUser` | `write` | Create new navigation property to sectionGroups for users. |
| `sectionGroups.get` | `onenote.api.sectionGroups.get` | `read` | Get sectionGroup in OneNote using the documented API. |
| `sectionGroups.getForGroup` | `onenote.api.sectionGroups.getForGroup` | `read` | Get sectionGroups from groups. |
| `sectionGroups.getForSite` | `onenote.api.sectionGroups.getForSite` | `read` | Get sectionGroups from sites. |
| `sectionGroups.getForUser` | `onenote.api.sectionGroups.getForUser` | `read` | Get sectionGroups from users. |
| `sectionGroups.list` | `onenote.api.sectionGroups.list` | `read` | List sectionGroups in OneNote using the documented API. |
| `sectionGroups.listForGroup` | `onenote.api.sectionGroups.listForGroup` | `read` | Get sectionGroups from groups. |
| `sectionGroups.listForSite` | `onenote.api.sectionGroups.listForSite` | `read` | Get sectionGroups from sites. |
| `sectionGroups.listForUser` | `onenote.api.sectionGroups.listForUser` | `read` | Get sectionGroups from users. |
| `sectionGroups.listInNotebook` | `onenote.api.sectionGroups.listInNotebook` | `read` | List sectionGroups in OneNote using the documented API. |
| `sectionGroups.listInNotebookForGroup` | `onenote.api.sectionGroups.listInNotebookForGroup` | `read` | Get sectionGroups from groups. |
| `sectionGroups.listInNotebookForSite` | `onenote.api.sectionGroups.listInNotebookForSite` | `read` | Get sectionGroups from sites. |
| `sectionGroups.listInNotebookForUser` | `onenote.api.sectionGroups.listInNotebookForUser` | `read` | Get sectionGroups from users. |
| `sectionGroups.listInSectionGroup` | `onenote.api.sectionGroups.listInSectionGroup` | `read` | List sectionGroups in OneNote using the documented API. |
| `sectionGroups.listInSectionGroupForGroup` | `onenote.api.sectionGroups.listInSectionGroupForGroup` | `read` | Get sectionGroups from groups. |
| `sectionGroups.listInSectionGroupForSite` | `onenote.api.sectionGroups.listInSectionGroupForSite` | `read` | Get sectionGroups from sites. |
| `sectionGroups.listInSectionGroupForUser` | `onenote.api.sectionGroups.listInSectionGroupForUser` | `read` | Get sectionGroups from users. |
| `sections.copyToNotebook` | `onenote.api.sections.copyToNotebook` | `write` | Invoke action copyToNotebook. |
| `sections.copyToNotebookForGroup` | `onenote.api.sections.copyToNotebookForGroup` | `write` | Invoke action copyToNotebook. |
| `sections.copyToNotebookForSite` | `onenote.api.sections.copyToNotebookForSite` | `write` | Invoke action copyToNotebook. |
| `sections.copyToNotebookForUser` | `onenote.api.sections.copyToNotebookForUser` | `write` | Invoke action copyToNotebook. |
| `sections.copyToSectionGroup` | `onenote.api.sections.copyToSectionGroup` | `write` | Invoke action copyToSectionGroup. |
| `sections.copyToSectionGroupForGroup` | `onenote.api.sections.copyToSectionGroupForGroup` | `write` | Invoke action copyToSectionGroup. |
| `sections.copyToSectionGroupForSite` | `onenote.api.sections.copyToSectionGroupForSite` | `write` | Invoke action copyToSectionGroup. |
| `sections.copyToSectionGroupForUser` | `onenote.api.sections.copyToSectionGroupForUser` | `write` | Invoke action copyToSectionGroup. |
| `sections.createInNotebook` | `onenote.api.sections.createInNotebook` | `write` | Create section in OneNote using the documented API. |
| `sections.createInNotebookForGroup` | `onenote.api.sections.createInNotebookForGroup` | `write` | Create new navigation property to sections for groups. |
| `sections.createInNotebookForSite` | `onenote.api.sections.createInNotebookForSite` | `write` | Create new navigation property to sections for sites. |
| `sections.createInNotebookForUser` | `onenote.api.sections.createInNotebookForUser` | `write` | Create new navigation property to sections for users. |
| `sections.createInSectionGroup` | `onenote.api.sections.createInSectionGroup` | `write` | Create section in OneNote using the documented API. |
| `sections.createInSectionGroupForGroup` | `onenote.api.sections.createInSectionGroupForGroup` | `write` | Create new navigation property to sections for groups. |
| `sections.createInSectionGroupForSite` | `onenote.api.sections.createInSectionGroupForSite` | `write` | Create new navigation property to sections for sites. |
| `sections.createInSectionGroupForUser` | `onenote.api.sections.createInSectionGroupForUser` | `write` | Create new navigation property to sections for users. |
| `sections.get` | `onenote.api.sections.get` | `read` | Get section in OneNote using the documented API. |
| `sections.getForGroup` | `onenote.api.sections.getForGroup` | `read` | Get sections from groups. |
| `sections.getForSite` | `onenote.api.sections.getForSite` | `read` | Get sections from sites. |
| `sections.getForUser` | `onenote.api.sections.getForUser` | `read` | Get sections from users. |
| `sections.list` | `onenote.api.sections.list` | `read` | List sections in OneNote using the documented API. |
| `sections.listForGroup` | `onenote.api.sections.listForGroup` | `read` | Get sections from groups. |
| `sections.listForSite` | `onenote.api.sections.listForSite` | `read` | Get sections from sites. |
| `sections.listForUser` | `onenote.api.sections.listForUser` | `read` | Get sections from users. |
| `sections.listInNotebook` | `onenote.api.sections.listInNotebook` | `read` | List sections in OneNote using the documented API. |
| `sections.listInNotebookForGroup` | `onenote.api.sections.listInNotebookForGroup` | `read` | Get sections from groups. |
| `sections.listInNotebookForSite` | `onenote.api.sections.listInNotebookForSite` | `read` | Get sections from sites. |
| `sections.listInNotebookForUser` | `onenote.api.sections.listInNotebookForUser` | `read` | Get sections from users. |
| `sections.listInSectionGroup` | `onenote.api.sections.listInSectionGroup` | `read` | List sections in OneNote using the documented API. |
| `sections.listInSectionGroupForGroup` | `onenote.api.sections.listInSectionGroupForGroup` | `read` | Get sections from groups. |
| `sections.listInSectionGroupForSite` | `onenote.api.sections.listInSectionGroupForSite` | `read` | Get sections from sites. |
| `sections.listInSectionGroupForUser` | `onenote.api.sections.listInSectionGroupForUser` | `read` | Get sections from users. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onenote

## License

Apache-2.0
