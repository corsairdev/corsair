# @corsair-dev/ensembl

Look up genes, transcripts, variants and sequences for humans and thousands of other species, and predict what a variant does.

## Install

```bash
pnpm add @corsair-dev/ensembl
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `coordinates.convertAssembly` | `ensembl.api.coordinates.convertAssembly` | `read` | Convert a place from one version of a genome to another, such as GRCh37 to GRCh38. Parts without a match in the other version are left out, so compare `original` with what you asked for. |
| `coordinates.fromCdna` | `ensembl.api.coordinates.fromCdna` | `read` | Convert positions in the transcript to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent. |
| `coordinates.fromCds` | `ensembl.api.coordinates.fromCds` | `read` | Convert positions in the coding part of a transcript to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent. |
| `coordinates.fromProtein` | `ensembl.api.coordinates.fromProtein` | `read` | Convert positions in a protein to positions in the genome, for human on GRCh38 unless assembly says GRCh37. A row with gap 1 is not a place in the genome: its numbers are the ones you sent. |
| `genes.findByReference` | `ensembl.api.genes.findByReference` | `read` | Find the Ensembl records linked to a name or to an ID of another database, such as a synonym, a RefSeq or a UniProt ID. |
| `genes.findBySymbol` | `ensembl.api.genes.findBySymbol` | `read` | Find a gene by its current official name in one species, such as TP53. For an older name or a synonym such as p53, use genes.findByReference. |
| `genes.findManyBySymbol` | `ensembl.api.genes.findManyBySymbol` | `read` | Find up to 1000 genes by their current official names in one species. `missing` holds the names that were not found: genes.findByReference finds synonyms. |
| `genes.getLatestVersion` | `ensembl.api.genes.getLatestVersion` | `read` | Read the latest version of an Ensembl ID, whether it is still in use, and what may replace it. |
| `genes.getLatestVersions` | `ensembl.api.genes.getLatestVersions` | `read` | Read the latest version of up to 1000 Ensembl IDs. `missing` holds the IDs that Ensembl does not know. |
| `genes.listPhenotypes` | `ensembl.api.genes.listPhenotypes` | `read` | List phenotypes and diseases linked to a gene, with the source of each link. |
| `genes.listReferences` | `ensembl.api.genes.listReferences` | `read` | List the records of other databases for a gene, transcript or protein, such as HGNC, UniProt or NCBI Gene. |
| `genes.lookup` | `ensembl.api.genes.lookup` | `read` | Read what an Ensembl ID stands for: gene, transcript, exon or protein, with its name, place and biotype. |
| `genes.lookupMany` | `ensembl.api.genes.lookupMany` | `read` | Read up to 1000 Ensembl IDs at once. `missing` holds the IDs that came back without a record. |
| `genes.searchReferences` | `ensembl.api.genes.searchReferences` | `read` | Read what other databases say about a gene name: their ID, description and synonyms. |
| `geneTrees.get` | `ensembl.api.geneTrees.get` | `read` | Read the family tree of a gene across species, by the ID of the tree. |
| `geneTrees.getByGene` | `ensembl.api.geneTrees.getByGene` | `read` | Read the family tree of a gene across species, by the ID of a gene in it. |
| `geneTrees.getBySymbol` | `ensembl.api.geneTrees.getBySymbol` | `read` | Read the family tree of a gene across species, by the name of a gene in it. |
| `homology.listByGene` | `ensembl.api.homology.listByGene` | `read` | List related genes in the same or in other species, by the ID of a gene. |
| `homology.listBySymbol` | `ensembl.api.homology.listBySymbol` | `read` | List related genes in the same or in other species, by the name of a gene. |
| `linkage.getPair` | `ensembl.api.linkage.getPair` | `read` | Read how strongly two variants are inherited together. An empty list does not mean that they are not linked. |
| `linkage.listAround` | `ensembl.api.linkage.listAround` | `read` | List variants that are inherited together with one variant in a population. An empty list does not mean that nothing is linked. |
| `linkage.listInRegion` | `ensembl.api.linkage.listInRegion` | `read` | List pairs of variants in a place in the genome that are inherited together. Human positions are on GRCh38 unless assembly says GRCh37. An empty list does not mean that nothing is linked. |
| `ontologies.findTerms` | `ensembl.api.ontologies.findTerms` | `read` | Find ontology terms by name. |
| `ontologies.getTerm` | `ensembl.api.ontologies.getTerm` | `read` | Read a term of an ontology such as GO, SO or EFO, with its definition and the terms around it. |
| `ontologies.listAncestors` | `ensembl.api.ontologies.listAncestors` | `read` | List all broader terms above an ontology term, up to the root. |
| `ontologies.listDescendants` | `ensembl.api.ontologies.listDescendants` | `read` | List all narrower terms below an ontology term, at every level. ontologies.getTerm has only the ones right below. |
| `phenotypes.listByAccession` | `ensembl.api.phenotypes.listByAccession` | `read` | List variants and genes linked to a phenotype or disease, by the ontology ID, such as EFO:0003900 or HP:0001943. |
| `phenotypes.listByTerm` | `ensembl.api.phenotypes.listByTerm` | `read` | List variants and genes linked to a phenotype or disease, by the name of a phenotype or disease. The whole name has to match, as Ensembl writes it: coffee finds nothing. ontologies.findTerms has names and IDs, and phenotypes.listByAccession takes an ID. A common disease can take longer than a minute. |
| `reference.getRelease` | `ensembl.api.reference.getRelease` | `read` | Read which Ensembl data release the service uses now. |
| `reference.listCompareMethods` | `ensembl.api.reference.listCompareMethods` | `read` | List the methods used to compare genomes and genes. |
| `reference.listConsequences` | `ensembl.api.reference.listConsequences` | `read` | List every effect that a variant can have, with its Sequence Ontology ID. |
| `reference.listSpeciesSets` | `ensembl.api.reference.listSpeciesSets` | `read` | List the groups of species that were compared with one method. |
| `regions.getAlignment` | `ensembl.api.regions.getAlignment` | `read` | Compare a place in the genome with other species: aligned sequences in blocks. Human positions are on GRCh38. |
| `regions.listFeatures` | `ensembl.api.regions.listFeatures` | `read` | List genes, transcripts, variants, regulatory elements and other features in a place in the genome. Human positions are on GRCh38 unless assembly says GRCh37. |
| `regions.listFeaturesAt` | `ensembl.api.regions.listFeaturesAt` | `read` | List features that overlap a gene, transcript or other Ensembl ID. |
| `regions.listPhenotypes` | `ensembl.api.regions.listPhenotypes` | `read` | List phenotypes and diseases linked to variants and genes in a place in the genome. Human positions are on GRCh38 unless assembly says GRCh37. |
| `regions.listProteinFeatures` | `ensembl.api.regions.listProteinFeatures` | `read` | List the domains and other features of a protein, or the variants in it. |
| `regulation.getBindingMatrix` | `ensembl.api.regulation.getBindingMatrix` | `read` | Read the binding matrix of a transcription factor: how often each base occurs at each position. |
| `regulation.listHaplotypes` | `ensembl.api.regulation.listHaplotypes` | `read` | List the versions of a transcript and its protein that occur in people, with their frequency. Slow for long transcripts. |
| `sequences.get` | `ensembl.api.sequences.get` | `read` | Read the sequence of a gene, transcript, exon or protein. |
| `sequences.getMany` | `ensembl.api.sequences.getMany` | `read` | Read the sequences of up to 50 IDs. `missing` holds the IDs without a sequence of this type. |
| `sequences.getRegion` | `ensembl.api.sequences.getRegion` | `read` | Read the DNA of a place in the genome, on the forward strand unless the region ends in :-1. sequences.get reads a gene on its own strand instead. Human positions are on GRCh38 unless assembly says GRCh37. `note` says when the end of the chromosome cut the sequence short. |
| `sequences.getRegions` | `ensembl.api.sequences.getRegions` | `read` | Read the DNA of up to 50 places in the genome of one species, on the forward strand unless a region ends in :-1. Human positions are on GRCh38 unless assembly says GRCh37. `missing` holds the places that do not exist, and `cut` the ones that go past the end of a chromosome. |
| `species.findGenomeByAssembly` | `ensembl.api.species.findGenomeByAssembly` | `read` | Find the genome with an INSDC assembly accession. |
| `species.findGenomesByTaxon` | `ensembl.api.species.findGenomesByTaxon` | `read` | Find genomes of a taxon and everything below it. |
| `species.getAssembly` | `ensembl.api.species.getAssembly` | `read` | Read the assembly of a species: its version, chromosomes and their lengths. |
| `species.getChromosome` | `ensembl.api.species.getChromosome` | `read` | Read one chromosome or other top-level sequence: length and other facts. |
| `species.getGenome` | `ensembl.api.species.getGenome` | `read` | Read about one genome: assembly, gene build, source and statistics. |
| `species.list` | `ensembl.api.species.list` | `read` | List the species in one division, with their names, taxon IDs and assemblies. |
| `species.listBiotypes` | `ensembl.api.species.listBiotypes` | `read` | List the biotypes of genes and transcripts in a species, such as protein_coding. |
| `species.listDatabases` | `ensembl.api.species.listDatabases` | `read` | List the outside databases that Ensembl links to for a species. |
| `species.listPopulations` | `ensembl.api.species.listPopulations` | `read` | List the populations with variant data for a species. |
| `species.listVariantSources` | `ensembl.api.species.listVariantSources` | `read` | List the sources of variants for a species, such as dbSNP and ClinVar. |
| `taxonomy.find` | `ensembl.api.taxonomy.find` | `read` | Find a taxon by a common name. |
| `taxonomy.get` | `ensembl.api.taxonomy.get` | `read` | Read a taxon: scientific and common names, parent and children. |
| `taxonomy.listAncestors` | `ensembl.api.taxonomy.listAncestors` | `read` | List the taxa above one, up to the root. |
| `variants.convertNames` | `ensembl.api.variants.convertNames` | `read` | Turn variant IDs, HGVS or SPDI names into every other name for the same variants. Up to 200 at a time. `missing` holds the names that could not be read. If none can be read, the call fails with the reason. Human positions are on GRCh38 unless assembly says GRCh37. |
| `variants.get` | `ensembl.api.variants.get` | `read` | Read a known variant: alleles, place, worst effect, frequency, clinical significance and synonyms. An rs ID that was merged into another comes back under the new one, with the old one in `synonyms`. Human positions are on GRCh38 unless assembly says GRCh37. |
| `variants.getMany` | `ensembl.api.variants.getMany` | `read` | Read up to 200 known variants of one species. An rs ID that was merged comes back under its new ID, and `renamed` says which. `missing` holds the IDs that Ensembl does not know. Human positions are on GRCh38 unless assembly says GRCh37. |
| `variants.listByPmcId` | `ensembl.api.variants.listByPmcId` | `read` | List the variants that a paper mentions, by its PubMed Central ID. |
| `variants.listByPubmedId` | `ensembl.api.variants.listByPubmedId` | `read` | List the variants that a paper mentions, by its PubMed ID. |
| `variants.predictByHgvs` | `ensembl.api.variants.predictByHgvs` | `read` | Predict what variants do to genes and proteins, from their HGVS names. Up to 200 at a time. `missing` holds the names that could not be read, or whose reference base is not the one in the genome. If no name can be used, the call fails with the reason. Human names with a chromosome are on GRCh38 unless assembly says GRCh37. |
| `variants.predictById` | `ensembl.api.variants.predictById` | `read` | Predict what known variants do to genes and proteins, from their IDs. Up to 200 at a time. `missing` holds the IDs that Ensembl does not know. If it knows none, the call fails. |
| `variants.predictByPosition` | `ensembl.api.variants.predictByPosition` | `read` | Predict what variants do to genes and proteins, from their place and alleles. Up to 200 at a time. Human positions are on GRCh38 unless assembly says GRCh37. `missing` holds the variants that could not be read. If none can be read, the call fails with the reason. The plugin compares the reference allele with the genome: `wrong_reference` holds the variants where it differs, which mostly means that the position is from the other assembly, and no effect is given for them. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ensembl

## License

Apache-2.0
