# @corsair-dev/typesense

Search Typesense collections, add and edit documents, and manage schemas, synonyms, curations and search keys.

## Install

```bash
pnpm add @corsair-dev/typesense
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aliases.get` | `typesense.api.aliases.get` | `read` | Get one alias. |
| `aliases.list` | `typesense.api.aliases.list` | `read` | List aliases and the collection each one points to. |
| `aliases.remove` | `typesense.api.aliases.remove` | `destructive` | Delete an alias. Searches that use it fail. The collection stays. |
| `aliases.save` | `typesense.api.aliases.save` | `destructive` | Point an alias at a collection. If the alias exists, live searches move to the new collection at once. |
| `analytics.createEvent` | `typesense.api.analytics.createEvent` | `write` | Record a click, conversion or visit for a user. |
| `analytics.createRules` | `typesense.api.analytics.createRules` | `write` | Create analytics rules. They write counts into the collection you name. For a list, the reply has one entry per rule: check each for an error, because a refused one doesn't fail the call. |
| `analytics.flush` | `typesense.api.analytics.flush` | `write` | Save the analytics data that waits in memory now. |
| `analytics.getRule` | `typesense.api.analytics.getRule` | `read` | Get one analytics rule. |
| `analytics.getStatus` | `typesense.api.analytics.getStatus` | `read` | See how much analytics data waits to be saved. |
| `analytics.listEvents` | `typesense.api.analytics.listEvents` | `read` | List the latest events of one user for an analytics rule. |
| `analytics.listRules` | `typesense.api.analytics.listRules` | `read` | List analytics rules, which count popular and empty searches. |
| `analytics.removeRule` | `typesense.api.analytics.removeRule` | `destructive` | Delete an analytics rule. |
| `analytics.saveRule` | `typesense.api.analytics.saveRule` | `destructive` | Create an analytics rule or replace it. |
| `collections.create` | `typesense.api.collections.create` | `write` | Create a collection with its fields. src_name copies the settings of another one, and copy_documents its documents too. |
| `collections.get` | `typesense.api.collections.get` | `read` | Get one collection with its fields and number of documents. |
| `collections.list` | `typesense.api.collections.list` | `read` | List collections with their fields and number of documents. |
| `collections.listSchemaChanges` | `typesense.api.collections.listSchemaChanges` | `read` | See how far running collections.update calls are. |
| `collections.remove` | `typesense.api.collections.remove` | `destructive` | Delete a collection with every document in it. This can't be undone. |
| `collections.update` | `typesense.api.collections.update` | `destructive` | Add, change or drop fields, or replace the synonym and curation sets a collection uses. Typesense works through every document, and writes wait until it is done. A field is dropped with `{"name":"x","drop":true}`. |
| `conversationModels.create` | `typesense.api.conversationModels.create` | `destructive` | Add an AI model for conversational search. Searches that use it are billed to the key you give. |
| `conversationModels.get` | `typesense.api.conversationModels.get` | `read` | Get one conversation model. Its key is masked. |
| `conversationModels.list` | `typesense.api.conversationModels.list` | `read` | List the AI models that answer conversational searches. Their keys are masked. |
| `conversationModels.remove` | `typesense.api.conversationModels.remove` | `destructive` | Delete a conversation model. Searches that use it fail. |
| `conversationModels.update` | `typesense.api.conversationModels.update` | `destructive` | Change a conversation model. Fields you leave out stay, and so does its ID. |
| `curations.get` | `typesense.api.curations.get` | `read` | Get one curation set. |
| `curations.getItem` | `typesense.api.curations.getItem` | `read` | Get one curation rule. |
| `curations.list` | `typesense.api.curations.list` | `read` | List curation sets, the rules that pin or hide results. |
| `curations.listItems` | `typesense.api.curations.listItems` | `read` | List the rules of a curation set. |
| `curations.remove` | `typesense.api.curations.remove` | `destructive` | Delete a curation set. |
| `curations.removeItem` | `typesense.api.curations.removeItem` | `destructive` | Delete one curation rule. |
| `curations.save` | `typesense.api.curations.save` | `destructive` | Create a curation set or replace all its rules. |
| `curations.saveItem` | `typesense.api.curations.saveItem` | `destructive` | Add one curation rule, or replace the one with this ID as a whole. Searches that use the set change at once. |
| `documents.create` | `typesense.api.documents.create` | `write` | Add one document. An ID that exists is refused with 409. |
| `documents.export` | `typesense.api.documents.export` | `read` | Read whole documents, up to 25 MB in one reply. Narrow it with filter_by and include_fields. |
| `documents.get` | `typesense.api.documents.get` | `read` | Get one document by ID. |
| `documents.import` | `typesense.api.documents.import` | `destructive` | Add or change many documents in one call. action create refuses IDs that exist, update changes the fields you send, emplace does either, and upsert replaces the whole document. The reply has one entry per document: check success on each. |
| `documents.remove` | `typesense.api.documents.remove` | `destructive` | Delete one document. Documents in other collections that reference it are deleted too, unless their reference field has cascade_delete false or they still reference another document. This can't be undone. |
| `documents.removeMany` | `typesense.api.documents.removeMany` | `destructive` | Delete every document that matches filter_by. Documents in other collections that reference them are deleted too, unless their reference field has cascade_delete false or they still reference another document. This can't be undone. Check the match with documents.search first. |
| `documents.search` | `typesense.api.documents.search` | `read` | Search one collection. q is the text and query_by the fields to look in. Use page and per_page for more hits. |
| `documents.searchMany` | `typesense.api.documents.searchMany` | `read` | Run several searches in one call. Each one names its collection. A search that fails has an error in its place in results. With union true the hits come back as one list, and page, per_page, limit and offset beside body move through it. More than 50 searches need limit_multi_searches beside body. For an answer in words, put q, conversation true and conversation_model_id beside body. |
| `documents.update` | `typesense.api.documents.update` | `write` | Change some fields of one document. Fields you leave out stay. |
| `documents.updateMany` | `typesense.api.documents.updateMany` | `destructive` | Set the same fields on every document that matches filter_by. The filter * changes every document. Check the match with documents.search first. |
| `keys.create` | `typesense.api.keys.create` | `destructive` | Create an API key for some actions and collections. Actions * on collections * make an admin key, which can do everything on the server. The reply shows the key once. |
| `keys.get` | `typesense.api.keys.get` | `read` | Get one API key's settings. Only its first characters are shown. |
| `keys.list` | `typesense.api.keys.list` | `read` | List API keys with what they allow. Only the first characters of each key are shown. |
| `keys.remove` | `typesense.api.keys.remove` | `destructive` | Delete an API key. Everything that uses it stops working. |
| `presets.get` | `typesense.api.presets.get` | `read` | Get one preset. |
| `presets.list` | `typesense.api.presets.list` | `read` | List presets, saved search settings. |
| `presets.remove` | `typesense.api.presets.remove` | `destructive` | Delete a preset. Searches that use it fail. |
| `presets.save` | `typesense.api.presets.save` | `destructive` | Create a preset or replace its settings. Live searches that use it change at once. |
| `searchModels.create` | `typesense.api.searchModels.create` | `destructive` | Add an AI model that turns plain questions into searches. Searches that use it are billed to the key you give. |
| `searchModels.get` | `typesense.api.searchModels.get` | `read` | Get one of the models that read plain questions. Its key is masked. |
| `searchModels.list` | `typesense.api.searchModels.list` | `read` | List the AI models that turn a plain question into a search. Their keys are masked. |
| `searchModels.remove` | `typesense.api.searchModels.remove` | `destructive` | Delete a model that reads plain questions. Searches that use it fail. |
| `searchModels.update` | `typesense.api.searchModels.update` | `destructive` | Change a model that reads plain questions. Fields you leave out stay. |
| `server.clearCache` | `typesense.api.server.clearCache` | `destructive` | Clear the cache of search results. Searches are slower until it fills again. |
| `server.compact` | `typesense.api.server.compact` | `destructive` | Compact the database on disk. It can slow the server while it runs. |
| `server.createSnapshot` | `typesense.api.server.createSnapshot` | `destructive` | Write a backup of the node's data to a folder on the server. |
| `server.getHealth` | `typesense.api.server.getHealth` | `read` | See whether the server is ready. |
| `server.getInfo` | `typesense.api.server.getInfo` | `read` | Read the server version and whether this node leads the cluster. |
| `server.getMetrics` | `typesense.api.server.getMetrics` | `read` | Read memory, CPU, disk and network use. |
| `server.getStats` | `typesense.api.server.getStats` | `read` | Read request rates and response times. |
| `server.setSlowLog` | `typesense.api.server.setSlowLog` | `write` | Set how slow a request must be, in milliseconds, before the server logs it. -1 turns the log off. |
| `server.startElection` | `typesense.api.server.startElection` | `destructive` | Make a follower node start an election for a new leader. For recovery of a cluster. |
| `stemming.get` | `typesense.api.stemming.get` | `read` | Get one stemming dictionary. |
| `stemming.import` | `typesense.api.stemming.import` | `destructive` | Create a stemming dictionary or replace the one with this ID. |
| `stemming.list` | `typesense.api.stemming.list` | `read` | List stemming dictionaries. |
| `stopwords.get` | `typesense.api.stopwords.get` | `read` | Get one stopwords set. |
| `stopwords.list` | `typesense.api.stopwords.list` | `read` | List stopwords sets, the words a search ignores. |
| `stopwords.remove` | `typesense.api.stopwords.remove` | `destructive` | Delete a stopwords set. Searches that name it fail. |
| `stopwords.save` | `typesense.api.stopwords.save` | `destructive` | Create a stopwords set or replace all its words. |
| `synonyms.get` | `typesense.api.synonyms.get` | `read` | Get one synonym set. |
| `synonyms.getItem` | `typesense.api.synonyms.getItem` | `read` | Get one synonym item. |
| `synonyms.list` | `typesense.api.synonyms.list` | `read` | List synonym sets with their items. |
| `synonyms.listItems` | `typesense.api.synonyms.listItems` | `read` | List the items of a synonym set. |
| `synonyms.remove` | `typesense.api.synonyms.remove` | `destructive` | Delete a synonym set. |
| `synonyms.removeItem` | `typesense.api.synonyms.removeItem` | `destructive` | Delete one synonym item. |
| `synonyms.save` | `typesense.api.synonyms.save` | `destructive` | Create a synonym set or replace all its items. |
| `synonyms.saveItem` | `typesense.api.synonyms.saveItem` | `destructive` | Add one synonym item, or replace the one with this ID as a whole. Searches that use the set change at once. |

## Auth

On Typesense Cloud, open your cluster, click Generate API Keys and copy the admin key. The server address is the cluster host, such as `https://xyz.a1.typesense.net`. For your own server, use its HTTPS address and the key it started with. Version 30 or later.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/typesense

## License

Apache-2.0
