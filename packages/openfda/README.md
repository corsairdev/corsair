# @corsair-dev/openfda

Search FDA data on drugs, medical devices, food, cosmetics, tobacco and animal medicines: labels, side effects, recalls, approvals and shortages.

## Install

```bash
pnpm add @corsair-dev/openfda
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `animalEvents.count` | `openfda.api.animalEvents.count` | `read` | Count side effect reports for animal medicines and devices, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `animalEvents.search` | `openfda.api.animalEvents.search` | `read` | Search side effect reports for animal medicines and devices. A report does not prove that the product caused the reaction. Age, weight and duration each have their unit next to them. |
| `completeResponseLetters.count` | `openfda.api.completeResponseLetters.count` | `read` | Count letters in which FDA declined to approve a medicine as submitted, with their full text, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `completeResponseLetters.search` | `openfda.api.completeResponseLetters.search` | `read` | Search letters in which FDA declined to approve a medicine as submitted, with their full text. |
| `cosmeticEvents.count` | `openfda.api.cosmeticEvents.count` | `read` | Count side effect reports for cosmetics, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `cosmeticEvents.search` | `openfda.api.cosmeticEvents.search` | `read` | Search side effect reports for cosmetics. A report does not prove that the product caused the reaction. patient.age is in the unit of patient.age_unit. |
| `covidMirna.count` | `openfda.api.covidMirna.count` | `read` | Count lab measurements of microRNA and proteins in COVID-19 patients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `covidMirna.search` | `openfda.api.covidMirna.search` | `read` | Search lab measurements of microRNA and proteins in COVID-19 patients. age is in years. One record is about 250 KB, so ask for one or two. |
| `covidSerologyTests.count` | `openfda.api.covidSerologyTests.count` | `read` | Count results of COVID-19 antibody tests that were checked in a government lab, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `covidSerologyTests.search` | `openfda.api.covidSerologyTests.search` | `read` | Search results of COVID-19 antibody tests that were checked in a government lab. days_from_symptom is in days. |
| `device510k.count` | `openfda.api.device510k.count` | `read` | Count 510(k) clearances of medical devices, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `device510k.search` | `openfda.api.device510k.search` | `read` | Search 510(k) clearances of medical devices. |
| `deviceClassifications.count` | `openfda.api.deviceClassifications.count` | `read` | Count device types with their class, regulation number and medical specialty, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceClassifications.search` | `openfda.api.deviceClassifications.search` | `read` | Search device types with their class, regulation number and medical specialty. |
| `deviceEnforcement.count` | `openfda.api.deviceEnforcement.count` | `read` | Count device recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceEnforcement.search` | `openfda.api.deviceEnforcement.search` | `read` | Search device recall enforcement reports. Class I is the most serious. |
| `deviceEvents.count` | `openfda.api.deviceEvents.count` | `read` | Count medical device reports of injuries, deaths and malfunctions (MAUDE), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceEvents.search` | `openfda.api.deviceEvents.search` | `read` | Search medical device reports of injuries, deaths and malfunctions (MAUDE). A report does not prove that the device caused the event. patient_age and patient_weight name their unit in the text, such as 73 YR. |
| `devicePma.count` | `openfda.api.devicePma.count` | `read` | Count premarket approvals of high-risk devices, with their supplements, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `devicePma.search` | `openfda.api.devicePma.search` | `read` | Search premarket approvals of high-risk devices, with their supplements. |
| `deviceRecalls.count` | `openfda.api.deviceRecalls.count` | `read` | Count device recalls with their root cause and what the maker did, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceRecalls.search` | `openfda.api.deviceRecalls.search` | `read` | Search device recalls with their root cause and what the maker did. |
| `deviceRegistrations.count` | `openfda.api.deviceRegistrations.count` | `read` | Count device makers, their sites and the products they list, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceRegistrations.search` | `openfda.api.deviceRegistrations.search` | `read` | Search device makers, their sites and the products they list. |
| `deviceUdi.count` | `openfda.api.deviceUdi.count` | `read` | Count the device identification database (GUDID): one record for each device model, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `deviceUdi.search` | `openfda.api.deviceUdi.search` | `read` | Search the device identification database (GUDID): one record for each device model. Sizes and storage limits have their unit next to them. The names and definitions in gmdn_terms belong to the GMDN Agency: using them in a product or to train AI needs its license. |
| `drugApprovals.count` | `openfda.api.drugApprovals.count` | `read` | Count most medicines approved since 1939 (Drugs@FDA), with their products and submissions, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugApprovals.search` | `openfda.api.drugApprovals.search` | `read` | Search most medicines approved since 1939 (Drugs@FDA), with their products and submissions. |
| `drugEnforcement.count` | `openfda.api.drugEnforcement.count` | `read` | Count medicine recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugEnforcement.search` | `openfda.api.drugEnforcement.search` | `read` | Search medicine recall enforcement reports. Class I is the most serious. |
| `drugEvents.count` | `openfda.api.drugEvents.count` | `read` | Count side effect and medication error reports for medicines (FAERS), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugEvents.search` | `openfda.api.drugEvents.search` | `read` | Search side effect and medication error reports for medicines (FAERS). A report does not prove that the medicine caused the reaction. Conditions on patient.drug fields can be met by different medicines of one report, so check each hit. serious is 1 for yes and 2 for no. patientonsetage is in the unit of patientonsetageunit (800 decades, 801 years, 802 months, 803 weeks, 804 days, 805 hours), patientweight in kilograms, and dose units are 001 kg, 002 g, 003 mg and 004 µg. |
| `drugLabels.count` | `openfda.api.drugLabels.count` | `read` | Count package inserts and labels of prescription and over-the-counter medicines, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugLabels.search` | `openfda.api.drugLabels.search` | `read` | Search package inserts and labels of prescription and over-the-counter medicines. Records are long, so ask for a few at a time. |
| `drugNdc.count` | `openfda.api.drugNdc.count` | `read` | Count the National Drug Code directory: products, packages, labelers and active ingredients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugNdc.search` | `openfda.api.drugNdc.search` | `read` | Search the National Drug Code directory: products, packages, labelers and active ingredients. |
| `drugOrangeBook.count` | `openfda.api.drugOrangeBook.count` | `read` | Count the Orange Book: approved products with their patents and exclusivity, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugOrangeBook.search` | `openfda.api.drugOrangeBook.search` | `read` | Search the Orange Book: approved products with their patents and exclusivity. |
| `drugShortages.count` | `openfda.api.drugShortages.count` | `read` | Count current, resolved and discontinued medicine shortages, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `drugShortages.search` | `openfda.api.drugShortages.search` | `read` | Search current, resolved and discontinued medicine shortages. |
| `foodEnforcement.count` | `openfda.api.foodEnforcement.count` | `read` | Count food recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `foodEnforcement.search` | `openfda.api.foodEnforcement.search` | `read` | Search food recall enforcement reports. Class I is the most serious. |
| `foodEvents.count` | `openfda.api.foodEvents.count` | `read` | Count side effect and complaint reports for food, supplements and cosmetics (CAERS), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `foodEvents.search` | `openfda.api.foodEvents.search` | `read` | Search side effect and complaint reports for food, supplements and cosmetics (CAERS). A report does not prove that the product caused the reaction. consumer.age is in the unit of consumer.age_unit. |
| `historicalDocuments.count` | `openfda.api.historicalDocuments.count` | `read` | Count the text of FDA press releases and other historical documents, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `historicalDocuments.search` | `openfda.api.historicalDocuments.search` | `read` | Search the text of FDA press releases and other historical documents. Records hold the whole text. |
| `mentholSurvey.count` | `openfda.api.mentholSurvey.count` | `read` | Count a survey on smoking, vaping and menthol, one record for each person, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `mentholSurvey.search` | `openfda.api.mentholSurvey.search` | `read` | Search a survey on smoking, vaping and menthol, one record for each person. current_use is the number of days in the past 30 days, and times_quit counts the past 12 months. |
| `ndcMarketing.count` | `openfda.api.ndcMarketing.count` | `read` | Count package codes with their marketing dates and billing unit (NSDE), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `ndcMarketing.search` | `openfda.api.ndcMarketing.search` | `read` | Search package codes with their marketing dates and billing unit (NSDE). |
| `smokefreeTraffic.count` | `openfda.api.smokefreeTraffic.count` | `read` | Count visits to the Smokefree.gov websites by where they came from, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `smokefreeTraffic.search` | `openfda.api.smokefreeTraffic.search` | `read` | Search visits to the Smokefree.gov websites by where they came from. |
| `substances.count` | `openfda.api.substances.count` | `read` | Count the substance registry: names, codes, structures and relationships of ingredients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `substances.search` | `openfda.api.substances.search` | `read` | Search the substance registry: names, codes, structures and relationships of ingredients. A code of type SUPERSEDED was replaced by another one. molecular_weight is in grams per mole, and amounts have their unit next to them. |
| `tobaccoDigitalAds.count` | `openfda.api.tobaccoDigitalAds.count` | `read` | Count a study of how much attention digital anti-tobacco ads get, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `tobaccoDigitalAds.search` | `openfda.api.tobaccoDigitalAds.search` | `read` | Search a study of how much attention digital anti-tobacco ads get. |
| `tobaccoPreventionAds.count` | `openfda.api.tobaccoPreventionAds.count` | `read` | Count a study of how people rate anti-tobacco ads, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `tobaccoPreventionAds.search` | `openfda.api.tobaccoPreventionAds.search` | `read` | Search a study of how people rate anti-tobacco ads. Records are long, so ask for a few at a time. |
| `tobaccoProblems.count` | `openfda.api.tobaccoProblems.count` | `read` | Count reports of health or product problems with tobacco and vaping products, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `tobaccoProblems.search` | `openfda.api.tobaccoProblems.search` | `read` | Search reports of health or product problems with tobacco and vaping products. |
| `unii.count` | `openfda.api.unii.count` | `read` | Count ingredient names with their UNII code, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it. |
| `unii.search` | `openfda.api.unii.search` | `read` | Search ingredient names with their UNII code. |

## Auth

Works without credentials. A free openFDA key raises the daily limit from 1,000 to 120,000 calls.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openfda

## License

Apache-2.0
