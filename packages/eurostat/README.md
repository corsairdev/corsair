# @corsair-dev/eurostat

Discover Eurostat datasets and SDMX dimensions, look up code lists and read European statistics as JSON-stat or individual observations.

## Install

```bash
pnpm add @corsair-dev/eurostat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `codelists.get` | `eurostat.api.codelists.get` | `read` | Browse or search the codes and translated labels of an SDMX code list. |
| `data.get` | `eurostat.api.data.get` | `read` | Get a filtered JSON-stat dataset with dimensions, category labels, sparse values, flags and metadata. |
| `datasets.get` | `eurostat.api.datasets.get` | `read` | Read a dataflow name, description and reference to its SDMX data structure. |
| `datasets.search` | `eurostat.api.datasets.search` | `read` | Search dataset and predefined table titles and codes in the Eurostat catalogue. |
| `observations.list` | `eurostat.api.observations.list` | `read` | Decode filtered JSON-stat values into paged observations with dimension codes and status flags. |
| `structures.get` | `eurostat.api.structures.get` | `read` | List dimensions and attributes of a data structure, including code list IDs and versions. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eurostat

## License

Apache-2.0
