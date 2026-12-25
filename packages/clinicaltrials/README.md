# @corsair-dev/clinicaltrials

Search clinical studies by condition, treatment, sponsor or place, and read their design, eligibility, sites, contacts and results.

## Install

```bash
pnpm add @corsair-dev/clinicaltrials
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `model.enums` | `clinicaltrials.api.model.enums` | `read` | List the fixed values of fields such as status, phase and study type. |
| `model.fields` | `clinicaltrials.api.model.fields` | `read` | List every field a study can have, as a tree with name, piece name, type and description. The reply is large, so filter it in the script. |
| `model.searchAreas` | `clinicaltrials.api.model.searchAreas` | `read` | List the search areas and the fields each one looks in, with their weights. |
| `stats.fieldSizes` | `clinicaltrials.api.stats.fieldSizes` | `read` | Count how many entries studies have in a list field, such as Condition or LocationCity. |
| `stats.fieldValues` | `clinicaltrials.api.stats.fieldValues` | `read` | Count studies by the values of a field, such as Phase, OverallStatus or LocationCountry. The counts cover all studies, not a search. |
| `stats.sizes` | `clinicaltrials.api.stats.sizes` | `read` | Read how many studies there are, their average size and the largest ones, in bytes. |
| `studies.exportCitation` | `clinicaltrials.api.studies.exportCitation` | `read` | Get a study as a citation in RIS format, for tools such as Zotero, EndNote or Mendeley. |
| `studies.exportCsv` | `clinicaltrials.api.studies.exportCsv` | `read` | Get a study as a CSV table with a header row and one row. |
| `studies.get` | `clinicaltrials.api.studies.get` | `read` | Read one study: design, arms, eligibility, sites, contacts, outcomes and, when posted, results and side effects. |
| `studies.getFhir` | `clinicaltrials.api.studies.getFhir` | `read` | Get a study as a FHIR bundle, for health record systems. |
| `studies.search` | `clinicaltrials.api.studies.search` | `read` | Search clinical studies by condition, treatment, sponsor, place, status or ID. Without inputs it pages through every study. An empty reply has a note with what to check. |
| `version.get` | `clinicaltrials.api.version.get` | `read` | Read the API version and when the data was last updated. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clinicaltrials

## License

Apache-2.0
