# @corsair-dev/datacite

Search DataCite records, trace DOI history and repository prefixes, reserve drafts, update metadata and register or publish DOIs.

## Install

```bash
pnpm add @corsair-dev/datacite
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.check` | `datacite.api.account.check` | `read` | Check production repository credentials through the authenticated MDS API. Discard the DOI list. |
| `clients.get` | `datacite.api.clients.get` | `read` | Read one repository and its public relationships. |
| `clients.search` | `datacite.api.clients.search` | `read` | Search repositories by name, provider, creation year or software. |
| `dois.activities` | `datacite.api.dois.activities` | `read` | Inspect the public change history of a DOI, including changes to its URL and metadata. |
| `dois.create` | `datacite.api.dois.create` | `destructive` | Permanently register a new DOI with complete metadata. The publish event also makes its metadata public. |
| `dois.createDraft` | `datacite.api.dois.createDraft` | `write` | Reserve a draft DOI without registering it. Supply either a full DOI or an assigned prefix for a random suffix. |
| `dois.deleteDraft` | `datacite.api.dois.deleteDraft` | `destructive` | Permanently delete a draft record. DataCite refuses to delete registered or findable DOIs. |
| `dois.get` | `datacite.api.dois.get` | `read` | Read a findable DOI, its creators, resource type, related identifiers, rights and usage counts. |
| `dois.getMember` | `datacite.api.dois.getMember` | `read` | Read a DOI using repository credentials, including drafts and registered records. |
| `dois.hide` | `datacite.api.dois.hide` | `write` | Hide a findable DOI from public discovery. Its registered name continues to resolve. |
| `dois.publish` | `datacite.api.dois.publish` | `destructive` | Make a draft or registered DOI publicly findable, including a previously hidden DOI. Registration is permanent. |
| `dois.register` | `datacite.api.dois.register` | `destructive` | Permanently register a draft DOI without making the metadata findable. DataCite can create a missing DOI. |
| `dois.search` | `datacite.api.dois.search` | `read` | Search published records with field expressions, resource types, dates, repositories or citation and usage thresholds. |
| `dois.searchMember` | `datacite.api.dois.searchMember` | `read` | Search the Member API with a DOI state filter. Use clientId to restrict results to a repository. |
| `dois.update` | `datacite.api.dois.update` | `write` | Replace selected DOI metadata properties or its landing page. A missing DOI may be created as a draft. |
| `prefixes.clients` | `datacite.api.prefixes.clients` | `read` | Find prefix assignments for a repository or identify linked repositories by prefix. |
| `prefixes.get` | `datacite.api.prefixes.get` | `read` | Read one DOI prefix and its public relationships. |
| `prefixes.list` | `datacite.api.prefixes.list` | `read` | List DOI prefixes by creation year and repository assignment. |
| `prefixes.providers` | `datacite.api.prefixes.providers` | `read` | Find prefix assignments for a member or consortium or identify linked members by prefix. |
| `providers.get` | `datacite.api.providers.get` | `read` | Read one member or consortium and its public relationships. |
| `providers.search` | `datacite.api.providers.search` | `read` | Search member organizations by name, consortium or creation year. |

## Auth

Public reads are anonymous. For the Member API, configure a repository API key or a repository ID and password for the account, directly or through a configured Corsair Hub.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/datacite

## License

Apache-2.0
