# @corsair-dev/recruiterflow

Inspect recruiting pipelines, move candidates, record notes and manage job availability.

## Install

```bash
pnpm add @corsair-dev/recruiterflow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.list` | `recruiterflow.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.statuses` | `recruiterflow.api.campaigns.statuses` | `read` | List campaign statuses. |
| `candidates.activityTypes` | `recruiterflow.api.candidates.activityTypes` | `read` | List candidate activity types. |
| `candidates.addNote` | `recruiterflow.api.candidates.addNote` | `destructive` | Add a candidate note. Mentions may notify users. |
| `candidates.addToJob` | `recruiterflow.api.candidates.addToJob` | `destructive` | Add a candidate to a job. Applied status can trigger welcome mail. |
| `candidates.get` | `recruiterflow.api.candidates.get` | `read` | Get a candidate by ID. |
| `candidates.list` | `recruiterflow.api.candidates.list` | `read` | List candidate records. |
| `candidates.moveToStage` | `recruiterflow.api.candidates.moveToStage` | `destructive` | Move a candidate to a stage by ID. Stage changes may trigger automations. |
| `candidates.rating` | `recruiterflow.api.candidates.rating` | `read` | Read the current candidate rating. |
| `candidates.setRating` | `recruiterflow.api.candidates.setRating` | `destructive` | Set the candidate rating from 1 to 5 or clear it with null. |
| `clients.activityTypes` | `recruiterflow.api.clients.activityTypes` | `read` | List client activity types. |
| `clients.addNote` | `recruiterflow.api.clients.addNote` | `destructive` | Add a client note. Mentions may notify users. |
| `clients.get` | `recruiterflow.api.clients.get` | `read` | Get a client by ID. |
| `clients.list` | `recruiterflow.api.clients.list` | `read` | List client records. |
| `clients.sizes` | `recruiterflow.api.clients.sizes` | `read` | List company sizes. |
| `clients.statuses` | `recruiterflow.api.clients.statuses` | `read` | List client statuses. |
| `contacts.activityTypes` | `recruiterflow.api.contacts.activityTypes` | `read` | List contact activity types. |
| `contacts.get` | `recruiterflow.api.contacts.get` | `read` | Get a contact by ID. |
| `contacts.list` | `recruiterflow.api.contacts.list` | `read` | List contact records. |
| `contacts.statuses` | `recruiterflow.api.contacts.statuses` | `read` | List contact statuses. |
| `deals.activityTypes` | `recruiterflow.api.deals.activityTypes` | `read` | List deal activity types. |
| `deals.get` | `recruiterflow.api.deals.get` | `read` | Inspect a deal for a user. |
| `deals.list` | `recruiterflow.api.deals.list` | `read` | List deals for a user. |
| `industries.list` | `recruiterflow.api.industries.list` | `read` | List industries. |
| `jobs.activityTypes` | `recruiterflow.api.jobs.activityTypes` | `read` | List job activity types. |
| `jobs.addNote` | `recruiterflow.api.jobs.addNote` | `destructive` | Add a job note. Mentions may notify users. |
| `jobs.close` | `recruiterflow.api.jobs.close` | `destructive` | Close a job and record the reasons. |
| `jobs.count` | `recruiterflow.api.jobs.count` | `read` | Count jobs, optionally limiting the count to open jobs. |
| `jobs.departments` | `recruiterflow.api.jobs.departments` | `read` | List departments. |
| `jobs.employmentTypes` | `recruiterflow.api.jobs.employmentTypes` | `read` | List employment types. |
| `jobs.engagementTypes` | `recruiterflow.api.jobs.engagementTypes` | `read` | List engagement types. |
| `jobs.get` | `recruiterflow.api.jobs.get` | `read` | Get a job by ID. |
| `jobs.list` | `recruiterflow.api.jobs.list` | `read` | List jobs by page and open status. |
| `jobs.open` | `recruiterflow.api.jobs.open` | `destructive` | Open a job for recruiting. |
| `jobs.pipeline` | `recruiterflow.api.jobs.pipeline` | `read` | Count candidates by hiring stage. |
| `jobs.remoteStatuses` | `recruiterflow.api.jobs.remoteStatuses` | `read` | List remote work options. |
| `jobs.salaryFrequencies` | `recruiterflow.api.jobs.salaryFrequencies` | `read` | List salary frequencies. |
| `jobs.statuses` | `recruiterflow.api.jobs.statuses` | `read` | List job statuses. |
| `jobs.templates` | `recruiterflow.api.jobs.templates` | `read` | List job templates. |
| `jobs.visibilityOptions` | `recruiterflow.api.jobs.visibilityOptions` | `read` | List job visibility options. |
| `locations.list` | `recruiterflow.api.locations.list` | `read` | List locations. |
| `tags.list` | `recruiterflow.api.tags.list` | `read` | List tags. |
| `users.get` | `recruiterflow.api.users.get` | `read` | Get a user ID and roles. |
| `users.list` | `recruiterflow.api.users.list` | `read` | List team IDs and roles. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/recruiterflow

## License

Apache-2.0
