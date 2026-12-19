# @corsair-dev/musicbrainz

Search music metadata, match recordings and works by standard identifiers and browse related artists, releases, credits and public collections.

## Install

```bash
pnpm add @corsair-dev/musicbrainz
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.search` | `musicbrainz.api.annotations.search` | `read` | Search annotations with a text or fielded Lucene query. |
| `areas.browse` | `musicbrainz.api.areas.browse` | `read` | Browse areas linked to a single related entity. Choose its type in by and its ID in mbid. |
| `areas.get` | `musicbrainz.api.areas.get` | `read` | Look up a area by MusicBrainz ID. |
| `areas.search` | `musicbrainz.api.areas.search` | `read` | Search areas with a text or fielded Lucene query. |
| `artists.browse` | `musicbrainz.api.artists.browse` | `read` | Browse artists linked to a single related entity. Choose its type in by and its ID in mbid. |
| `artists.get` | `musicbrainz.api.artists.get` | `read` | Look up a artist by MusicBrainz ID. |
| `artists.search` | `musicbrainz.api.artists.search` | `read` | Search artists with a text or fielded Lucene query. |
| `cdStubs.search` | `musicbrainz.api.cdStubs.search` | `read` | Search cdstubs with a text or fielded Lucene query. |
| `codes.disc` | `musicbrainz.api.codes.disc` | `read` | Match a MusicBrainz disc ID to releases. Exclude user-submitted CD stubs. |
| `codes.isrc` | `musicbrainz.api.codes.isrc` | `read` | Find recordings by International Standard Recording Code. |
| `codes.iswc` | `musicbrainz.api.codes.iswc` | `read` | Find works by International Standard Musical Work Code. |
| `collections.browse` | `musicbrainz.api.collections.browse` | `read` | Browse collections linked to a single related entity. Choose its type in by and its ID in mbid. |
| `collections.byEditor` | `musicbrainz.api.collections.byEditor` | `read` | Find a MusicBrainz editor’s public collections. |
| `collections.get` | `musicbrainz.api.collections.get` | `read` | Look up a collection by MusicBrainz ID. |
| `events.browse` | `musicbrainz.api.events.browse` | `read` | Browse events linked to a single related entity. Choose its type in by and its ID in mbid. |
| `events.get` | `musicbrainz.api.events.get` | `read` | Look up a event by MusicBrainz ID. |
| `events.search` | `musicbrainz.api.events.search` | `read` | Search events with a text or fielded Lucene query. |
| `genres.get` | `musicbrainz.api.genres.get` | `read` | Look up a genre by MusicBrainz ID. |
| `genres.list` | `musicbrainz.api.genres.list` | `read` | List genres alphabetically by name. |
| `instruments.browse` | `musicbrainz.api.instruments.browse` | `read` | Browse instruments linked to a single related entity. Choose its type in by and its ID in mbid. |
| `instruments.get` | `musicbrainz.api.instruments.get` | `read` | Look up a instrument by MusicBrainz ID. |
| `instruments.search` | `musicbrainz.api.instruments.search` | `read` | Search instruments with a text or fielded Lucene query. |
| `labels.browse` | `musicbrainz.api.labels.browse` | `read` | Browse labels linked to a single related entity. Choose its type in by and its ID in mbid. |
| `labels.get` | `musicbrainz.api.labels.get` | `read` | Look up a label by MusicBrainz ID. |
| `labels.search` | `musicbrainz.api.labels.search` | `read` | Search labels with a text or fielded Lucene query. |
| `places.browse` | `musicbrainz.api.places.browse` | `read` | Browse places linked to a single related entity. Choose its type in by and its ID in mbid. |
| `places.get` | `musicbrainz.api.places.get` | `read` | Look up a place by MusicBrainz ID. |
| `places.search` | `musicbrainz.api.places.search` | `read` | Search places with a text or fielded Lucene query. |
| `recordings.browse` | `musicbrainz.api.recordings.browse` | `read` | Browse recordings linked to a single related entity. Choose its type in by and its ID in mbid. |
| `recordings.get` | `musicbrainz.api.recordings.get` | `read` | Look up a recording by MusicBrainz ID. |
| `recordings.search` | `musicbrainz.api.recordings.search` | `read` | Search recordings with a text or fielded Lucene query. |
| `releaseGroups.browse` | `musicbrainz.api.releaseGroups.browse` | `read` | Browse release groups linked to a single related entity. Choose its type in by and its ID in mbid. |
| `releaseGroups.get` | `musicbrainz.api.releaseGroups.get` | `read` | Look up a release group by MusicBrainz ID. |
| `releaseGroups.search` | `musicbrainz.api.releaseGroups.search` | `read` | Search release groups with a text or fielded Lucene query. |
| `releases.browse` | `musicbrainz.api.releases.browse` | `read` | Browse releases linked to a single related entity. Choose its type in by and its ID in mbid. |
| `releases.get` | `musicbrainz.api.releases.get` | `read` | Look up a release by MusicBrainz ID. |
| `releases.search` | `musicbrainz.api.releases.search` | `read` | Search releases with a text or fielded Lucene query. |
| `series.browse` | `musicbrainz.api.series.browse` | `read` | Browse series linked to a single related entity. Choose its type in by and its ID in mbid. |
| `series.get` | `musicbrainz.api.series.get` | `read` | Look up a series by MusicBrainz ID. |
| `series.search` | `musicbrainz.api.series.search` | `read` | Search series with a text or fielded Lucene query. |
| `tags.search` | `musicbrainz.api.tags.search` | `read` | Search tags with a text or fielded Lucene query. |
| `urls.byResource` | `musicbrainz.api.urls.byResource` | `read` | Look up a public HTTP or HTTPS URL as a MusicBrainz entity. |
| `urls.get` | `musicbrainz.api.urls.get` | `read` | Look up a url by MusicBrainz ID. |
| `urls.lookupMany` | `musicbrainz.api.urls.lookupMany` | `read` | Resolve multiple resource URLs. Unknown URLs are omitted. |
| `urls.search` | `musicbrainz.api.urls.search` | `read` | Search urls with a text or fielded Lucene query. |
| `works.browse` | `musicbrainz.api.works.browse` | `read` | Browse works linked to a single related entity. Choose its type in by and its ID in mbid. |
| `works.get` | `musicbrainz.api.works.get` | `read` | Look up a work by MusicBrainz ID. |
| `works.search` | `musicbrainz.api.works.search` | `read` | Search works with a text or fielded Lucene query. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/musicbrainz

## License

Apache-2.0
