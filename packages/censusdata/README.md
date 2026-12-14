# @corsair-dev/censusdata

Query CensusData for U.S. Census statistics and discover supported indicators.

## Install

```bash
pnpm add @corsair-dev/censusdata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documentation.getSkill` | `censusdata.api.documentation.getSkill` | `read` | Returns the US_CENSUS_SKILL.md file contents defining the AI agent skill. |
| `queries.get` | `censusdata.api.queries.get` | `read` | Natural Language Query Endpoint (GET). Requires an existing CensusData API key. Check the provider’s signup availability before requesting new access. |
| `queries.run` | `censusdata.api.queries.run` | `read` | Natural Language Query Endpoint (POST). Requires an existing CensusData API key. Check the provider’s signup availability before requesting new access. |
| `service.getHealth` | `censusdata.api.service.getHealth` | `read` | Simple health check endpoint to verify the API and keys are loaded. |
| `variables.explore` | `censusdata.api.variables.explore` | `read` | Search the live US Census Bureau metadata repository for variables matching a keyword or concept. Allows developers, AI agents, and web UI users to discover what is possible without enumerating all 28,000 variables. |
| `variables.list` | `censusdata.api.variables.list` | `read` | List variable codes from a selected Census dataset and filter by table or keyword. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/censusdata

## License

Apache-2.0
