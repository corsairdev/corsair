# @corsair-dev/bullhorn

Manage candidates, client records, jobs, submissions, placements and notes in Bullhorn.

## Install

```bash
pnpm add @corsair-dev/bullhorn
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `candidates.create` | `bullhorn.api.candidates.create` | `write` | Create a Candidate and return the changed entity ID. |
| `candidates.delete` | `bullhorn.api.candidates.delete` | `destructive` | Delete the selected Candidate record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `candidates.get` | `bullhorn.api.candidates.get` | `read` | Fetch a Candidate by ID, selecting fields listed in Bullhorn's entity reference. |
| `candidates.list` | `bullhorn.api.candidates.list` | `read` | Find candidates using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `candidates.update` | `bullhorn.api.candidates.update` | `write` | Update supplied fields on an existing Candidate. |
| `clientContacts.create` | `bullhorn.api.clientContacts.create` | `write` | Create a ClientContact and return the changed entity ID. |
| `clientContacts.delete` | `bullhorn.api.clientContacts.delete` | `destructive` | Delete the selected ClientContact record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `clientContacts.get` | `bullhorn.api.clientContacts.get` | `read` | Fetch a ClientContact by ID, selecting fields listed in Bullhorn's entity reference. |
| `clientContacts.list` | `bullhorn.api.clientContacts.list` | `read` | Find clientContacts using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `clientContacts.update` | `bullhorn.api.clientContacts.update` | `write` | Update supplied fields on an existing ClientContact. |
| `clientCorporations.create` | `bullhorn.api.clientCorporations.create` | `write` | Create a ClientCorporation and return the changed entity ID. |
| `clientCorporations.get` | `bullhorn.api.clientCorporations.get` | `read` | Fetch a ClientCorporation by ID, selecting fields listed in Bullhorn's entity reference. |
| `clientCorporations.list` | `bullhorn.api.clientCorporations.list` | `read` | Find clientCorporations using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `clientCorporations.update` | `bullhorn.api.clientCorporations.update` | `write` | Update supplied fields on an existing ClientCorporation. |
| `jobOrders.create` | `bullhorn.api.jobOrders.create` | `write` | Create a JobOrder and return the changed entity ID. |
| `jobOrders.delete` | `bullhorn.api.jobOrders.delete` | `destructive` | Delete the selected JobOrder record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `jobOrders.get` | `bullhorn.api.jobOrders.get` | `read` | Fetch a JobOrder by ID, selecting fields listed in Bullhorn's entity reference. |
| `jobOrders.list` | `bullhorn.api.jobOrders.list` | `read` | Find jobOrders using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `jobOrders.update` | `bullhorn.api.jobOrders.update` | `write` | Update supplied fields on an existing JobOrder. |
| `jobSubmissions.create` | `bullhorn.api.jobSubmissions.create` | `destructive` | Create a JobSubmission and return the changed entity ID. |
| `jobSubmissions.delete` | `bullhorn.api.jobSubmissions.delete` | `destructive` | Delete the selected JobSubmission record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `jobSubmissions.get` | `bullhorn.api.jobSubmissions.get` | `read` | Fetch a JobSubmission by ID, selecting fields listed in Bullhorn's entity reference. |
| `jobSubmissions.list` | `bullhorn.api.jobSubmissions.list` | `read` | Find jobSubmissions using Bullhorn's JPQL where filter. Use count and start for additional pages. |
| `jobSubmissions.update` | `bullhorn.api.jobSubmissions.update` | `destructive` | Update supplied fields on an existing JobSubmission. |
| `notes.create` | `bullhorn.api.notes.create` | `write` | Create a Note and return the changed entity ID. |
| `notes.delete` | `bullhorn.api.notes.delete` | `destructive` | Delete the selected Note record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `notes.get` | `bullhorn.api.notes.get` | `read` | Fetch a Note by ID, selecting fields listed in Bullhorn's entity reference. |
| `notes.list` | `bullhorn.api.notes.list` | `read` | Find notes using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `notes.update` | `bullhorn.api.notes.update` | `write` | Update supplied fields on an existing Note. |
| `placements.create` | `bullhorn.api.placements.create` | `destructive` | Create a Placement and return the changed entity ID. |
| `placements.delete` | `bullhorn.api.placements.delete` | `destructive` | Delete the selected Placement record. Bullhorn decides whether this entity is soft- or hard-deleted. |
| `placements.get` | `bullhorn.api.placements.get` | `read` | Fetch a Placement by ID, selecting fields listed in Bullhorn's entity reference. |
| `placements.list` | `bullhorn.api.placements.list` | `read` | Find placements using Bullhorn's Lucene query filter. Use count and start for additional pages. |
| `placements.update` | `bullhorn.api.placements.update` | `destructive` | Update supplied fields on an existing Placement. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bullhorn

## License

Apache-2.0
