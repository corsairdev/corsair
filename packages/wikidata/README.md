# @corsair-dev/wikidata

Search Wikidata and retrieve typed items, properties, statements, references, sitelinks and lexemes.

## Install

```bash
pnpm add @corsair-dev/wikidata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `items.aliases` | `wikidata.api.items.aliases` | `read` | Read all localized aliases of one item. |
| `items.aliasesInLanguage` | `wikidata.api.items.aliasesInLanguage` | `read` | Read aliases of one item in an exact language. |
| `items.descriptionInLanguage` | `wikidata.api.items.descriptionInLanguage` | `read` | Read the description of one item in an exact language. |
| `items.descriptions` | `wikidata.api.items.descriptions` | `read` | Read all localized descriptions of one item. |
| `items.descriptionWithFallback` | `wikidata.api.items.descriptionWithFallback` | `read` | Read the description of one item with language fallback. |
| `items.get` | `wikidata.api.items.get` | `read` | Read all labels, aliases, descriptions and statements for one item. |
| `items.labelInLanguage` | `wikidata.api.items.labelInLanguage` | `read` | Read the label of one item in an exact language. |
| `items.labels` | `wikidata.api.items.labels` | `read` | Read all localized labels of one item. |
| `items.labelWithFallback` | `wikidata.api.items.labelWithFallback` | `read` | Read the label of one item with language fallback. |
| `items.search` | `wikidata.api.items.search` | `read` | Search the index of Wikidata items. Increase offset by the page size to continue. |
| `items.sitelink` | `wikidata.api.items.sitelink` | `read` | Read a single site link by database identifier, such as enwiki. |
| `items.sitelinks` | `wikidata.api.items.sitelinks` | `read` | Read every sitelink to articles about an item. |
| `items.statement` | `wikidata.api.items.statement` | `read` | Read a statement by its full ID under a specific item. |
| `items.statements` | `wikidata.api.items.statements` | `read` | List statements attached to a item, optionally filtered by property ID. |
| `items.suggest` | `wikidata.api.items.suggest` | `read` | Autocomplete the names of Wikidata items. Increase offset by the page size to continue. |
| `lexemes.get` | `wikidata.api.lexemes.get` | `read` | Read a lexeme, its lemmas, forms, senses and statements. |
| `properties.aliases` | `wikidata.api.properties.aliases` | `read` | Read all localized aliases of one property. |
| `properties.aliasesInLanguage` | `wikidata.api.properties.aliasesInLanguage` | `read` | Read aliases of one property in an exact language. |
| `properties.dataTypes` | `wikidata.api.properties.dataTypes` | `read` | List property data types supported by Wikidata. |
| `properties.descriptionInLanguage` | `wikidata.api.properties.descriptionInLanguage` | `read` | Read the description of one property in an exact language. |
| `properties.descriptions` | `wikidata.api.properties.descriptions` | `read` | Read all localized descriptions of one property. |
| `properties.descriptionWithFallback` | `wikidata.api.properties.descriptionWithFallback` | `read` | Read the description of one property with language fallback. |
| `properties.get` | `wikidata.api.properties.get` | `read` | Read all labels, aliases, descriptions and statements for one property. |
| `properties.labelInLanguage` | `wikidata.api.properties.labelInLanguage` | `read` | Read the label of one property in an exact language. |
| `properties.labels` | `wikidata.api.properties.labels` | `read` | Read all localized labels of one property. |
| `properties.labelWithFallback` | `wikidata.api.properties.labelWithFallback` | `read` | Read the label of one property with language fallback. |
| `properties.search` | `wikidata.api.properties.search` | `read` | Search the index of Wikidata properties. Increase offset by the page size to continue. |
| `properties.statement` | `wikidata.api.properties.statement` | `read` | Read a statement by its full ID under a specific property. |
| `properties.statements` | `wikidata.api.properties.statements` | `read` | List statements attached to a property, optionally filtered by property ID. |
| `properties.suggest` | `wikidata.api.properties.suggest` | `read` | Autocomplete the names of Wikidata properties. Increase offset by the page size to continue. |
| `statements.get` | `wikidata.api.statements.get` | `read` | Read a statement with references, rank and qualifiers by global statement ID. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wikidata

## License

Apache-2.0
