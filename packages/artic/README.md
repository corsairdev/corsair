# @corsair-dev/artic

Search the collection of the Art Institute of Chicago: artworks, artists, exhibitions, galleries and images.

## Install

```bash
pnpm add @corsair-dev/artic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `artists.get` | `artic.api.artists.get` | `read` | Read one artist. |
| `artists.list` | `artic.api.artists.list` | `read` | List artists, makers and cultures, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `artists.search` | `artic.api.artists.search` | `read` | Search artists, makers and cultures. |
| `artworks.get` | `artic.api.artworks.get` | `read` | Read one artwork. It has everything the museum publishes about it: history, provenance, artists, styles and image. |
| `artworks.getManifest` | `artic.api.artworks.getManifest` | `read` | Read the IIIF manifest of an artwork, which image viewers open. |
| `artworks.list` | `artic.api.artworks.list` | `read` | List artworks, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `artworks.search` | `artic.api.artworks.search` | `read` | Search artworks by words and filters. Plain words only sort the works and leave none out: `total` counts every work that the filters allow, and later results may not have the words at all. Words in quotes have to be there, and with `sort` at least one of the words. So do not report total as the number of works found, check the titles, and use the filters to narrow the list. |
| `categories.get` | `artic.api.categories.get` | `read` | Read one category. |
| `categories.list` | `artic.api.categories.list` | `read` | List categories, such as styles, subjects, materials and departments, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `categories.search` | `artic.api.categories.search` | `read` | Search categories, such as styles, subjects, materials and departments. |
| `exhibitions.get` | `artic.api.exhibitions.get` | `read` | Read one exhibition. |
| `exhibitions.list` | `artic.api.exhibitions.list` | `read` | List exhibitions since 1883, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `exhibitions.search` | `artic.api.exhibitions.search` | `read` | Search exhibitions since 1883 by words and filters. Plain words only sort them and leave none out: `total` counts every exhibition that the filters allow, and later results may not have the words at all. Words in quotes have to be there. |
| `galleries.get` | `artic.api.galleries.get` | `read` | Read one gallery. |
| `galleries.list` | `artic.api.galleries.list` | `read` | List galleries in the museum, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `galleries.search` | `artic.api.galleries.search` | `read` | Search galleries in the museum. |
| `images.get` | `artic.api.images.get` | `read` | Read one image. An image does not say whether it is free to use, so read is_public_domain and copyright_notice of its artwork first. |
| `images.list` | `artic.api.images.list` | `read` | List images of artworks, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. An image does not say whether it is free to use, so read is_public_domain and copyright_notice of its artwork first. |
| `images.search` | `artic.api.images.search` | `read` | Search images of artworks by their own title and text, which many leave empty. An empty list does not mean that the museum has no such image: search artworks and use image_id. An image does not say whether it is free to use, so read is_public_domain and copyright_notice of its artwork first. |
| `places.get` | `artic.api.places.get` | `read` | Read one place. |
| `places.list` | `artic.api.places.list` | `read` | List places that artworks come from, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `places.search` | `artic.api.places.search` | `read` | Search places that artworks come from. |
| `reference.list` | `artic.api.reference.list` | `read` | List the terms the museum uses, such as kinds of artwork or roles of artists. |
| `sounds.get` | `artic.api.sounds.get` | `read` | Read one sound. |
| `sounds.list` | `artic.api.sounds.list` | `read` | List audio recordings about artworks, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `sounds.search` | `artic.api.sounds.search` | `read` | Search audio recordings about artworks. |
| `texts.get` | `artic.api.texts.get` | `read` | Read one text. |
| `texts.list` | `artic.api.texts.list` | `read` | List texts about artworks, the last changed first, or read several by ID. `missing` names the IDs that the museum does not have. |
| `texts.search` | `artic.api.texts.search` | `read` | Search texts about artworks. |

## Auth

No account is needed. Add a name for your project and your contact email address, which the museum asks of every caller.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/artic

## License

Apache-2.0
