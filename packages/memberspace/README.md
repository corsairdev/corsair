# @corsair-dev/memberspace

Look up members, plans, memberships, coupons and activity of a MemberSpace site.

## Install

```bash
pnpm add @corsair-dev/memberspace
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `contentViews.list` | `memberspace.api.contentViews.list` | `read` | List which member opened which item of the content library, and when. Pass nextCursor as cursor for more, until it is missing. |
| `coupons.list` | `memberspace.api.coupons.list` | `read` | List coupons with their discount, limits and how often they were used. One code can belong to two coupons, for one-time and for repeating payments. Pass nextCursor as cursor for more, until it is missing. |
| `coupons.listRedemptions` | `memberspace.api.coupons.listRedemptions` | `read` | List who used a coupon and on which plan, newest first. Pass nextCursor as cursor for more, until it is missing. |
| `customSignupFields.list` | `memberspace.api.customSignupFields.list` | `read` | List the custom fields of the signup form with their options. Their IDs filter members.list. |
| `memberEvents.list` | `memberspace.api.memberEvents.list` | `read` | List what members did: logins, plan changes, charges, emails and more, with a rough location. Pass nextCursor as cursor for more, until it is missing. |
| `memberMetadata.get` | `memberspace.api.memberMetadata.get` | `read` | Read the metadata that is stored on a member. The member's browser can read and change it too, so keep private notes out. The result is an empty object when there is none. |
| `memberMetadata.update` | `memberspace.api.memberMetadata.update` | `write` | Change the metadata of a member. The member's browser can read and change it too, so keep private notes out. Keys you leave out stay, null removes a key, and a list replaces the old list. The whole object can be 25,000 bytes. It returns everything that is stored after the change. |
| `members.list` | `memberspace.api.members.list` | `read` | List members, or find one by exact email or name. To match an answer in the signup form, send customSignupFieldId with customSignupFieldValue. Pass nextCursor as cursor for more, until it is missing. |
| `memberships.list` | `memberspace.api.memberships.list` | `read` | List who is on which plan, with the renewal, the expiration and the coupon. Filter by plan, member, status or date, such as active memberships that renew next month. Pass nextCursor as cursor for more, until it is missing. |
| `plans.get` | `memberspace.api.plans.get` | `read` | Read one plan. |
| `plans.list` | `memberspace.api.plans.list` | `read` | List the plans of the site that are not archived, with price, trial and number of active members. Pass nextCursor as cursor for more, until it is missing. |
| `sites.list` | `memberspace.api.sites.list` | `read` | Read the site this key belongs to, with its domain, currency and totals. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/memberspace

## License

Apache-2.0
