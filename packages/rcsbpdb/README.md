# @corsair-dev/rcsbpdb

Search the Protein Data Bank by text, sequence, 3D shape or ligand, read structures, proteins and small molecules, and download their files.

## Install

```bash
pnpm add @corsair-dev/rcsbpdb
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assemblies.get` | `rcsbpdb.api.assemblies.get` | `read` | Read one biological assembly: how the chains come together, symmetry, size and buried surface. Weights are in kilodaltons, surfaces in square ångström. |
| `assemblies.getInterface` | `rcsbpdb.api.assemblies.getInterface` | `read` | Read one contact surface between two chains of an assembly. Areas are in square ångström. |
| `chains.get` | `rcsbpdb.api.chains.get` | `read` | Read one chain of a protein, DNA or RNA molecule: its place in the entry, annotations and ligands close to it. Distances are in ångström. |
| `data.query` | `rcsbpdb.api.data.query` | `read` | Read many records in one call with GraphQL, and only the fields you name. A mistake in the query comes back in errors, but an ID that is unknown, replaced or not released yet is just missing from the reply, so compare the IDs. Good for the IDs a search returned. The API only reads. |
| `data.schema` | `rcsbpdb.api.data.schema` | `read` | Read the JSON schema of one kind of record, with a description of every field. |
| `entries.get` | `rcsbpdb.api.entries.get` | `read` | Read one structure: title, method, resolution, dates, citation, authors and the numbers of its proteins, ligands and assemblies. proteins.get has the chains. Resolution and cell lengths are in ångström, molecular_weight is in kilodaltons. An entry that was replaced or is not released yet is not found here: holdings.getStatus tells. |
| `entries.getCitation` | `rcsbpdb.api.entries.getCitation` | `read` | Read the PubMed record of the main paper of a structure, with its abstract. |
| `files.getLigand` | `rcsbpdb.api.files.getLigand` | `read` | Download a small molecule as an SDF or CIF file. |
| `files.getSequences` | `rcsbpdb.api.files.getSequences` | `read` | Download the sequences of a structure as a FASTA file. |
| `files.getStructure` | `rcsbpdb.api.files.getStructure` | `read` | Download the coordinates of a structure as an mmCIF or PDB file. Very large structures have no PDB file. |
| `glycans.getCopy` | `rcsbpdb.api.glycans.getCopy` | `read` | Read one copy of a branched sugar (glycan) in a structure. For the sugar itself, use branched_entities in data.query. |
| `groups.getEntries` | `rcsbpdb.api.groups.getEntries` | `read` | Read a group of structures that were deposited together. |
| `groups.getMethod` | `rcsbpdb.api.groups.getMethod` | `read` | Read how a kind of group is made. |
| `groups.getProteins` | `rcsbpdb.api.groups.getProteins` | `read` | Read a group of the same or similar proteins across structures, by UniProt ID or by sequence cluster. |
| `holdings.getRemoved` | `rcsbpdb.api.holdings.getRemoved` | `read` | Read about a structure that was taken out of the archive, with the IDs that replaced it, if any. |
| `holdings.getStatus` | `rcsbpdb.api.holdings.getStatus` | `read` | Check whether one PDB ID is current, unreleased or removed. For a removed one, id_code_replaced_by_latest names the current entry. Without it, nothing replaced the entry. RCSB also answers CURRENT for an ID that never existed, but then without an update_id. |
| `holdings.getUnreleased` | `rcsbpdb.api.holdings.getUnreleased` | `read` | Read what is public about a structure that is not released yet: title, authors, status and hold date. |
| `holdings.listIds` | `rcsbpdb.api.holdings.listIds` | `read` | List every ID of one kind. The list of current structures holds more than 250,000 IDs, so count or filter it in the script. |
| `holdings.status` | `rcsbpdb.api.holdings.status` | `read` | Check which PDB IDs are current, unreleased or removed. RCSB also answers CURRENT for an ID that never existed, but then without an update_id. |
| `ligands.get` | `rcsbpdb.api.ligands.get` | `read` | Read one small molecule or building block by its code: name, formula, weight, SMILES, InChI, synonyms and drug targets. formula_weight is in daltons here, but in kilodaltons in ligands.getInEntry. For an obsolete code, pdbx_replaced_by names the new one. |
| `ligands.getCopy` | `rcsbpdb.api.ligands.getCopy` | `read` | Read one copy of a small molecule in a structure: how well it fits the data and which residues are close. Distances are in ångström. |
| `ligands.getDrugbank` | `rcsbpdb.api.ligands.getDrugbank` | `read` | Read what DrugBank says about a small molecule: indication, mechanism, categories and targets. Name DrugBank as the source of these texts. |
| `ligands.getInEntry` | `rcsbpdb.api.ligands.getInEntry` | `read` | Read a small molecule as it is in one structure. formula_weight is in kilodaltons. |
| `ligands.searchByFormula` | `rcsbpdb.api.ligands.searchByFormula` | `read` | Find small molecules by formula. Returns ligand codes for ligands.get. |
| `ligands.searchByStructure` | `rcsbpdb.api.ligands.searchByStructure` | `read` | Find small molecules by a SMILES or InChI text. Returns ligand codes such as AIN for ligands.get. |
| `proteins.get` | `rcsbpdb.api.proteins.get` | `read` | Read one protein, DNA or RNA molecule of a structure: sequence, name, organism, mutations and similar sequences. formula_weight is in kilodaltons. |
| `proteins.getUniprot` | `rcsbpdb.api.proteins.getUniprot` | `read` | Read the UniProt records that match one protein of a structure. |
| `search.attributes` | `rcsbpdb.api.search.attributes` | `read` | List every attribute that can be searched, as a JSON schema with descriptions and the operators each one takes. The reply is large, so filter it in the script. |
| `search.query` | `rcsbpdb.api.search.query` | `read` | Run any query of the RCSB search API, for what the other searches lack: nested groups, facets, grouping and counts. |
| `search.suggest` | `rcsbpdb.api.search.suggest` | `read` | Complete the start of a word with terms that are in the archive, grouped by attribute. Matches are marked with <em>. |
| `search.unreleased` | `rcsbpdb.api.search.unreleased` | `read` | Search structures that are deposited but not public yet, by the words of their title. |
| `structures.search` | `rcsbpdb.api.structures.search` | `read` | Search structures by words, by attributes, or both. Every filter has to match. Returns IDs with a score, not the records. |
| `structures.searchByMotif` | `rcsbpdb.api.structures.searchByMotif` | `read` | Find sequences that hold a short pattern, such as a zinc finger. |
| `structures.searchByResidues` | `rcsbpdb.api.structures.searchByResidues` | `read` | Find structures that hold the same small arrangement of residues, such as an active site. |
| `structures.searchBySequence` | `rcsbpdb.api.structures.searchBySequence` | `read` | Find proteins, DNA or RNA in the archive with a similar sequence (MMseqs2). |
| `structures.searchByShape` | `rcsbpdb.api.structures.searchByShape` | `read` | Find structures with a similar 3D shape to an assembly or a chain that is in the archive. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rcsbpdb

## License

Apache-2.0
