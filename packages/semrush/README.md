# @corsair-dev/semrush

Semrush plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/semrush
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `backlinks.anchors` | `semrush.api.backlinks.anchors` | `read` | List anchor texts used in inbound links to a target URL with domain and backlink counts |
| `backlinks.comparison` | `semrush.api.backlinks.comparison` | `read` | Compare high-level backlink metrics side-by-side for up to 10 target URLs or domains |
| `backlinks.competitors` | `semrush.api.backlinks.competitors` | `read` | List competing domains sharing referring domains with the target domain |
| `backlinks.links` | `semrush.api.backlinks.links` | `read` | List individual inbound backlinks pointing to a target URL with anchor text and link attributes |
| `backlinks.matrix` | `semrush.api.backlinks.matrix` | `read` | Compare overlapping referring domains across up to 6 target URLs in a link matrix |
| `backlinks.overview` | `semrush.api.backlinks.overview` | `read` | Get a high-level backlink profile summary (authority score, referring domains, follow/nofollow counts) for a target |
| `backlinks.pages` | `semrush.api.backlinks.pages` | `read` | List indexed pages for the target URL with backlinks, referring domains, and HTTP status metadata |
| `backlinks.refDomains` | `semrush.api.backlinks.refDomains` | `read` | List referring domains linking to a target URL with authority score and backlink counts |
| `backlinks.refIps` | `semrush.api.backlinks.refIps` | `read` | List referring IP addresses and Class C subnets linking to a target URL |
| `backlinks.scoreProfile` | `semrush.api.backlinks.scoreProfile` | `read` | Get the Authority Score distribution across referring domains for a target URL |
| `backlinks.summary` | `semrush.api.backlinks.summary` | `read` | Get historical monthly backlink metrics across a date range for a domain, subdomain, or page |
| `domainAnalytics.domainRankingsMonthly` | `semrush.api.domainAnalytics.domainRankingsMonthly` | `read` | Get monthly domain rankings for the selected country and device type with organic and paid traffic estimates |
| `domainAnalytics.domainRankingsMonthlyTotal` | `semrush.api.domainAnalytics.domainRankingsMonthlyTotal` | `read` | Get the total count of ranked domains matching Domain Rankings filter criteria |
| `domainAnalytics.domainSummariesMonthly` | `semrush.api.domainAnalytics.domainSummariesMonthly` | `read` | Get monthly domain summary rank and organic/paid traffic metrics for a target |
| `domainAnalytics.domainSummariesTrendMonthly` | `semrush.api.domainAnalytics.domainSummariesTrendMonthly` | `read` | Get historical monthly rank, organic traffic, and keyword count trends for a target |
| `domainAnalytics.supportedCountries` | `semrush.api.domainAnalytics.supportedCountries` | `read` | List supported Semrush Domain Analytics country and device databases |
| `keywordGap.monthly` | `semrush.api.keywordGap.monthly` | `read` | Analyze keyword overlap, unique, missing, strong, or weak opportunities between two targets |
| `keywordGap.monthlyCounts` | `semrush.api.keywordGap.monthlyCounts` | `read` | Get monthly keyword gap counts across intersection categories for two targets |
| `keywordGap.overlapsMonthly` | `semrush.api.keywordGap.overlapsMonthly` | `read` | Get monthly keyword overlap breakdown counts between target and competitor |
| `keywords.broadMatch` | `semrush.api.keywords.broadMatch` | `read` | List broad match keyword ideas and SEO/PPC metrics for a seed keyword |
| `keywords.metrics` | `semrush.api.keywords.metrics` | `read` | Get monthly search volume, CPC, keyword difficulty, intent, trends, and SERP features for a keyword |
| `keywords.related` | `semrush.api.keywords.related` | `read` | List semantically related keyword ideas, relevance scores, and SEO/PPC metrics |
| `organicSearch.competitorsMonthly` | `semrush.api.organicSearch.competitorsMonthly` | `read` | List monthly organic search competitors with common keywords and competition density |
| `organicSearch.competitorsMonthlyTotal` | `semrush.api.organicSearch.competitorsMonthlyTotal` | `read` | Get the total count of organic search competitors for a domain |
| `organicSearch.keywordsChangesMonthly` | `semrush.api.organicSearch.keywordsChangesMonthly` | `read` | Compare monthly organic keyword position changes (new, lost, improved, declined) between two months |
| `organicSearch.keywordsChangesMonthlyTotal` | `semrush.api.organicSearch.keywordsChangesMonthlyTotal` | `read` | Get the total count of organic keyword position changes between two months |
| `organicSearch.keywordsMonthly` | `semrush.api.organicSearch.keywordsMonthly` | `read` | List monthly organic keyword rankings, positions, traffic, and SERP features for a target |
| `organicSearch.keywordsMonthlyTotal` | `semrush.api.organicSearch.keywordsMonthlyTotal` | `read` | Get the total count of organic keyword positions for a target in a country and month |
| `organicSearch.pagesChangesMonthly` | `semrush.api.organicSearch.pagesChangesMonthly` | `read` | Compare monthly organic traffic and keyword changes per URL between two months |
| `organicSearch.pagesChangesMonthlyTotal` | `semrush.api.organicSearch.pagesChangesMonthlyTotal` | `read` | Get the total count of changed organic pages between two months |
| `organicSearch.pagesMonthly` | `semrush.api.organicSearch.pagesMonthly` | `read` | List monthly organic top-performing pages for a target with traffic share and intent breakdown |
| `organicSearch.pagesMonthlyTotal` | `semrush.api.organicSearch.pagesMonthlyTotal` | `read` | Get the total count of organically ranked pages for a target |
| `organicSearch.rankingsTrendMonthly` | `semrush.api.organicSearch.rankingsTrendMonthly` | `read` | Get historical monthly organic position and traffic trends across a date range |
| `organicSearch.serpResultsMonthly` | `semrush.api.organicSearch.serpResultsMonthly` | `read` | Get monthly top organic SERP results and traffic estimates for a keyword |
| `organicSearch.subdomainsMonthly` | `semrush.api.organicSearch.subdomainsMonthly` | `read` | List monthly organic keyword and traffic breakdown across subdomains of a root domain |
| `organicSearch.subdomainsMonthlyTotal` | `semrush.api.organicSearch.subdomainsMonthlyTotal` | `read` | Get the total count of subdomains with organic rankings for a domain |
| `paidSearch.advertisementsMonthly` | `semrush.api.paidSearch.advertisementsMonthly` | `read` | List monthly Google Ads text advertisements and landing pages for a target |
| `paidSearch.advertisementsMonthlyTotal` | `semrush.api.paidSearch.advertisementsMonthlyTotal` | `read` | Get the total count of monthly paid search advertisements for a target |
| `paidSearch.competitorsMonthly` | `semrush.api.paidSearch.competitorsMonthly` | `read` | List monthly paid search competitors bidding on overlapping keywords |
| `paidSearch.competitorsMonthlyTotal` | `semrush.api.paidSearch.competitorsMonthlyTotal` | `read` | Get the total count of monthly paid search competitors |
| `paidSearch.coverage12Month` | `semrush.api.paidSearch.coverage12Month` | `read` | Get 12-month paid search keyword coverage history and best monthly ad positions |
| `paidSearch.coverage12MonthTotal` | `semrush.api.paidSearch.coverage12MonthTotal` | `read` | Get the total count of keywords in 12-month paid search coverage |
| `paidSearch.keywordAdvertisementsMonthly` | `semrush.api.paidSearch.keywordAdvertisementsMonthly` | `read` | List monthly Google Ads copy creatives triggered by a specific keyword |
| `paidSearch.keywordAdvertisementsMonthlyTotal` | `semrush.api.paidSearch.keywordAdvertisementsMonthlyTotal` | `read` | Get the total count of monthly paid advertisements for a keyword |
| `paidSearch.keywordAdvertisersMonthly` | `semrush.api.paidSearch.keywordAdvertisersMonthly` | `read` | List monthly advertisers bidding on a specific keyword with estimated ad traffic |
| `paidSearch.keywordAdvertisersMonthlyTotal` | `semrush.api.paidSearch.keywordAdvertisersMonthlyTotal` | `read` | Get the total count of monthly advertisers bidding on a keyword |
| `paidSearch.keywordsChangesMonthly` | `semrush.api.paidSearch.keywordsChangesMonthly` | `read` | List monthly paid search keyword position changes for a target |
| `paidSearch.keywordsChangesMonthlyTotal` | `semrush.api.paidSearch.keywordsChangesMonthlyTotal` | `read` | Get the total count of monthly paid search keyword position changes for a target |
| `paidSearch.keywordsMonthly` | `semrush.api.paidSearch.keywordsMonthly` | `read` | List monthly paid search keywords, ad positions, CPC, and traffic for a target |
| `paidSearch.keywordsMonthlyTotal` | `semrush.api.paidSearch.keywordsMonthlyTotal` | `read` | Get the total count of monthly paid search keyword positions for a target |
| `paidSearch.pagesMonthly` | `semrush.api.paidSearch.pagesMonthly` | `read` | List monthly paid search landing pages with ad positions and traffic metrics |
| `paidSearch.pagesMonthlyTotal` | `semrush.api.paidSearch.pagesMonthlyTotal` | `read` | Get the total count of monthly paid search landing pages for a target |
| `paidSearch.rankingsTrendMonthly` | `semrush.api.paidSearch.rankingsTrendMonthly` | `read` | Get historical monthly paid search position distribution and traffic trends |
| `paidSearch.subdomainsMonthly` | `semrush.api.paidSearch.subdomainsMonthly` | `read` | List monthly paid search ad positions and traffic across subdomains of a domain |
| `paidSearch.subdomainsMonthlyTotal` | `semrush.api.paidSearch.subdomainsMonthlyTotal` | `read` | Get the total count of subdomains running paid search ads for a domain |
| `projects.create` | `semrush.api.projects.create` | `write` | Create a new Semrush project for a domain |
| `projects.delete` | `semrush.api.projects.delete` | `destructive` | Permanently delete a Semrush project and all associated tools, settings, and history |
| `projects.get` | `semrush.api.projects.get` | `read` | Get details for a single Semrush project by project ID |
| `projects.list` | `semrush.api.projects.list` | `read` | List accessible Semrush projects with optional scope, limit, and offset pagination |
| `projects.update` | `semrush.api.projects.update` | `write` | Rename an existing Semrush project by project ID |
| `shoppingAds.competitorsMonthly` | `semrush.api.shoppingAds.competitorsMonthly` | `read` | List monthly Google Shopping competitors sharing PLA keyword auctions with a domain |
| `shoppingAds.competitorsMonthlyTotal` | `semrush.api.shoppingAds.competitorsMonthlyTotal` | `read` | Get the total count of monthly Shopping Ads competitors |
| `shoppingAds.keywordMonthly` | `semrush.api.shoppingAds.keywordMonthly` | `read` | List monthly Google Shopping product ads triggered by a specific keyword |
| `shoppingAds.keywordMonthlyTotal` | `semrush.api.shoppingAds.keywordMonthlyTotal` | `read` | Get the total count of monthly Shopping product ads for a keyword |
| `shoppingAds.keywordsMonthly` | `semrush.api.shoppingAds.keywordsMonthly` | `read` | List monthly Shopping Ads keyword positions, product prices, and merchants for a target |
| `shoppingAds.keywordsMonthlyTotal` | `semrush.api.shoppingAds.keywordsMonthlyTotal` | `read` | Get the total count of monthly Shopping Ads keyword positions for a target |
| `shoppingAds.monthly` | `semrush.api.shoppingAds.monthly` | `read` | List monthly Google Shopping (PLA) advertisements, prices, and merchant titles for a target |
| `shoppingAds.monthlyTotal` | `semrush.api.shoppingAds.monthlyTotal` | `read` | Get the total count of monthly Shopping advertisements for a target |
| `shoppingAds.overviewTrendMonthly` | `semrush.api.shoppingAds.overviewTrendMonthly` | `read` | Get historical monthly Shopping Ads positions and ad count trends for a target |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semrush

## License

Apache-2.0
