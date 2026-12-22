# @corsair-dev/pdfblocks

Merge PDFs and extract, remove, reverse or rotate pages with PDF Blocks.

## Install

```bash
pnpm add @corsair-dev/pdfblocks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.merge` | `pdfblocks.api.documents.merge` | `destructive` | Combine PDFs in the supplied order using repeated file parts. |
| `pages.extract` | `pdfblocks.api.pages.extract` | `destructive` | Extract selected pages to a new PDF in document order. |
| `pages.remove` | `pdfblocks.api.pages.remove` | `destructive` | Remove selected pages from a copy. Leave at least one page. |
| `pages.reverse` | `pdfblocks.api.pages.reverse` | `destructive` | Reverse the page order of a PDF. |
| `pages.rotate` | `pdfblocks.api.pages.rotate` | `destructive` | Rotate selected pages in degrees. Positive angles turn clockwise. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pdfblocks

## License

Apache-2.0
