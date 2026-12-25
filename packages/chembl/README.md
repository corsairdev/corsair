# @corsair-dev/chembl

Look up drugs and drug-like molecules: what they bind, how strongly, what they treat, and the papers behind it.

## Install

```bash
pnpm add @corsair-dev/chembl
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.get` | `chembl.api.activities.get` | `read` | Read one measurement. |
| `activities.list` | `chembl.api.activities.list` | `read` | List measured effects of molecules on targets, such as IC50 or Ki, with units and the paper. Name a molecule, target, assay or paper, because there are 24 million. Compare standard_value with standard_units, not value and units, which are as the paper wrote them. standard_relation > means weaker than the value, and data_validity_comment warns of doubtful values. Sorting by -standard_value puts records without a value first. |
| `assays.get` | `chembl.api.assays.get` | `read` | Read one assay: description, target, organism, cell line and confidence. |
| `assays.list` | `chembl.api.assays.list` | `read` | List assays, the experiments behind the measurements. |
| `assays.listClasses` | `chembl.api.assays.listClasses` | `read` | List the classes of assays on whole animals, by disease and model. |
| `assays.search` | `chembl.api.assays.search` | `read` | Search assays by their description. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read. |
| `cellLines.get` | `chembl.api.cellLines.get` | `read` | Read one cell line. |
| `cellLines.list` | `chembl.api.cellLines.list` | `read` | List cell lines used in assays. |
| `documents.get` | `chembl.api.documents.get` | `read` | Read one paper, patent or data set. |
| `documents.list` | `chembl.api.documents.list` | `read` | List papers, patents and data sets that match filters. |
| `documents.listSimilar` | `chembl.api.documents.listSimilar` | `read` | List papers that tested similar molecules or the same targets as one. ChEMBL stores each pair once, so the other paper is in document_1_chembl_id or in document_2_chembl_id. tid_tani compares the targets and mol_tani the molecules, 1 is the same. |
| `documents.search` | `chembl.api.documents.search` | `read` | Search papers, patents and data sets by title or abstract. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read. |
| `drugs.get` | `chembl.api.drugs.get` | `read` | Read one drug. |
| `drugs.list` | `chembl.api.drugs.list` | `read` | List drugs and clinical candidates, with approval year, routes, ATC codes and patents. Give max_phase or approved_from, because without a filter ChEMBL lists every molecule here. |
| `drugs.listAtcClasses` | `chembl.api.drugs.listAtcClasses` | `read` | List classes of the ATC system for drugs, from the organ down to the substance. |
| `drugs.listIndications` | `chembl.api.drugs.listIndications` | `read` | List the diseases that drugs treat or were tried for, with the phase reached for each. |
| `drugs.listMechanisms` | `chembl.api.drugs.listMechanisms` | `read` | List how drugs work: the target and whether they block or activate it. |
| `drugs.listMetabolism` | `chembl.api.drugs.listMetabolism` | `read` | List how the body changes drugs: each step, its product and the enzyme. |
| `drugs.listWarnings` | `chembl.api.drugs.listWarnings` | `read` | List safety warnings and withdrawals of drugs, with country, year and reason. |
| `molecules.findBySubstructure` | `chembl.api.molecules.findBySubstructure` | `read` | Find molecules that contain a structure. The search stops at 30000: a total of 30000 means at least that many, and the rest cannot be read. A more specific structure finds fewer. |
| `molecules.findSimilar` | `chembl.api.molecules.findSimilar` | `read` | Find molecules with a similar structure. |
| `molecules.get` | `chembl.api.molecules.get` | `read` | Read one molecule: names, structure, properties, phase, approval year, ATC codes and warnings. |
| `molecules.getImage` | `chembl.api.molecules.getImage` | `read` | Draw the structure of a molecule as an SVG picture. |
| `molecules.list` | `chembl.api.molecules.list` | `read` | List molecules that match filters, such as phase, type or weight. For a name, use molecules.search. |
| `molecules.listForms` | `chembl.api.molecules.listForms` | `read` | List the salts and other forms of a molecule, with the parent they belong to. |
| `molecules.listRecords` | `chembl.api.molecules.listRecords` | `read` | List the names that papers and other sources used for a molecule. |
| `molecules.listStructuralAlerts` | `chembl.api.molecules.listStructuralAlerts` | `read` | List parts of a structure that are known to cause trouble in drug discovery, such as reactive groups. |
| `molecules.search` | `chembl.api.molecules.search` | `read` | Search molecules by name, synonym or other text. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read. |
| `organisms.list` | `chembl.api.organisms.list` | `read` | List the organisms of targets, with their class. |
| `reference.getStatus` | `chembl.api.reference.getStatus` | `read` | Read the version, release date and size of the database. |
| `reference.listSources` | `chembl.api.reference.listSources` | `read` | List where the data comes from, such as journals, patents and deposited data sets. |
| `reference.lookupId` | `chembl.api.reference.lookupId` | `read` | Find out what a ChEMBL ID stands for: a molecule, target, assay, paper, cell line or tissue. The status ACTIVE means that it can be read. INACTIVE and OBS mean that ChEMBL no longer shows the record, so the operation for it answers 404. |
| `targets.get` | `chembl.api.targets.get` | `read` | Read one target: name, organism, kind, and the proteins in it with their genes. |
| `targets.list` | `chembl.api.targets.list` | `read` | List targets that match filters. A UniProt accession finds every target with that protein. |
| `targets.listBindingSites` | `chembl.api.targets.listBindingSites` | `read` | List places on targets where molecules bind. |
| `targets.listProteinClasses` | `chembl.api.targets.listProteinClasses` | `read` | List classes of proteins, such as kinases, from broad to narrow. |
| `targets.listProteins` | `chembl.api.targets.listProteins` | `read` | List the proteins and other parts that targets are made of, with sequence and cross-references. |
| `targets.listRelations` | `chembl.api.targets.listRelations` | `read` | List how targets relate, such as a protein that is part of a complex. |
| `targets.search` | `chembl.api.targets.search` | `read` | Search drug targets by name, gene or synonym. The search stops at 10000: a total of 10000 means at least that many, and the rest cannot be read. |
| `tissues.list` | `chembl.api.tissues.list` | `read` | List tissues used in assays. |

## Auth

Public access. No credentials are required.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/chembl

## License

Apache-2.0
