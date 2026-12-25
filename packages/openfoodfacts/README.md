# @corsair-dev/openfoodfacts

Look up food products by barcode, search them by brand, category, ingredient or nutrition, and read their Nutri-Score, allergens and additives.

## Install

```bash
pnpm add @corsair-dev/openfoodfacts
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attributes.list` | `openfoodfacts.api.attributes.list` | `read` | List the qualities a product is rated on, such as Nutri-Score, salt, additives or allergens. |
| `attributes.listWeights` | `openfoodfacts.api.attributes.listWeights` | `read` | List how much a quality can count when products are ranked for one person, from not important to mandatory. |
| `countries.list` | `openfoodfacts.api.countries.list` | `read` | List the countries with their two-letter codes. An empty reply to text means that no name in the language of lc contains it. |
| `nutrients.list` | `openfoodfacts.api.nutrients.list` | `read` | List the nutrients with their IDs, names and units. The IDs work in the nutrients filter of products.search, where weights are always in grams. unit is the one used on packs. |
| `panels.listSources` | `openfoodfacts.api.panels.listSources` | `read` | List the outside services that add their own panels to products. |
| `products.get` | `openfoodfacts.api.products.get` | `read` | Read one product by its barcode: name, brand, ingredients, allergens, nutrition and scores. When you ask for allergens_tags, traces_tags or additives_tags, an empty or missing one means that none is recorded, not that there is none. A field you did not ask for is left out too. In nutrition, aggregated_set is for 100 g or 100 ml, with the unit at each amount. The input_sets are what was entered, each for the amount in its own per, which can be a serving. The source estimate means worked out from the ingredients. In nutriscore_score lower is better. |
| `products.search` | `openfoodfacts.api.products.search` | `read` | Search products by words in the name or brand, and by category, brand, label, country, ingredient, allergen, score or nutrition. It covers foods only, and only what people entered: a product without the information you filter by is missing from the results, unless you leave something out. An empty reply has a note with what to check. |
| `tags.getPanels` | `openfoodfacts.api.tags.getPanels` | `read` | Read what Open Food Facts explains about one additive, category or packager code, such as what E330 is and whether it is vegan. A tag that does not exist gives the same reply as one without a text: no knowledge_panels. Check it with taxonomies.findTags. |
| `taxonomies.findTags` | `openfoodfacts.api.taxonomies.findTags` | `read` | Turn names in one language into the tag IDs that products.search takes, such as petits pois into en:garden-peas. exists_in_taxonomy false means that the list does not have the name, so the tag is only your text. |
| `taxonomies.suggest` | `openfoodfacts.api.taxonomies.suggest` | `read` | Find the names in one of the lists, such as categories or labels, that contain a text. A synonym counts too, so a name can come back that does not contain it: tart with lc fr finds Flammekueches, also called Tarte flambée. get_synonyms shows which one matched. It looks in the language of lc only, English without it: fraise finds nothing without lc fr. |
| `taxonomies.translateTags` | `openfoodfacts.api.taxonomies.translateTags` | `read` | Turn tag IDs into names in one language, such as en:garden-peas into petits pois. A tag that the list does not have comes back as its own text. |

## Auth

No account is needed. Add your own email address, which Open Food Facts asks of every caller.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openfoodfacts

## License

Apache-2.0
