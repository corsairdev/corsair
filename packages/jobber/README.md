# @corsair-dev/jobber

Manage clients, jobs, quotes, requests, appointments, and invoices in Jobber.

## Install

```bash
pnpm add @corsair-dev/jobber
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `jobber.api.accounts.get` | `read` | The account the authenticated user belongs to. |
| `clients.archive` | `jobber.api.clients.archive` | `destructive` | Archives a client in the Jobber GraphQL API. |
| `clients.create` | `jobber.api.clients.create` | `write` | Create a client in the Jobber GraphQL API. |
| `clients.get` | `jobber.api.clients.get` | `read` | Single client by unique identifier belonging to the account of the authenticated in Service Provider. |
| `clients.list` | `jobber.api.clients.list` | `read` | List of 100 recently updated clients satisfying a filter, belonging to the account of the authenticated in Service Provider. |
| `clients.update` | `jobber.api.clients.update` | `write` | Update a client based on the provided ID. |
| `invoices.create` | `jobber.api.invoices.create` | `destructive` | Create a new invoice. |
| `invoices.delete` | `jobber.api.invoices.delete` | `destructive` | Delete an Invoice in the Jobber GraphQL API. |
| `invoices.get` | `jobber.api.invoices.get` | `read` | Single invoice by unique identifier belonging to the account of the authenticated in Service Provider. |
| `invoices.list` | `jobber.api.invoices.list` | `read` | List of 100 recently updated invoices satisfying a filter, belonging to the account of the authenticated in Service Provider. |
| `invoices.update` | `jobber.api.invoices.update` | `destructive` | Edit an invoice in the Jobber GraphQL API. |
| `jobs.create` | `jobber.api.jobs.create` | `destructive` | Create a job in the Jobber GraphQL API. |
| `jobs.deleteMany` | `jobber.api.jobs.deleteMany` | `destructive` | Delete a Job in the Jobber GraphQL API. |
| `jobs.get` | `jobber.api.jobs.get` | `read` | Single job by unique identifier belonging to the account of the authenticated in Service Provider. |
| `jobs.list` | `jobber.api.jobs.list` | `read` | 100 recently updated jobs of the logged in account. |
| `jobs.update` | `jobber.api.jobs.update` | `destructive` | Update a job based on the provided ID. |
| `productsAndServices.get` | `jobber.api.productsAndServices.get` | `read` | List of 100 products or services, belonging to the account of the authenticated Service Provider. |
| `properties.create` | `jobber.api.properties.create` | `write` | Creates a new Property for an existing client. |
| `properties.delete` | `jobber.api.properties.delete` | `destructive` | Delete a property in the Jobber GraphQL API. |
| `properties.get` | `jobber.api.properties.get` | `read` | Single property by unique identifier belonging to the account of the authenticated Service Provider. |
| `properties.list` | `jobber.api.properties.list` | `read` | List of 100 recently updated properties, belonging to the account of the authenticated Service Provider. |
| `properties.update` | `jobber.api.properties.update` | `write` | Modify an existing property. |
| `quotes.archive` | `jobber.api.quotes.archive` | `destructive` | Archive a Quote in the Jobber GraphQL API. |
| `quotes.create` | `jobber.api.quotes.create` | `write` | Create a new Quote in the Jobber GraphQL API. |
| `quotes.delete` | `jobber.api.quotes.delete` | `destructive` | Delete a Quote in the Jobber GraphQL API. |
| `quotes.get` | `jobber.api.quotes.get` | `read` | Single quote by unique identifier belonging to the account of the authenticated in Service Provider. |
| `quotes.list` | `jobber.api.quotes.list` | `read` | List of 100 recently updated quotes satisfying a filter, belonging to the account of the authenticated in Service Provider. |
| `quotes.update` | `jobber.api.quotes.update` | `write` | Edit a quote in the Jobber GraphQL API. |
| `requests.create` | `jobber.api.requests.create` | `destructive` | Create a request in the Jobber GraphQL API. |
| `requests.delete` | `jobber.api.requests.delete` | `destructive` | Delete a Request in the Jobber GraphQL API. |
| `requests.get` | `jobber.api.requests.get` | `read` | Single request by unique identifier belonging to the account of the authenticated in Service Provider. |
| `requests.list` | `jobber.api.requests.list` | `read` | 100 recently updated work requests of the logged in account. |
| `requests.update` | `jobber.api.requests.update` | `destructive` | Edit a request in the Jobber GraphQL API. |
| `users.get` | `jobber.api.users.get` | `read` | Single user by unique identifier belonging to the account of the authenticated Service Provider. When a unique identifier is not supplied, the current user is returned. |
| `users.list` | `jobber.api.users.list` | `read` | List of 10,000 users satisfying a filter, belonging to the account of the authenticated Service Provider, with admin users being sorted first. |
| `visits.get` | `jobber.api.visits.get` | `read` | Single visit by unique identifier associated with a Job, belonging to the account of the authenticated Service Provider. |
| `visits.list` | `jobber.api.visits.list` | `read` | A collection of sortable visits. Default sorting order is on `START_AT`, by `ASCENDING`. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 33 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jobber

## License

Apache-2.0
