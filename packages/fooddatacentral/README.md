# @corsair-dev/fooddatacentral

Search USDA FoodData Central and compare nutrient amounts, ingredient lists and serving sizes by FDC ID.

## Install

```bash
pnpm add @corsair-dev/fooddatacentral
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `foods.get` | `fooddatacentral.api.foods.get` | `read` | Read one food by FDC ID with optional nutrient filters. |
| `foods.getMany` | `fooddatacentral.api.foods.getMany` | `read` | Compare up to 20 foods in a single lookup. |
| `foods.list` | `fooddatacentral.api.foods.list` | `read` | Browse a page of abridged food records. |
| `foods.search` | `fooddatacentral.api.foods.search` | `read` | Search for foods by keyword, data type or brand owner. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fooddatacentral

## License

Apache-2.0
