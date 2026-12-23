# @corsair-dev/wikidata

Search Wikidata, create items, edit multilingual terms, statements and sitelinks and read lexemes.

## Install

```bash
pnpm add @corsair-dev/wikidata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `wikidata.api.account.me` | `read` | Verify the authenticated Wikimedia account. |
| `entities.revision` | `wikidata.api.entities.revision` | `read` | Get the latest revision number of an item or property for a conditional edit. |
| `items.addAliases` | `wikidata.api.items.addAliases` | `destructive` | Add aliases for one item language. |
| `items.addStatement` | `wikidata.api.items.addStatement` | `destructive` | Attach a statement with optional qualifiers and references to the item. |
| `items.aliases` | `wikidata.api.items.aliases` | `read` | Read all localized aliases of one item. |
| `items.aliasesInLanguage` | `wikidata.api.items.aliasesInLanguage` | `read` | Read aliases of one item in an exact language. |
| `items.create` | `wikidata.api.items.create` | `destructive` | Create a public item with labels and optional statements. |
| `items.descriptionInLanguage` | `wikidata.api.items.descriptionInLanguage` | `read` | Read the description of one item in an exact language. |
| `items.descriptions` | `wikidata.api.items.descriptions` | `read` | Read all localized descriptions of one item. |
| `items.descriptionWithFallback` | `wikidata.api.items.descriptionWithFallback` | `read` | Read the description of one item with language fallback. |
| `items.get` | `wikidata.api.items.get` | `read` | Read all labels, aliases, descriptions and statements for one item. |
| `items.labelInLanguage` | `wikidata.api.items.labelInLanguage` | `read` | Read the label of one item in an exact language. |
| `items.labels` | `wikidata.api.items.labels` | `read` | Read all localized labels of one item. |
| `items.labelWithFallback` | `wikidata.api.items.labelWithFallback` | `read` | Read the label of one item with language fallback. |
| `items.patchAliases` | `wikidata.api.items.patchAliases` | `destructive` | Update or remove aliases across item languages with a JSON Patch. |
| `items.patchDescriptions` | `wikidata.api.items.patchDescriptions` | `destructive` | Apply a JSON Patch to item descriptions across languages. |
| `items.patchLabels` | `wikidata.api.items.patchLabels` | `destructive` | Apply a JSON Patch to item labels across languages. |
| `items.patchSitelinks` | `wikidata.api.items.patchSitelinks` | `destructive` | Update several site links with a JSON Patch. |
| `items.patchStatement` | `wikidata.api.items.patchStatement` | `destructive` | Update part of an item statement with a JSON Patch. |
| `items.removeDescription` | `wikidata.api.items.removeDescription` | `destructive` | Remove an item description in one language. |
| `items.removeLabel` | `wikidata.api.items.removeLabel` | `destructive` | Remove an item label in one language. |
| `items.removeSitelink` | `wikidata.api.items.removeSitelink` | `destructive` | Remove one site link from an item. |
| `items.removeStatement` | `wikidata.api.items.removeStatement` | `destructive` | Remove one item statement and its references. |
| `items.replaceStatement` | `wikidata.api.items.replaceStatement` | `destructive` | Replace one complete item statement. |
| `items.search` | `wikidata.api.items.search` | `read` | Search the index of Wikidata items. Increase offset by the page size to continue. |
| `items.setDescription` | `wikidata.api.items.setDescription` | `destructive` | Set an item description in one language. |
| `items.setLabel` | `wikidata.api.items.setLabel` | `destructive` | Set an item label in one language. |
| `items.setSitelink` | `wikidata.api.items.setSitelink` | `destructive` | Link an item to a page on a Wikimedia site. |
| `items.sitelink` | `wikidata.api.items.sitelink` | `read` | Read a single site link by database identifier, such as enwiki. |
| `items.sitelinks` | `wikidata.api.items.sitelinks` | `read` | Read every sitelink to articles about an item. |
| `items.statement` | `wikidata.api.items.statement` | `read` | Read a statement by its full ID under a specific item. |
| `items.statements` | `wikidata.api.items.statements` | `read` | List statements attached to a item, optionally filtered by property ID. |
| `items.suggest` | `wikidata.api.items.suggest` | `read` | Autocomplete the names of Wikidata items. Increase offset by the page size to continue. |
| `lexemes.get` | `wikidata.api.lexemes.get` | `read` | Read a lexeme, its lemmas, forms, senses and statements. |
| `properties.addAliases` | `wikidata.api.properties.addAliases` | `destructive` | Add aliases for one property language. |
| `properties.addStatement` | `wikidata.api.properties.addStatement` | `destructive` | Attach a statement with optional qualifiers and references to the property. |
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
| `properties.patchAliases` | `wikidata.api.properties.patchAliases` | `destructive` | Update or remove aliases across property languages with a JSON Patch. |
| `properties.patchDescriptions` | `wikidata.api.properties.patchDescriptions` | `destructive` | Apply a JSON Patch to property descriptions across languages. |
| `properties.patchLabels` | `wikidata.api.properties.patchLabels` | `destructive` | Apply a JSON Patch to property labels across languages. |
| `properties.patchStatement` | `wikidata.api.properties.patchStatement` | `destructive` | Update part of an property statement with a JSON Patch. |
| `properties.removeDescription` | `wikidata.api.properties.removeDescription` | `destructive` | Remove an property description in one language. |
| `properties.removeLabel` | `wikidata.api.properties.removeLabel` | `destructive` | Remove an property label in one language. |
| `properties.removeStatement` | `wikidata.api.properties.removeStatement` | `destructive` | Remove one property statement and its references. |
| `properties.replaceStatement` | `wikidata.api.properties.replaceStatement` | `destructive` | Replace one complete property statement. |
| `properties.search` | `wikidata.api.properties.search` | `read` | Search the index of Wikidata properties. Increase offset by the page size to continue. |
| `properties.setDescription` | `wikidata.api.properties.setDescription` | `destructive` | Set an property description in one language. |
| `properties.setLabel` | `wikidata.api.properties.setLabel` | `destructive` | Set an property label in one language. |
| `properties.statement` | `wikidata.api.properties.statement` | `read` | Read a statement by its full ID under a specific property. |
| `properties.statements` | `wikidata.api.properties.statements` | `read` | List statements attached to a property, optionally filtered by property ID. |
| `properties.suggest` | `wikidata.api.properties.suggest` | `read` | Autocomplete the names of Wikidata properties. Increase offset by the page size to continue. |
| `statements.get` | `wikidata.api.statements.get` | `read` | Read a statement with references, rank and qualifiers by global statement ID. |

## Auth

Public reads are anonymous. For account checks and edits, supply a Wikimedia OAuth 2 access token as the API key or connect the account through a configured Corsair Hub.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wikidata

## License

Apache-2.0
