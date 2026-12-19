# @corsair-dev/whatconverts

Find and qualify leads, manage accounts and profiles, and inspect users, roles and tracking in WhatConverts.

## Install

```bash
pnpm add @corsair-dev/whatconverts
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `whatconverts.api.accounts.create` | `write` | Create a tracking account. |
| `accounts.delete` | `whatconverts.api.accounts.delete` | `destructive` | Permanently delete the account and all of its tracking numbers, leads and settings. |
| `accounts.get` | `whatconverts.api.accounts.get` | `read` | Read details for one account by ID. |
| `accounts.list` | `whatconverts.api.accounts.list` | `read` | List accounts visible to this master account key. |
| `accounts.update` | `whatconverts.api.accounts.update` | `write` | Rename the selected account. |
| `forms.delete` | `whatconverts.api.forms.delete` | `destructive` | Stop tracking this web form. |
| `forms.list` | `whatconverts.api.forms.list` | `read` | List tracked web forms by account or profile. |
| `leads.create` | `whatconverts.api.leads.create` | `destructive` | Record an authorized lead. Select whether to send a notification and supply the profile ID for an agency key. |
| `leads.get` | `whatconverts.api.leads.get` | `read` | Read one lead and optionally include the customer journey on an Elite plan. |
| `leads.list` | `whatconverts.api.leads.list` | `read` | Search leads by creation date, contact, attribution, value, type or status. The default start date is today in UTC. |
| `leads.update` | `whatconverts.api.leads.update` | `write` | Update qualification, quote and sales values, page URL or custom fields. |
| `numbers.delete` | `whatconverts.api.numbers.delete` | `destructive` | Stop tracking this phone number. |
| `numbers.list` | `whatconverts.api.numbers.list` | `read` | List tracked phone numbers by account or profile. |
| `profiles.create` | `whatconverts.api.profiles.create` | `write` | Create a tracking profile. |
| `profiles.delete` | `whatconverts.api.profiles.delete` | `destructive` | Permanently delete the profile and all of its tracking numbers, leads and settings. |
| `profiles.get` | `whatconverts.api.profiles.get` | `read` | Read details for one profile by ID. |
| `profiles.list` | `whatconverts.api.profiles.list` | `read` | List profiles within an account. |
| `profiles.update` | `whatconverts.api.profiles.update` | `write` | Rename the selected profile. |
| `roles.get` | `whatconverts.api.roles.get` | `read` | Read details for one role by ID. |
| `roles.list` | `whatconverts.api.roles.list` | `read` | List roles visible to this master account key. |
| `users.create` | `whatconverts.api.users.create` | `destructive` | Invite a user and configure account access and notifications. |
| `users.get` | `whatconverts.api.users.get` | `read` | Read details for one user by ID. |
| `users.list` | `whatconverts.api.users.list` | `read` | List users visible to this master account key. |
| `users.update` | `whatconverts.api.users.update` | `destructive` | Change roles, access or notification settings. A false account role removes access. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/whatconverts

## License

Apache-2.0
