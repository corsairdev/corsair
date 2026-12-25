# @corsair-dev/gbif

Search billions of records of plants, animals and fungi: where and when a species was seen, its names and classification, and the datasets behind it.

## Install

```bash
pnpm add @corsair-dev/gbif
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checklists.get` | `gbif.api.checklists.get` | `read` | Read one list of names: edition, date, DOI and size. |
| `checklists.getMetrics` | `gbif.api.checklists.getMetrics` | `read` | Count the names in a list by rank, status and kind. |
| `checklists.list` | `gbif.api.checklists.list` | `read` | List the lists of names that the taxa operations can use. |
| `collections.get` | `gbif.api.collections.get` | `read` | Read one collection. deleted means that it is gone, and replacedBy names the one that took its place. |
| `collections.search` | `gbif.api.collections.search` | `read` | Search collections of specimens, such as a herbarium. |
| `datasets.findByDoi` | `gbif.api.datasets.findByDoi` | `read` | Find the datasets that have a DOI. |
| `datasets.get` | `gbif.api.datasets.get` | `read` | Read one dataset: title, description, citation, licence, contacts and what it covers. Cite this when you use its records. deleted means that it is gone from GBIF, and duplicateOfDatasetKey names the dataset that replaced it. |
| `datasets.getMetadataFile` | `gbif.api.datasets.getMetadataFile` | `read` | Download the full description of a dataset as an EML (XML) file. |
| `datasets.listDownloads` | `gbif.api.datasets.listDownloads` | `read` | List the downloads that held records of a dataset. |
| `datasets.search` | `gbif.api.datasets.search` | `read` | Search datasets by words, kind, country, publisher or licence. |
| `downloads.get` | `gbif.api.downloads.get` | `read` | Read a download that someone made on gbif.org: its filters, status, size in bytes, licence, DOI to cite and link to the file. The file may be deleted after eraseAfter. |
| `downloads.listDatasets` | `gbif.api.downloads.listDatasets` | `read` | List the datasets in a download, with the number of records from each. |
| `institutions.get` | `gbif.api.institutions.get` | `read` | Read one institution. deleted means that it is gone, replacedBy names the one that took its place, and convertedToCollection the collection it became. |
| `institutions.search` | `gbif.api.institutions.search` | `read` | Search museums, herbaria and other institutions that keep specimens. |
| `literature.search` | `gbif.api.literature.search` | `read` | Search scientific papers that use or mention GBIF data. |
| `networks.get` | `gbif.api.networks.get` | `read` | Read one network. deleted means that it is gone from GBIF. |
| `networks.listDatasets` | `gbif.api.networks.listDatasets` | `read` | List the datasets in a network. |
| `networks.search` | `gbif.api.networks.search` | `read` | Search the networks that group datasets by theme, such as ocean life. |
| `nodes.getByCountry` | `gbif.api.nodes.getByCountry` | `read` | Read the GBIF office of a country. |
| `nodes.search` | `gbif.api.nodes.search` | `read` | Search the national and thematic GBIF offices. |
| `occurrences.countBy` | `gbif.api.occurrences.countBy` | `read` | Count records by one field, such as year, country or species. Takes the same filters as occurrences.search and returns the most frequent values first. As there, records that say a species was not found are left out unless status asks for them. |
| `occurrences.get` | `gbif.api.occurrences.get` | `read` | Read one record: species, place, date, who recorded it, pictures, licence and quality issues. |
| `occurrences.getVerbatim` | `gbif.api.occurrences.getVerbatim` | `read` | Read a record as the publisher wrote it, before GBIF interpreted it. |
| `occurrences.listRelated` | `gbif.api.occurrences.listRelated` | `read` | List records that may be of the same specimen or sighting, such as duplicates in other collections. GBIF calls this experimental. An empty list only means that GBIF found no likely match. |
| `occurrences.search` | `gbif.api.occurrences.search` | `read` | Search records of where and when plants, animals and fungi were seen or collected. Every filter has to match, and values in one list are alternatives. Goes up to 100,000 records. elevation and depth are in metres, coordinateUncertaintyInMeters says how exact the place is. |
| `occurrences.suggestValues` | `gbif.api.occurrences.suggestValues` | `read` | Complete the start of a value that is used in records, such as the name of a collector or an institution code. |
| `publishers.get` | `gbif.api.publishers.get` | `read` | Read one publisher. deleted means that it is gone from GBIF. |
| `publishers.listDatasets` | `gbif.api.publishers.listDatasets` | `read` | List the datasets of a publisher. |
| `publishers.search` | `gbif.api.publishers.search` | `read` | Search the museums, universities and other organizations that publish data. |
| `reference.listCountries` | `gbif.api.reference.listCountries` | `read` | List the countries with their codes and GBIF region. |
| `reference.listNames` | `gbif.api.reference.listNames` | `read` | List the names of the fixed lists that GBIF uses, such as BasisOfRecord or Continent. |
| `reference.listValues` | `gbif.api.reference.listValues` | `read` | List the values in one fixed list. |
| `regions.findByPoint` | `gbif.api.regions.findByPoint` | `read` | Find the country, region and sea at a point. distance is in degrees: 0 means that the point lies inside, more means only close by. |
| `regions.get` | `gbif.api.regions.get` | `read` | Read one region and the ones it lies in. |
| `regions.listInside` | `gbif.api.regions.listInside` | `read` | List the regions inside one. |
| `regions.search` | `gbif.api.regions.search` | `read` | Search countries, provinces and districts by name, for their region ID (GADM). |
| `taxa.countSpecies` | `gbif.api.taxa.countSpecies` | `read` | Count the species below a family or a higher taxon, by the next major rank. |
| `taxa.get` | `gbif.api.taxa.get` | `read` | Read one taxon: name, author, rank, status and parent. For a synonym, acceptedNameUsageID is the key of the accepted taxon. |
| `taxa.getClassification` | `gbif.api.taxa.getClassification` | `read` | List the taxa above one, from the top down. |
| `taxa.getInfo` | `gbif.api.taxa.getInfo` | `read` | Read everything about one taxon: synonyms, common names, places, pictures, references, threat status and measurements. |
| `taxa.listChildren` | `gbif.api.taxa.listChildren` | `read` | List the taxa right below one. |
| `taxa.listRelated` | `gbif.api.taxa.listRelated` | `read` | List the same taxon in other lists of names. |
| `taxa.listRoots` | `gbif.api.taxa.listRoots` | `read` | List the taxa at the top of a list of names. |
| `taxa.match` | `gbif.api.taxa.match` | `read` | Find the taxon for a scientific name, also when the spelling is a little off. Read diagnostics.matchType first: HIGHERRANK means that the key is only that of a wider group, such as the genus, because the name is not known or fits more than one taxon. Giving genus or family can settle it. NONE means no key. When synonym is true, use acceptedUsage.key, because the key of a synonym finds almost no records. diagnostics.confidence is in percent. |
| `taxa.parseName` | `gbif.api.taxa.parseName` | `read` | Split a scientific name into genus, species, author and year. |
| `taxa.search` | `gbif.api.taxa.search` | `read` | Search taxa by scientific name, common name or author. |
| `taxa.suggest` | `gbif.api.taxa.suggest` | `read` | Complete the start of a scientific name. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gbif

## License

Apache-2.0
