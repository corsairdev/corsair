# @corsair-dev/modmed

Access authorized ModMed EMA and Practice Management resources using the Proprietary FHIR API.

## Install

```bash
pnpm add @corsair-dev/modmed
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.search` | `modmed.api.accounts.search` | `read` | Search account resources for the connected firm with the documented filters. |
| `allergyIntolerances.create` | `modmed.api.allergyIntolerances.create` | `destructive` | Create a allergy and intolerance resource in the connected firm. |
| `allergyIntolerances.get` | `modmed.api.allergyIntolerances.get` | `read` | Get one allergy and intolerance resource by its ModMed ID. |
| `allergyIntolerances.search` | `modmed.api.allergyIntolerances.search` | `read` | Search allergy and intolerance resources for the connected firm with the documented filters. |
| `allergyIntolerances.update` | `modmed.api.allergyIntolerances.update` | `destructive` | Update an existing allergy and intolerance resource by its ModMed ID. |
| `appointments.create` | `modmed.api.appointments.create` | `destructive` | Create an appointment using the specified patient, provider, appointment type and time range. |
| `appointments.get` | `modmed.api.appointments.get` | `read` | Get one appointment resource by its ModMed ID. |
| `appointments.search` | `modmed.api.appointments.search` | `read` | Search appointment resources for the connected firm with the documented filters. |
| `appointments.update` | `modmed.api.appointments.update` | `destructive` | Update an existing appointment FHIR resource. |
| `conditions.create` | `modmed.api.conditions.create` | `destructive` | Create a condition resource in the connected firm. |
| `conditions.get` | `modmed.api.conditions.get` | `read` | Get one condition resource by its ModMed ID. |
| `conditions.search` | `modmed.api.conditions.search` | `read` | Search condition resources for the connected firm with the documented filters. |
| `conditions.update` | `modmed.api.conditions.update` | `destructive` | Update an existing condition resource by its ModMed ID. |
| `coverage.create` | `modmed.api.coverage.create` | `destructive` | Create a coverage resource in the connected firm. |
| `coverage.get` | `modmed.api.coverage.get` | `read` | Get one coverage resource by its ModMed ID. |
| `coverage.search` | `modmed.api.coverage.search` | `read` | Search coverage resources for the connected firm with the documented filters. |
| `coverage.update` | `modmed.api.coverage.update` | `destructive` | Update an existing coverage resource by its ModMed ID. |
| `diagnosticReports.get` | `modmed.api.diagnosticReports.get` | `read` | Get one diagnostic report resource by its ModMed ID. |
| `diagnosticReports.search` | `modmed.api.diagnosticReports.search` | `read` | Search diagnostic report resources for the connected firm with the documented filters. |
| `encounters.get` | `modmed.api.encounters.get` | `read` | Get one encounter resource by its ModMed ID. |
| `encounters.search` | `modmed.api.encounters.search` | `read` | Search encounter resources for the connected firm with the documented filters. |
| `familyHistory.get` | `modmed.api.familyHistory.get` | `read` | Get one family history resource by its ModMed ID. |
| `familyHistory.search` | `modmed.api.familyHistory.search` | `read` | Search family history resources for the connected firm with the documented filters. |
| `insurancePlans.get` | `modmed.api.insurancePlans.get` | `read` | Get one insurance plan resource by its ModMed ID. |
| `insurancePlans.search` | `modmed.api.insurancePlans.search` | `read` | Search insurance plan resources for the connected firm with the documented filters. |
| `locations.get` | `modmed.api.locations.get` | `read` | Get one location resource by its ModMed ID. |
| `locations.search` | `modmed.api.locations.search` | `read` | Search location resources for the connected firm with the documented filters. |
| `medicationStatements.create` | `modmed.api.medicationStatements.create` | `destructive` | Create a medication statement resource in the connected firm. |
| `medicationStatements.get` | `modmed.api.medicationStatements.get` | `read` | Get one medication statement resource by its ModMed ID. |
| `medicationStatements.search` | `modmed.api.medicationStatements.search` | `read` | Search medication statement resources for the connected firm with the documented filters. |
| `medicationStatements.update` | `modmed.api.medicationStatements.update` | `destructive` | Update an existing medication statement resource by its ModMed ID. |
| `metadata.get` | `modmed.api.metadata.get` | `read` | Read the FHIR capability statement for the configured firm. |
| `organizations.create` | `modmed.api.organizations.create` | `destructive` | Create a referring institution in the firm. |
| `organizations.get` | `modmed.api.organizations.get` | `read` | Get one organization resource by its ModMed ID. |
| `organizations.search` | `modmed.api.organizations.search` | `read` | Search organization resources for the connected firm with the documented filters. |
| `patients.create` | `modmed.api.patients.create` | `destructive` | Create a patient resource in the connected firm. |
| `patients.get` | `modmed.api.patients.get` | `read` | Get one patient resource by its ModMed ID. |
| `patients.search` | `modmed.api.patients.search` | `read` | Search patient resources for the connected firm with the documented filters. |
| `patients.update` | `modmed.api.patients.update` | `destructive` | Update an existing patient resource by its ModMed ID. |
| `practitioners.create` | `modmed.api.practitioners.create` | `destructive` | Create a referring practitioner in the firm. |
| `practitioners.get` | `modmed.api.practitioners.get` | `read` | Get one practitioner resource by its ModMed ID. |
| `practitioners.search` | `modmed.api.practitioners.search` | `read` | Search practitioner resources for the connected firm with the documented filters. |
| `procedures.create` | `modmed.api.procedures.create` | `destructive` | Record a completed history procedure in the patient clipboard. |
| `procedures.get` | `modmed.api.procedures.get` | `read` | Get one procedure resource by its ModMed ID. |
| `procedures.search` | `modmed.api.procedures.search` | `read` | Search procedure resources for the connected firm with the documented filters. |
| `relatedPeople.get` | `modmed.api.relatedPeople.get` | `read` | Get one related person resource by its ModMed ID. |
| `serviceRequests.get` | `modmed.api.serviceRequests.get` | `read` | Get one service request resource by its ModMed ID. |
| `serviceRequests.search` | `modmed.api.serviceRequests.search` | `read` | Search service request resources for the connected firm with the documented filters. |
| `slots.search` | `modmed.api.slots.search` | `read` | Search slot resources for the connected firm with the documented filters. |
| `tasks.create` | `modmed.api.tasks.create` | `destructive` | Create an EMA task with a configured task type and an assignee. |
| `tasks.get` | `modmed.api.tasks.get` | `read` | Get one task resource by its ModMed ID. |
| `tasks.listNames` | `modmed.api.tasks.listNames` | `read` | List configured task types for the firm. |
| `tasks.search` | `modmed.api.tasks.search` | `read` | Search task resources for the connected firm with the documented filters. |
| `tasks.update` | `modmed.api.tasks.update` | `destructive` | Update an EMA task by its TASK identifier. ModMed requires an assignee. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/modmed

## License

Apache-2.0
