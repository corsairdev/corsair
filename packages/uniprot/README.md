# @corsair-dev/uniprot

Search proteins, their functions, sequences and versions, find related proteins and genomes, and translate IDs between biology databases.

## Install

```bash
pnpm add @corsair-dev/uniprot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automaticRules.get` | `uniprot.api.automaticRules.get` | `read` | Read one machine-made rule, with its conditions and what it adds. |
| `automaticRules.search` | `uniprot.api.automaticRules.search` | `read` | Search the rules made by machine learning (ARBA) that annotate unreviewed proteins. |
| `citations.get` | `uniprot.api.citations.get` | `read` | Read one publication. |
| `citations.search` | `uniprot.api.citations.search` | `read` | Search the publications that UniProt cites or links. |
| `clusters.get` | `uniprot.api.clusters.get` | `read` | Read one cluster of similar proteins, with its representative and the first members. Clusters are made anew with each release, so an old cluster ID may be gone: search with uniprot_id and the accession of a member. |
| `clusters.listMembers` | `uniprot.api.clusters.listMembers` | `read` | List every protein in a cluster. |
| `clusters.search` | `uniprot.api.clusters.search` | `read` | Search clusters of similar proteins (UniRef) at 100, 90 or 50 percent identity. |
| `databases.get` | `uniprot.api.databases.get` | `read` | Read one database that UniProt links to. |
| `databases.search` | `uniprot.api.databases.search` | `read` | Search the databases that UniProt links to. |
| `diseases.get` | `uniprot.api.diseases.get` | `read` | Read one disease, with links to OMIM and other databases. |
| `diseases.search` | `uniprot.api.diseases.search` | `read` | Search human diseases that involve proteins. |
| `fields.listReturn` | `uniprot.api.fields.listReturn` | `read` | List the names that fields takes, in groups. Large for proteins, so filter it in the script. |
| `fields.listSearch` | `uniprot.api.fields.listSearch` | `read` | List the fields a search can use, with examples. Large for proteins, so filter it in the script. |
| `genes.get` | `uniprot.api.genes.get` | `read` | Read the gene group of a protein: the main protein and the related ones. |
| `genes.listInProteome` | `uniprot.api.genes.listInProteome` | `read` | List the genes of a proteome, each with its proteins. |
| `genes.search` | `uniprot.api.genes.search` | `read` | Search the genes of reference proteomes, each with its main protein and the related ones. |
| `idMapping.listDatabases` | `uniprot.api.idMapping.listDatabases` | `read` | List the databases that IDs can be translated from and to. A pair works when the ruleId of the first names the second. |
| `idMapping.results` | `uniprot.api.idMapping.results` | `read` | Read the results of a finished ID mapping. failedIds holds the IDs without a match, also those that are misspelled or from another database than from. |
| `idMapping.run` | `uniprot.api.idMapping.run` | `read` | Start translating IDs from one database to another, such as gene names to UniProt or UniProt to PDB. Returns a jobId. Then read idMapping.status until it is FINISHED, and idMapping.results. |
| `idMapping.status` | `uniprot.api.idMapping.status` | `read` | Check whether an ID mapping is finished. |
| `keywords.get` | `uniprot.api.keywords.get` | `read` | Read one keyword, with the ones above and below it. |
| `keywords.search` | `uniprot.api.keywords.search` | `read` | Search the UniProt keywords for function, process, disease and more. |
| `locations.get` | `uniprot.api.locations.get` | `read` | Read one place in the cell, with the ones it belongs to. |
| `locations.search` | `uniprot.api.locations.search` | `read` | Search places in the cell where proteins are found. |
| `proteins.compareVersions` | `uniprot.api.proteins.compareVersions` | `read` | Compare two versions of a protein entry. Returns a diff and both texts. |
| `proteins.export` | `uniprot.api.proteins.export` | `read` | Search proteins and get the page as text: a table with the columns you name, sequences in FASTA, or a list of accessions. |
| `proteins.get` | `uniprot.api.proteins.get` | `read` | Read one protein: names, gene, organism, function, features, diseases, references, links to other databases and sequence. An entry that was split or deleted comes back with entryType Inactive, the reason, and for a split one the new accessions in mergeDemergeTo. sequence.length counts amino acids, and molWeight is in daltons. |
| `proteins.getFile` | `uniprot.api.proteins.getFile` | `read` | Download one protein as a FASTA, GFF or UniProt text file. An entry that was split or deleted has no file: proteins.get says why. |
| `proteins.getMany` | `uniprot.api.proteins.getMany` | `read` | Read up to 1,000 proteins by accession. It returns 25 at a time unless you set size: follow next_cursor to the last page before you look for missing ones. Accessions that were merged, split or deleted are missing from the reply, and total still counts them, so then compare the accessions and read the missing ones with proteins.get. |
| `proteins.getStatus` | `uniprot.api.proteins.getStatus` | `read` | Read what happened to an accession: which ones it replaced, what it was merged into, or when and why it was deleted. |
| `proteins.getVersion` | `uniprot.api.proteins.getVersion` | `read` | Download an earlier version of a protein entry. |
| `proteins.listPublications` | `uniprot.api.proteins.listPublications` | `read` | List the publications about a protein, with what each one was used for. |
| `proteins.listVersions` | `uniprot.api.proteins.listVersions` | `read` | List the versions of a protein entry, newest first, with the release and date of each. |
| `proteins.search` | `uniprot.api.proteins.search` | `read` | Search proteins by name, gene, organism, function, disease, sequence length and many more fields. A full entry is about 35 KB, so name the fields you need. |
| `proteomes.get` | `uniprot.api.proteomes.get` | `read` | Read one proteome: organism, genome assembly, chromosomes, number of proteins and completeness. |
| `proteomes.search` | `uniprot.api.proteomes.search` | `read` | Search the sets of proteins that whole genomes make. |
| `rules.get` | `uniprot.api.rules.get` | `read` | Read one expert rule, with its conditions and what it adds. |
| `rules.search` | `uniprot.api.rules.search` | `read` | Search the rules written by experts that annotate unreviewed proteins. |
| `sequences.get` | `uniprot.api.sequences.get` | `read` | Read one sequence with its length, checksum, domains and how many databases hold it. |
| `sequences.listDatabases` | `uniprot.api.sequences.listDatabases` | `read` | List the database entries that hold a sequence. |
| `sequences.search` | `uniprot.api.sequences.search` | `read` | Search every known protein sequence (UniParc), also those that are deleted or in other databases. |
| `taxonomy.get` | `uniprot.api.taxonomy.get` | `read` | Read one organism or group: names, rank, parents and number of proteins. |
| `taxonomy.search` | `uniprot.api.taxonomy.search` | `read` | Search organisms and groups of organisms. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/uniprot

## License

Apache-2.0
