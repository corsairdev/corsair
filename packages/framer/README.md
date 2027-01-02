# @corsair-dev/framer

Read and edit Framer sites: pages, text, SEO settings, CMS collections and items in Markdown, redirects, code files, comments, members, domains and analytics, and publish them.

## Install

```bash
pnpm add @corsair-dev/framer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.getAbTest` | `framer.api.analytics.getAbTest` | `read` | How the versions of a page do in an A/B test, and which one is ahead. |
| `analytics.getFunnel` | `framer.api.analytics.getFunnel` | `read` | How many visitors get from step to step of a funnel. |
| `analytics.listFunnels` | `framer.api.analytics.listFunnels` | `read` | The conversion funnels and A/B tests of a site. |
| `analytics.overview` | `framer.api.analytics.overview` | `read` | How a site does: visitors and page views in total and by day, and the top pages, sources, countries and devices. |
| `analytics.query` | `framer.api.analytics.query` | `read` | Ask the analytics of a site something of your own, as a SELECT over its events. |
| `assets.upload` | `framer.api.assets.upload` | `write` | Upload a picture, video or other file to a project, and get its address for a CMS field or a page. |
| `branches.create` | `framer.api.branches.create` | `write` | Create a branch, to work without touching main. Needs a plan with branches. |
| `branches.delete` | `framer.api.branches.delete` | `destructive` | Delete a branch with the changes on it. |
| `branches.getChanges` | `framer.api.branches.getChanges` | `read` | What a branch changes, compared with the one it goes back into. |
| `branches.list` | `framer.api.branches.list` | `read` | The branches of a project. |
| `branches.merge` | `framer.api.branches.merge` | `destructive` | Merge a branch into the one it came from. It is public after the next publish. |
| `code.create` | `framer.api.code.create` | `write` | Create a code file, such as a React component. diagnostics has the errors Framer finds in it. |
| `code.delete` | `framer.api.code.delete` | `destructive` | Delete a code file. Places that use its component lose it. |
| `code.list` | `framer.api.code.list` | `read` | The code files of a project: its own React components and overrides. |
| `code.read` | `framer.api.code.read` | `read` | One code file. |
| `code.search` | `framer.api.code.search` | `read` | Find a pattern in the code files. |
| `code.update` | `framer.api.code.update` | `write` | Change a code file: give the whole file, or one piece of it to replace. |
| `collections.addFields` | `framer.api.collections.addFields` | `write` | Add fields to a CMS collection. |
| `collections.create` | `framer.api.collections.create` | `write` | Create a CMS collection with its fields. It gets a slug field by itself. |
| `collections.delete` | `framer.api.collections.delete` | `destructive` | Delete a CMS collection with all of its items. |
| `collections.get` | `framer.api.collections.get` | `read` | One CMS collection: its fields with their options, and the pages that show its items. |
| `collections.list` | `framer.api.collections.list` | `read` | The CMS collections of a site, with their fields. |
| `comments.list` | `framer.api.comments.list` | `read` | Comments people left in the project, with their replies and the layers they are about. |
| `comments.resolve` | `framer.api.comments.resolve` | `write` | Mark a comment thread as done. |
| `customCode.create` | `framer.api.customCode.create` | `write` | Add HTML to all pages or to some, such as an analytics script or structured data. It runs after the next publish. |
| `customCode.delete` | `framer.api.customCode.delete` | `destructive` | Delete pieces of custom code. |
| `customCode.list` | `framer.api.customCode.list` | `read` | Custom code of a site: the HTML it adds to its pages, such as scripts and structured data. |
| `customCode.update` | `framer.api.customCode.update` | `write` | Change a piece of custom code, or turn it off. |
| `docs.read` | `framer.api.docs.read` | `read` | Framer's own manual for programs.read and programs.run. Start with README.md, then read the parts it names for the task. |
| `domains.add` | `framer.api.domains.add` | `destructive` | Connect a domain of the user, or claim a free Framer one. The reply has the DNS records to set. |
| `domains.list` | `framer.api.domains.list` | `read` | The domains of a site, whether they work, and the DNS records that are missing. |
| `domains.remove` | `framer.api.domains.remove` | `destructive` | Take a domain off the site, which is then offline there. |
| `items.create` | `framer.api.items.create` | `write` | Add up to 50 items to a CMS collection, such as blog posts. Formatted text takes Markdown. They are public after the next publish, drafts are not. |
| `items.delete` | `framer.api.items.delete` | `destructive` | Delete CMS items. |
| `items.get` | `framer.api.items.get` | `read` | One CMS item with all of its values. Formatted text is Markdown. |
| `items.list` | `framer.api.items.list` | `read` | Items of a CMS collection, in their order, with their values by field name. |
| `items.update` | `framer.api.items.update` | `write` | Change CMS items. Fields that are left out stay, and formatted text is replaced as a whole. It is public after the next publish. |
| `members.add` | `framer.api.members.add` | `destructive` | Give someone access to the project, or invite them by mail. Framer can ask the user to confirm it on a page of its own. |
| `members.list` | `framer.api.members.list` | `read` | Who can open the project, who is invited and who asked for access. |
| `members.remove` | `framer.api.members.remove` | `destructive` | Take away access from someone, cancel an invite or decline a request. |
| `members.update` | `framer.api.members.update` | `destructive` | Change what a member or an invite may do. |
| `pages.create` | `framer.api.pages.create` | `write` | Add an empty page to a site. programs.run puts layers on it. |
| `pages.delete` | `framer.api.pages.delete` | `destructive` | Delete a page with everything on it. |
| `pages.get` | `framer.api.pages.get` | `read` | One page: its settings and the text on it, layer by layer. |
| `pages.list` | `framer.api.pages.list` | `read` | The pages of a site, with their path, title, description and whether search engines may list them. |
| `pages.screenshot` | `framer.api.pages.screenshot` | `read` | A picture of a page or a layer as it is in the project now, published or not. The reply has its address. |
| `pages.update` | `framer.api.pages.update` | `write` | Change a page's name, path, title, description or sharing picture, keep it out of search engines, or make it a draft. It is public after the next publish. |
| `programs.read` | `framer.api.programs.read` | `read` | Run a program that reads a project in ways the other operations do not, such as the layout of a page. Framer refuses any change in it. Read docs.read first. |
| `programs.run` | `framer.api.programs.run` | `destructive` | Run a program that changes a project in ways the other operations do not, such as designing a section, styles, components, translations and forms. It can also publish and delete. Read docs.read first. |
| `projects.create` | `framer.api.projects.create` | `write` | Create a project: empty, as a copy of one of the user, or from a remix link. Nothing of it is public until it is published. |
| `projects.get` | `framer.api.projects.get` | `read` | One project: its title, its site's search settings, domains, CMS collections, languages, the branch, and what the user may do in it. |
| `projects.list` | `framer.api.projects.list` | `read` | Framer projects the user can open, most recently opened first. |
| `projects.rename` | `framer.api.projects.rename` | `write` | Change the title of a project in the dashboard. The title in search results is site.update. |
| `publishing.deploy` | `framer.api.publishing.deploy` | `destructive` | Put a version that is on staging on the live site. |
| `publishing.getVersion` | `framer.api.publishing.getVersion` | `read` | Where one published version stands: pending, optimizing, ready or failed. |
| `publishing.publish` | `framer.api.publishing.publish` | `destructive` | Publish a project, so that everyone sees its changes. It goes to the live site, to staging when that is on, or to a preview for a branch. publishing.status says where. |
| `publishing.setStaging` | `framer.api.publishing.setStaging` | `destructive` | Turn the staging address on or off, which changes where publishing goes. |
| `publishing.status` | `framer.api.publishing.status` | `read` | Whether a project can be published, where it would go, what has changed since, and the latest versions. |
| `publishing.unpublish` | `framer.api.publishing.unpublish` | `destructive` | Take a site offline. Framer asks the user to confirm it on a page of its own. |
| `redirects.create` | `framer.api.redirects.create` | `write` | Send visitors from old paths to new ones, permanently. Needs a plan with redirects. |
| `redirects.delete` | `framer.api.redirects.delete` | `destructive` | Delete redirects. Their old paths stop working. |
| `redirects.list` | `framer.api.redirects.list` | `read` | The redirects of a site. |
| `redirects.update` | `framer.api.redirects.update` | `write` | Change a redirect. |
| `site.update` | `framer.api.site.update` | `write` | Change the whole site's title, description, sharing picture, icon or Google Analytics id. It is public after the next publish. |
| `text.replace` | `framer.api.text.replace` | `write` | Replace a piece of text on a page, in a layer or everywhere on the site. Styles and links stay. It is public after the next publish. |
| `text.search` | `framer.api.text.search` | `read` | Find text on the pages and components of a site. CMS items have items.list. |
| `workspaces.list` | `framer.api.workspaces.list` | `read` | The user's workspaces, with their plan and whether they can create projects there. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/framer

## License

Apache-2.0
