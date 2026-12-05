# @corsair-dev/linkedin

LinkedIn plugin for Corsair. Covers member profile, posts and shares,
comments, reactions, media (images and videos), organization pages and
statistics, and the Advertising API (targeting, audience counts, ad
accounts, campaigns and reporting).

## Authentication

The plugin uses **OAuth 2.0** (`oauth_2`) against LinkedIn.

1. Create an app at the
   [LinkedIn Developer Portal](https://developer.linkedin.com/) and add
   your Corsair callback URL as an authorized redirect URL.
2. Add the products your use case needs. Scopes are only grantable once
   the matching product is approved for the app, and LinkedIn rejects the
   whole sign-in if any requested scope is missing a product.
   - _Sign In with LinkedIn using OpenID Connect_: `openid`, `profile`, `email`
   - _Share on LinkedIn_: `w_member_social`
   - _Advertising API_: `r_basicprofile`, `r_organization_social`,
     `w_organization_social`, `r_organization_admin`,
     `rw_organization_admin`, `r_ads`, `rw_ads`, `r_ads_reporting`
3. Supply the client ID and secret to Corsair. By default the plugin asks
   for the four self-serve scopes (`LINKEDIN_SELF_SERVE_SCOPES`), so a new
   app signs in without any LinkedIn review. Once your app has the
   Advertising API, ask for its scopes too:

   ```ts
   import { linkedin, LINKEDIN_ADVERTISING_SCOPES } from '@corsair-dev/linkedin';

   linkedin({ scopes: LINKEDIN_ADVERTISING_SCOPES });
   ```

   Neither preset asks for `r_member_social` (closed to new apps) or
   `r_organization_relationships` (no longer offered), so with the presets
   reading a member's own posts is not available; organization posts are. An
   app LinkedIn has already approved for `r_member_social` can add it to
   `scopes` itself.

Access tokens are refreshed proactively before expiry, rotated refresh
tokens are persisted, and requests are retried once on a 401 with a
force-refreshed token. LinkedIn only issues refresh tokens to approved
partner apps; without one, the member signs in again when the 60-day access
token expires.

## Endpoints

28 operations across these domains:

| Domain          | Operations                                                                                  | Product / scope                                    |
| --------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `profile`       | `getMyInfo`, `getPerson`                                                                    | OpenID Connect; `r_basicprofile` for `getPerson`   |
| `posts`         | `create`, `createArticleShare`, `getContent`, `list`, `delete`, `deleteShare`, `deleteUgc` | `w_member_social` / `w_organization_social`; reads `r_organization_social` |
| `comments`      | `create`, `list`                                                                            | same as posts per the Posts API (the Comments reference lists the Community Management `*_feed` scopes; unconfirmed which LinkedIn enforces) |
| `reactions`     | `list`                                                                                      | `r_organization_social`                            |
| `images`        | `initializeUpload`, `registerUpload`                                                        | `w_member_social` for the member's own images; `w_organization_social` or `rw_ads` for an organization or ad account |
| `images`        | `get`, `list`                                                                               | `w_organization_social` or `rw_ads`                |
| `videos`        | `list`                                                                                      | `w_organization_social`, `r_ads` or `rw_ads`       |
| `organizations` | `getCompanyInfo`, `getNetworkSize`, `getFollowerStats`, `getPageStats`, `getShareStats`     | `rw_organization_admin` (`r_organization_admin` for `getCompanyInfo`) |
| `ads`           | `getTargetingFacets`, `getAudienceCounts`, `searchTargetingEntities`, `listAccounts`, `listCampaigns`, `getAnalytics` | Advertising API; `r_ads`; `r_ads_reporting` for `getAnalytics` |

Older operations now on current endpoints, with the same names:

- `posts.createArticleShare`, `posts.deleteShare`, `posts.deleteUgc` use the
  Posts API (`/rest/posts`) instead of `/v2/ugcPosts` and `/v2/shares`.
  `createArticleShare` now needs `article_title`, and `article_thumbnail`
  must be an image URN: LinkedIn no longer fetches article previews.
- `images.registerUpload` calls the Images API `initializeUpload` action,
  which LinkedIn says replaces the Assets API; it returns `value.image` and
  `value.uploadUrl`.
- `organizations.getNetworkSize` reads the follower total from
  `networkSizes`, since follower statistics no longer include it. The
  follower breakdown is in `organizations.getFollowerStats`.

## Webhooks

LinkedIn does not offer self-serve webhooks for these surfaces; this
plugin does not register any webhook handlers.

## Provider quirks

- Every call except `/v2/userinfo` (OpenID Connect) and `/v2/people` goes
  to the versioned `/rest` APIs with `LinkedIn-Version: 202611` and
  `X-Restli-Protocol-Version: 2.0.0`. LinkedIn supports each version for
  about a year, so bump `LINKEDIN_API_VERSION` in `client.ts` before
  November 2027.
- Query values use Rest.li 2.0 syntax: URNs are percent-encoded, while
  structure stays as written, e.g.
  `timeIntervals=(timeRange:(start:1,end:2),timeGranularityType:DAY)` or
  `ids=List(urn%3Ali%3Aimage%3Aa,urn%3Ali%3Aimage%3Ab)`. `restli.ts` builds
  these.
- Creating a post returns 201 with no body; the post URN is in the
  `x-restli-id` header.
- Ad accounts and campaigns page with `pageToken` / `metadata.nextPageToken`;
  the other list endpoints use `start` / `count`.
- Media uploads are two-step: initialize the upload to get an upload URL
  and the image URN, then PUT the bytes to that URL.
- Most organization and ads endpoints also need the member to hold the
  right page or ad account role; without it LinkedIn returns 403.
