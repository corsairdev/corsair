# @corsair-dev/europepmc

Search biomedical papers, preprints and patents, and read their abstracts, full text, citations and linked data.

## Install

```bash
pnpm add @corsair-dev/europepmc
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.findByEntity` | `europepmc.api.annotations.findByEntity` | `read` | Find papers that mention a gene, disease, chemical or other thing, with the words around each mention. A common name can take half a minute. |
| `annotations.findByRelationship` | `europepmc.api.annotations.findByRelationship` | `read` | Find papers that state a relationship between two things, such as a gene and a disease. |
| `annotations.list` | `europepmc.api.annotations.list` | `read` | List the genes, diseases, chemicals, organisms and other things that text mining found in up to 8 papers, each with the words around it. `missing` names the papers without any: they do not exist, or text mining did not cover them. |
| `articles.checkStatus` | `europepmc.api.articles.checkStatus` | `read` | Check up to 1000 records for changes after publication: retractions, newer versions, and preprints that were published in a journal. `articlesNotFound` holds the records that do not exist. A retracted paper has the status RETRACTED. The notice about it is a record of its own without a status. |
| `articles.count` | `europepmc.api.articles.count` | `read` | Count the records that match a search, by source, publication type and subset. |
| `articles.get` | `europepmc.api.articles.get` | `read` | Read one record in full: abstract, authors with affiliations, journal, grants, MeSH terms, licence, and links to the full text. |
| `articles.getBook` | `europepmc.api.articles.getBook` | `read` | Download an open access book chapter or report as an XML file. |
| `articles.getFullText` | `europepmc.api.articles.getFullText` | `read` | Download the full text of an open access paper as a JATS XML file. Papers with isOpenAccess Y in articles.search have one. |
| `articles.listCitations` | `europepmc.api.articles.listCitations` | `read` | List the papers that cite one, as far as Europe PMC knows them. `hitCount` is the total. |
| `articles.listDataLinks` | `europepmc.api.articles.listDataLinks` | `read` | List data and records linked to a paper: clinical trials, protein structures, sequences, press releases and more. Without a category it returns every category that has links. Dates in the reply are written DD-MM-YYYY. |
| `articles.listExternalLinks` | `europepmc.api.articles.listExternalLinks` | `read` | List links that outside providers added to a paper, such as Altmetric or a university repository. The reply counts them by provider. |
| `articles.listReferences` | `europepmc.api.articles.listReferences` | `read` | List the works that a paper cites. `match` says whether each is in Europe PMC. |
| `articles.listReviews` | `europepmc.api.articles.listReviews` | `read` | List peer reviews and other evaluations of a preprint. Find reviewed preprints with HAS_VERSION_EVALUATIONS:Y in articles.search. |
| `articles.search` | `europepmc.api.articles.search` | `read` | Search papers, preprints, patents and theses. `hitCount` is the total, and a page without nextCursorMark is the last. |
| `grants.search` | `europepmc.api.grants.search` | `read` | Search grants of the funders behind Europe PMC, such as Wellcome, the ERC and the UK research councils: title, abstract, investigator, institution, amount and dates. `HitCount` is the total. |
| `reference.listFields` | `europepmc.api.reference.listFields` | `read` | List every field that a search query can use, such as AUTH, TITLE or FIRST_PDATE. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/europepmc

## License

Apache-2.0
