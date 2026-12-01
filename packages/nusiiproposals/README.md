# @corsair-dev/nusiiproposals

Corsair integration for the Nusii Proposals v2 API. It exposes account and client lookup, proposal and template reads, proposal drafting and updates, sections, pricing line items, taxes, and proposal activity.

## Authentication

Create an API token in [Nusii Settings → API](https://app.nusii.com/settings/api) and provide it as the plugin's `api_key`. Requests use the documented header:

```http
Authorization: Token token=YOUR_API_KEY
```

OAuth and inbound webhook processing are not included in this plugin. Every endpoint request uses `https://app.nusii.com/api/v2/` and JSON request bodies with Nusii's documented resource wrappers and JSON:API response envelopes.

## Operations

| Corsair operation | HTTP route | Purpose |
| --- | --- | --- |
| `account.me` | `GET /account/me` | Authenticated account profile |
| `clients.list` | `GET /clients` | Client search/filter and pagination |
| `clients.get` | `GET /clients/{id}` | Read one client |
| `clients.create` | `POST /clients` | Create a client |
| `clients.update` | `PUT /clients/{id}` | Update a client |
| `clients.delete` | `DELETE /clients/{id}` | Delete a client |
| `currencies.list` | `GET /currencies` | Supported currencies |
| `locales.list` | `GET /locales` | Supported locales |
| `pdfPageSizes.list` | `GET /pdf_page_sizes` | Supported PDF page sizes |
| `proposals.list` | `GET /proposals` | Filter and page proposals |
| `proposals.get` | `GET /proposals/{id}` | Read a proposal |
| `proposals.create` | `POST /proposals` | Create a proposal draft |
| `proposals.update` | `PUT /proposals/{id}` | Update editable proposal fields |
| `proposals.archive` | `PUT /proposals/{id}/archive` | Archive a proposal |
| `proposals.delete` | `DELETE /proposals/{id}` | Delete an unlocked proposal |
| `proposals.send` | `PUT /proposals/{id}/send_proposal` | Email a proposal to a client or recipients |
| `proposals.taxations.list` | `GET /proposals/{proposal_id}/taxations` | Read applied taxes |
| `proposals.taxations.create` | `POST /proposals/{proposal_id}/taxations` | Add a tax |
| `proposals.taxations.update` | `PUT /proposals/{proposal_id}/taxations/{id}` | Update a tax |
| `proposals.taxations.delete` | `DELETE /proposals/{proposal_id}/taxations/{id}` | Remove a tax |
| `sections.list` | `GET /sections` | Read reusable, proposal, or template sections |
| `sections.get` | `GET /sections/{id}` | Read a section |
| `sections.create` | `POST /sections` | Create a text or cost section |
| `sections.update` | `PUT /sections/{id}` | Update section content/settings |
| `sections.delete` | `DELETE /sections/{id}` | Delete a section |
| `sections.lineItems.list` | `GET /sections/{section_id}/line_items` | List a section's pricing line items |
| `sections.lineItems.update` | `PUT /sections/{section_id}/line_items/{id}` | Update a line item by section |
| `lineItems.get` | `GET /line_items/{id}` | Read a line item |
| `lineItems.create` | `POST /sections/{section_id}/line_items` | Add a line item |
| `lineItems.update` | `PUT /line_items/{id}` | Update a line item |
| `lineItems.delete` | `DELETE /line_items/{id}` | Delete a line item |
| `templates.list` | `GET /templates` | Page templates |
| `templates.get` | `GET /templates/{id}` | Read a template |
| `proposalActivities.list` | `GET /proposal_activities` | Page activity records |
| `proposalActivities.get` | `GET /proposal_activities/{id}` | Read an activity record |
| `users.list` | `GET /users` | Page account users |
| `themes.list` | `GET /themes` | List proposal themes |

All inputs and JSON:API outputs are validated with strict Zod schemas. Request bodies follow Nusii's documented API shapes, including `{ client: … }`, `{ proposal: … }`, `{ section: … }`, and `{ line_item: … }` wrappers where specified.

## Pagination, pricing, and delivery

- Paginated collections accept `page` (default 1) and `per` (default 25) and return the provider's `data`, `links` when present, and `meta` fields. `sections.list` accepts `proposal_id` or `template_id`; `clients.list` supports `query`, `email`, and a comma-separated `emails` filter (up to 30 addresses). `proposals.list` forwards documented status, search, archive, recipient-email, date-window, and never-viewed filters. `sections.lineItems.list` is not paginated.
- Nusii reports line-item amounts in integer cents. For a `range` line item, `amount` is the low end and `maximum_amount` is the high end. Per-item and recurring modes, choice types, and range pricing use Nusii's documented enums; optional feature-gated values may be rejected by an account that does not have the feature enabled.
- Sending is **destructive**: it emails the client. A `recipients` array can contain at most 10 entries and takes precedence over `email`; a missing sender defaults to the account owner. Reaching the active-proposal plan limit returns HTTP 402. The endpoint does not retry plan errors or replay writes after server/network failures.
- Line-item, tax, and requested-payment-percentage edits can change proposal financial terms and are classified `write` because they remain editable on unlocked proposals. Sends and client/proposal/section/tax/line-item deletions are `destructive`. Nusii rejects changes or deletion of accepted or signed proposals with `422 proposal_locked`; proposal status cannot be changed through `proposals.update`.
- Contract discrepancy: the API reference states all requests are JSON, but the OpenAPI marks taxation create/update bodies as `application/x-www-form-urlencoded`. The plugin follows the reference's global JSON guidance; taxation request encoding has not been live-verified.

Nusii documents a limit of 100 API calls per 30 seconds. On HTTP 429 the shared Corsair transport honors `Retry-After`; endpoint handlers do not add another retry loop. Error messages and event payloads omit request bodies, tokens, emails, and customer data.

## Excluded API areas

The official OpenAPI also describes OAuth token flows, webhook endpoint management, and installation routes for Less Annoying CRM and OnePageCRM. OAuth and webhook integrations are outside this issue's scope. CRM install endpoints manage unrelated third-party connector credentials, so they are excluded from this proposal-management plugin. Proposal deletion is exposed only for unlocked proposals; Nusii rejects accepted or signed proposals with `422 proposal_locked`.

## Official references

- [Nusii API reference](https://developer.nusii.com/)
- [Nusii v2 OpenAPI specification](https://app.nusii.com/api/v2/openapi.yaml)
- [API authentication](https://developer.nusii.com/#authentication)
- [Pagination](https://developer.nusii.com/#pagination)
- [Rate limiting and errors](https://developer.nusii.com/#rate-limiting)
- [Proposals and proposal sending](https://developer.nusii.com/#proposals)
- [Sections and line items](https://developer.nusii.com/#sections)
