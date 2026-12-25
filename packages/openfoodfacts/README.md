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
| `countries.list` | `openfoodfacts.api.countries.list` | `read` | List the countries with their two-letter codes. |
| `nutrients.list` | `openfoodfacts.api.nutrients.list` | `read` | List the nutrients with their IDs, names and units. The IDs work in the nutrients filter of products.search. |
| `panels.listSources` | `openfoodfacts.api.panels.listSources` | `read` | List the outside services that add their own panels to products. |
| `products.get` | `openfoodfacts.api.products.get` | `read` | Read one product by its barcode: name, brand, ingredients, allergens, nutrition and scores. |
| `products.search` | `openfoodfacts.api.products.search` | `read` | Search products by words in the name or brand, and by category, brand, label, country, ingredient, allergen, score or nutrition. |
| `tags.getPanels` | `openfoodfacts.api.tags.getPanels` | `read` | Read what Open Food Facts explains about one additive, category or packager code, such as what E330 is and whether it is vegan. |
| `taxonomies.findTags` | `openfoodfacts.api.taxonomies.findTags` | `read` | Turn names in one language into the tag IDs that products.search takes, such as petits pois into en:garden-peas. |
| `taxonomies.suggest` | `openfoodfacts.api.taxonomies.suggest` | `read` | Find the names in one of the lists, such as categories or labels, that contain a text. |
| `taxonomies.translateTags` | `openfoodfacts.api.taxonomies.translateTags` | `read` | Turn tag IDs into names in one language, such as en:garden-peas into petits pois. |

## Auth

No account is needed. Add your own email address, which Open Food Facts asks of every caller.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openfoodfacts

## License

Apache-2.0
