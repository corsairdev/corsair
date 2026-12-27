# @corsair-dev/readme

ReadMe plugin for Corsair: docs, API reference, changelogs, search and reader metrics.

## Install

```bash
pnpm add @corsair-dev/readme
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.listOutboundIps` | `readme.api.account.listOutboundIps` | `read` | List the IP addresses that ReadMe calls your servers from, for a firewall. They stay valid for at least 7 days. |
| `apiDefinitions.create` | `readme.api.apiDefinitions.create` | `destructive` | Upload an API definition. ReadMe makes the reference pages from it, one for each endpoint. On stable or another public version, readers see it at once. It works in the background: apiDefinitions.get shows upload.status, which is that of the last upload to this file, whoever made it. |
| `apiDefinitions.delete` | `readme.api.apiDefinitions.delete` | `destructive` | Delete an API definition from the reference. On stable or another public version, readers see it at once. It cannot be undone. |
| `apiDefinitions.get` | `readme.api.apiDefinitions.get` | `read` | Read one API definition with its whole content. |
| `apiDefinitions.list` | `readme.api.apiDefinitions.list` | `read` | List the API definitions (OpenAPI, Swagger, Postman) behind the API reference. upload.status tells whether the last upload worked. |
| `apiDefinitions.update` | `readme.api.apiDefinitions.update` | `destructive` | Replace an API definition. The reference pages change with it. A page is deleted, with its address and what was written on it, when its endpoint is gone from the file, or when an endpoint without operationId has another path or method. On stable or another public version, readers see it at once. It works in the background: apiDefinitions.get shows upload.status, which is that of the last upload to this file, whoever made it. |
| `apiDefinitions.validate` | `readme.api.apiDefinitions.validate` | `read` | Check an API definition before you upload it. Nothing is saved. A definition with a fault is refused. |
| `apiKeys.delete` | `readme.api.apiKeys.delete` | `destructive` | Delete an API key. Everything that uses it stops at once, this connection too when it is its own key. It cannot be undone. |
| `apiKeys.get` | `readme.api.apiKeys.get` | `read` | Read the label, scopes and last use of one API key. The key itself is left out. |
| `apiKeys.list` | `readme.api.apiKeys.list` | `read` | List the API keys of the project with label, scopes and last use. The keys themselves are left out. |
| `apiKeys.rename` | `readme.api.apiKeys.rename` | `destructive` | Give an API key another label. |
| `askAi.ask` | `readme.api.askAi.ask` | `destructive` | Ask the AI of the docs a question and get an answer with its sources. It uses the AI credits of the project, and the question goes into the Ask AI log. |
| `askAi.getExport` | `readme.api.askAi.getExport` | `read` | Get the address of an export as a CSV file. null means that it is not ready yet. Everybody who has the address can open it, for 10 minutes. |
| `askAi.startExport` | `readme.api.askAi.startExport` | `write` | Start an export of the questions readers asked the AI, with the answers. askAi.getExport gives the file. |
| `branches.create` | `readme.api.branches.create` | `destructive` | Create a branch to work on, or a new version of the docs. Readers do not see a branch before somebody merges it in ReadMe, but everybody with its link can open it. A new version is hidden unless privacy.view says otherwise: public shows it to readers, and default makes it the one readers land on. |
| `branches.delete` | `readme.api.branches.delete` | `destructive` | Delete a branch with what was written on it. require_no_changes true deletes it only when nothing in it is unmerged, false deletes unmerged work too. It cannot be undone. |
| `branches.deleteVersion` | `readme.api.branches.deleteVersion` | `destructive` | Delete a whole version of the docs with all its pages, for all readers. branches.list shows the versions, and the one with privacy.view default is what everybody lands on. It cannot be undone. |
| `branches.get` | `readme.api.branches.get` | `read` | Read one version or branch. |
| `branches.list` | `readme.api.branches.list` | `read` | List the versions of the docs. With prefix, such as v2.0, list the branches of that version: then page, per_page, search and changes work too. |
| `branches.update` | `readme.api.branches.update` | `destructive` | Rename a branch, or change a version. privacy.view decides whether readers see a version, and default moves everybody to it. |
| `categories.create` | `readme.api.categories.create` | `destructive` | Create a category in the sidebar. On stable or another public version, readers see it at once. |
| `categories.delete` | `readme.api.categories.delete` | `destructive` | Delete a category. ReadMe does not say what happens to the pages in it, so move them first. It cannot be undone. |
| `categories.get` | `readme.api.categories.get` | `read` | Read one category by its title. |
| `categories.list` | `readme.api.categories.list` | `read` | List the categories of a section in the order of the sidebar. |
| `categories.listPages` | `readme.api.categories.listPages` | `read` | List the pages of a category, also the ones below other pages. To see all pages, go through categories.list first. |
| `categories.update` | `readme.api.categories.update` | `destructive` | Rename a category or move it in the sidebar. On stable or another public version, readers see it at once. |
| `changelogs.create` | `readme.api.changelogs.create` | `destructive` | Write a changelog entry. It has no branches: with privacy.view public, readers see it at once and people who follow the RSS feed get it. Without it only people with the link do. |
| `changelogs.delete` | `readme.api.changelogs.delete` | `destructive` | Delete a changelog entry. It is gone in all versions. It cannot be undone. |
| `changelogs.get` | `readme.api.changelogs.get` | `read` | Read one changelog entry. |
| `changelogs.list` | `readme.api.changelogs.list` | `read` | List the changelog entries. |
| `changelogs.update` | `readme.api.changelogs.update` | `destructive` | Change a changelog entry. It has no branches, so readers see a change to a public entry at once. |
| `customBlocks.create` | `readme.api.customBlocks.create` | `write` | Create a custom block. No page uses it before you put its tag into one. content is not in every plan. |
| `customBlocks.delete` | `readme.api.customBlocks.delete` | `destructive` | Delete a custom block. Pages that use it lose that part. It cannot be undone. |
| `customBlocks.get` | `readme.api.customBlocks.get` | `read` | Read one custom block with its source. |
| `customBlocks.getScan` | `readme.api.customBlocks.getScan` | `read` | Read the state and the pages found by customBlocks.startScan. |
| `customBlocks.list` | `readme.api.customBlocks.list` | `read` | List the custom blocks: content and components that many pages share. |
| `customBlocks.listPages` | `readme.api.customBlocks.listPages` | `read` | List the pages that use a custom block. |
| `customBlocks.startScan` | `readme.api.customBlocks.startScan` | `write` | Start looking for all pages that use a custom block. customBlocks.getScan shows the result. |
| `customBlocks.update` | `readme.api.customBlocks.update` | `destructive` | Change a custom block on every page that uses it. customBlocks.listPages shows them. On stable or another public version, readers see it at once. |
| `customPages.create` | `readme.api.customPages.create` | `destructive` | Create a custom page. It is public unless privacy.view is anyone_with_link. HTML in it runs in the browser of every reader. On stable or another public version, readers see it at once. |
| `customPages.delete` | `readme.api.customPages.delete` | `destructive` | Delete a custom page. On stable or another public version, readers see it at once. It cannot be undone. |
| `customPages.get` | `readme.api.customPages.get` | `read` | Read one custom page. |
| `customPages.list` | `readme.api.customPages.list` | `read` | List the custom pages: pages outside the sidebar, in Markdown or HTML. |
| `customPages.update` | `readme.api.customPages.update` | `destructive` | Change a custom page. Fields you leave out stay. HTML in it runs in the browser of every reader. On stable or another public version, readers see it at once. |
| `discussions.get` | `readme.api.discussions.get` | `read` | Read one question from the forum of the docs. |
| `fonts.upload` | `readme.api.fonts.upload` | `destructive` | Upload a font for headings, text or code. The docs of all versions use it from then on, for all readers. |
| `glossary.get` | `readme.api.glossary.get` | `read` | Read the glossary. include_group true adds the terms of the Enterprise group. |
| `glossary.replace` | `readme.api.glossary.replace` | `destructive` | Replace the whole glossary, in all versions. Terms you leave out are deleted, and an empty list deletes all of them. Read glossary.get first and send all terms you want to keep. |
| `glossary.update` | `readme.api.glossary.update` | `destructive` | Add terms to the glossary or change them. Terms you leave out stay. Readers see it at once in all versions. |
| `images.get` | `readme.api.images.get` | `read` | Read the address and size of one image. |
| `images.list` | `readme.api.images.list` | `read` | List the images that were uploaded. |
| `images.upload` | `readme.api.images.upload` | `write` | Upload an image. It gets a public address, and nobody sees it in the docs before a page uses it. |
| `metrics.getPageQuality` | `readme.api.metrics.getPageQuality` | `read` | Count the helpful votes and all votes for pages over time. Only on the Enterprise plan. |
| `metrics.getPageReaders` | `readme.api.metrics.getPageReaders` | `read` | See who read one page and how often. Only on the Enterprise plan. |
| `metrics.getPageViewChange` | `readme.api.metrics.getPageViewChange` | `read` | Compare page views with the period before, in percent. Only on the Enterprise plan. |
| `metrics.getPageVotes` | `readme.api.metrics.getPageVotes` | `read` | Read the votes and comments on one page. Only on the Enterprise plan. |
| `metrics.getSearchTerm` | `readme.api.metrics.getSearchTerm` | `read` | See who searched for some words and how often. Only on the Enterprise plan. |
| `metrics.getTotalPageViews` | `readme.api.metrics.getTotalPageViews` | `read` | Count the page views of the docs. Only on the Enterprise plan. |
| `metrics.getUniquePageViews` | `readme.api.metrics.getUniquePageViews` | `read` | Count the unique page views of the docs. Only on the Enterprise plan. |
| `metrics.listBestPages` | `readme.api.metrics.listBestPages` | `read` | List the pages with the most helpful votes. Only on the Enterprise plan. |
| `metrics.listPageComments` | `readme.api.metrics.listPageComments` | `read` | List what readers wrote when they voted on a page. Only on the Enterprise plan. |
| `metrics.listPageViewsOverTime` | `readme.api.metrics.listPageViewsOverTime` | `read` | Count page views for each hour, day, week or month. Only on the Enterprise plan. |
| `metrics.listSearches` | `readme.api.metrics.listSearches` | `read` | List what readers searched for and which result they opened. link null means that they opened none. Only on the Enterprise plan. |
| `metrics.listTopPages` | `readme.api.metrics.listTopPages` | `read` | List the pages with the most views. Only on the Enterprise plan. |
| `metrics.listTopReaders` | `readme.api.metrics.listTopReaders` | `read` | List the signed-in readers with the most page views, by email address. Only on the Enterprise plan. |
| `metrics.listTopSearches` | `readme.api.metrics.listTopSearches` | `read` | List the words readers search for most. Only on the Enterprise plan. |
| `metrics.listWorstPages` | `readme.api.metrics.listWorstPages` | `read` | List the pages with the most votes for not helpful. Only on the Enterprise plan. |
| `pages.create` | `readme.api.pages.create` | `destructive` | Create a page. It is public unless privacy.view is anyone_with_link. On stable or another public version, readers see it at once. On another branch it waits for a merge in ReadMe. |
| `pages.delete` | `readme.api.pages.delete` | `destructive` | Delete a page from a branch. On stable or another public version, readers see it at once. It cannot be undone. |
| `pages.get` | `readme.api.pages.get` | `read` | Read a page with its Markdown text and settings. On a reference page the part of the API definition for its endpoint is in api.schema. |
| `pages.listCustomBlocks` | `readme.api.pages.listCustomBlocks` | `read` | List the custom blocks a page uses. Go on with page while paging.next is set. |
| `pages.update` | `readme.api.pages.update` | `destructive` | Change a page. Fields you leave out stay. A new slug changes its address. A new privacy.view can publish or hide all pages below it as well: should_cascade_visibility decides, and with true pages_below has to be their number. A wrong number changes nothing and tells you the right one. On stable or another public version, readers see it at once. |
| `project.get` | `readme.api.project.get` | `read` | Read the settings of the project: name, address, look, privacy, AI, redirects. Keys and secrets of connected services are left out. |
| `project.update` | `readme.api.project.update` | `destructive` | Change settings of the whole project, for all versions and readers at once. Settings you leave out stay. default_version is the version readers land on when they name none, and health_check with status down tells readers that the API is down. Send redirects as a whole list, from project.get. privacy.view admin closes the docs to everybody outside the project, public opens them. |
| `recipes.create` | `readme.api.recipes.create` | `destructive` | Create a recipe. It is public unless privacy.view is anyone_with_link. On stable or another public version, readers see it at once. |
| `recipes.delete` | `readme.api.recipes.delete` | `destructive` | Delete a recipe. On stable or another public version, readers see it at once. It cannot be undone. |
| `recipes.get` | `readme.api.recipes.get` | `read` | Read one recipe. |
| `recipes.list` | `readme.api.recipes.list` | `read` | List the recipes: walkthroughs that explain code step by step. |
| `recipes.update` | `readme.api.recipes.update` | `destructive` | Change a recipe. Send steps and code whole. On stable or another public version, readers see it at once. |
| `search.listSections` | `readme.api.search.listSections` | `read` | List the sections of your own that the docs have, beside guides and reference. |
| `search.query` | `readme.api.search.query` | `read` | Search the docs for words. Find a page here before you read or change it. |
| `search.suggestPages` | `readme.api.search.suggestPages` | `read` | Find pages for an address that does not exist, such as a broken link. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/readme

## License

Apache-2.0
