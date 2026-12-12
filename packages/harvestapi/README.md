# @corsair-dev/harvestapi

Look up LinkedIn company, profile, job, event and post data with HarvestAPI.

## Install

```bash
pnpm add @corsair-dev/harvestapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.getCurrentUser` | `harvestapi.api.accounts.getCurrentUser` | `read` | Get details about the API user associated with the provided API key. |
| `accounts.getInsights` | `harvestapi.api.accounts.getInsights` | `destructive` | Get in-depth insights about a LinkedIn company: company profile and revenue, AI-generated summaries (business model, strategic priorities, challenges, competitors), key people, headcount and hiring charts, job openings, suggested people to reach out to, and the latest alerts. Marked destructive for approval in clients that enforce operation permissions. |
| `accounts.getSearchCapacity` | `harvestapi.api.accounts.getSearchCapacity` | `read` | How much of the general system capacity for lead search, account search and account insights is already used in the current hour and in the current day (UTC), in percent. |
| `accounts.listPrivatePools` | `harvestapi.api.accounts.listPrivatePools` | `read` | Get details about the private pools of resources associated with the API user. |
| `accounts.search` | `harvestapi.api.accounts.search` | `destructive` | Search LinkedIn companies by advanced filters (headcount and its growth, revenue, department headcount, hiring, recent activities, Fortune lists) with inclusion and exclusion criteria. Marked destructive for approval in clients that enforce operation permissions. |
| `ads.get` | `harvestapi.api.ads.get` | `read` | Retrieve detailed information about a specific LinkedIn Ad using its unique ID. |
| `ads.search` | `harvestapi.api.ads.search` | `destructive` | Retrieve a list of LinkedIn Ads matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions. |
| `comments.listReactions` | `harvestapi.api.comments.listReactions` | `destructive` | Get reactions of LinkedIn post comment by comment URL. Marked destructive for approval in clients that enforce operation permissions. |
| `comments.listReplies` | `harvestapi.api.comments.listReplies` | `destructive` | Get replies of LinkedIn post comment by comment URL. Marked destructive for approval in clients that enforce operation permissions. |
| `companies.get` | `harvestapi.api.companies.get` | `read` | Get the LinkedIn company. |
| `companies.getPeopleStats` | `harvestapi.api.companies.getPeopleStats` | `read` | Get the People statistics of a LinkedIn company page: where the employees are located, where they studied, etc. |
| `companies.listPosts` | `harvestapi.api.companies.listPosts` | `destructive` | Get LinkedIn company posts by company URL, ID, or universal name. Marked destructive for approval in clients that enforce operation permissions. |
| `companies.search` | `harvestapi.api.companies.search` | `destructive` | Retrieve a list of LinkedIn companies matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions. |
| `events.get` | `harvestapi.api.events.get` | `read` | Get a LinkedIn event by its URL or ID: its description, exact start and end, place, organizer, speakers and the post that announces it. |
| `events.search` | `harvestapi.api.events.search` | `destructive` | Search LinkedIn events by keywords. Each page holds 50 events, sometimes a few more. LinkedIn lets a search be paged only so far: `pagination.totalElements` may count more events than the pages reach, and a page past the last event comes back empty. Marked destructive for approval in clients that enforce operation permissions. |
| `groups.get` | `harvestapi.api.groups.get` | `read` | Get the LinkedIn group. |
| `groups.search` | `harvestapi.api.groups.search` | `destructive` | Retrieve a list of LinkedIn Groups matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions. |
| `jobs.get` | `harvestapi.api.jobs.get` | `read` | Get the LinkedIn job details by job ID or URL. |
| `jobs.search` | `harvestapi.api.jobs.search` | `destructive` | Search jobs by title, company, location and filters. Use jobs.searchSemantic for consistent filtering across semantic search results. Marked destructive for approval in clients that enforce operation permissions. |
| `jobs.searchSemantic` | `harvestapi.api.jobs.searchSemantic` | `destructive` | Search jobs by meaning and apply workplace, employment, experience and date filters to every result. Reuse the sessionId when paging and check pagination.hasNextPage for more results. Marked destructive for approval in clients that enforce operation permissions. |
| `leads.search` | `harvestapi.api.leads.search` | `destructive` | Search LinkedIn profile leads by filters with advanced inclusion and exclusion criteria. Marked destructive for approval in clients that enforce operation permissions. |
| `locations.search` | `harvestapi.api.locations.search` | `read` | Search LinkedIn Geo ID by location text. |
| `posts.get` | `harvestapi.api.posts.get` | `read` | Get LinkedIn post details by post URL. |
| `posts.listComments` | `harvestapi.api.posts.listComments` | `destructive` | Get comments of LinkedIn post by post URL. Marked destructive for approval in clients that enforce operation permissions. |
| `posts.listReactions` | `harvestapi.api.posts.listReactions` | `destructive` | Get reactions of LinkedIn post by post URL. Marked destructive for approval in clients that enforce operation permissions. |
| `posts.search` | `harvestapi.api.posts.search` | `destructive` | Search LinkedIn posts by keywords, author, date range, and more. Marked destructive for approval in clients that enforce operation permissions. |
| `profiles.get` | `harvestapi.api.profiles.get` | `read` | Get the LinkedIn profile of the user. |
| `profiles.getByEmail` | `harvestapi.api.profiles.getByEmail` | `read` | Find the LinkedIn profile of the person behind a work email address (reverse email lookup) and get their main profile. |
| `profiles.listComments` | `harvestapi.api.profiles.listComments` | `destructive` | List comments made by the supplied LinkedIn profile. Marked destructive for approval in clients that enforce operation permissions. |
| `profiles.listPosts` | `harvestapi.api.profiles.listPosts` | `destructive` | Get LinkedIn profile posts by profile URL, ID, or public identifier. Marked destructive for approval in clients that enforce operation permissions. |
| `profiles.listReactions` | `harvestapi.api.profiles.listReactions` | `destructive` | Get reactions of LinkedIn profile by profile URL. Marked destructive for approval in clients that enforce operation permissions. |
| `profiles.search` | `harvestapi.api.profiles.search` | `destructive` | Search LinkedIn profiles by name, company, location, and more. Marked destructive for approval in clients that enforce operation permissions. |
| `services.search` | `harvestapi.api.services.search` | `destructive` | Search LinkedIn profile services by name keywords and location. Marked destructive for approval in clients that enforce operation permissions. |
| `suggestions.search` | `harvestapi.api.suggestions.search` | `read` | Get the suggestions LinkedIn's search bar gives for a text: companies, schools, members and suggested searches, usually up to 8, in LinkedIn's order, with names in lower case. With `type`, the suggestions of companies, schools or profiles only: 100 a page, up to 20 pages, with names as written. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/harvestapi

## License

Apache-2.0
