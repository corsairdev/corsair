# @corsair-dev/jazzhr

Manage JazzHR jobs, applicants, categories, files, and recruiting workflows.

## Install

```bash
pnpm add @corsair-dev/jazzhr
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.get` | `jazzhr.api.activities.get` | `read` | Find Activity By ID. Returns a single record from JazzHR. |
| `activities.list` | `jazzhr.api.activities.list` | `read` | Find Activities By Parameters. Use the page input to request additional results. The latest activities appear first. |
| `applicants.create` | `jazzhr.api.applicants.create` | `destructive` | Create an applicant and optionally submit their application to one job. |
| `applicants.get` | `jazzhr.api.applicants.get` | `read` | Find applicant by ID. Returns a single record from JazzHR. |
| `applicants.list` | `jazzhr.api.applicants.list` | `read` | Find applicants by parameters. Use the page input to request additional results. |
| `applications.create` | `jazzhr.api.applications.create` | `destructive` | Submit an existing applicant to a job and optionally set their workflow step and rating. |
| `applications.get` | `jazzhr.api.applications.get` | `read` | Find Applicants2Jobs Details By ID. Returns a single record from JazzHR. |
| `applications.list` | `jazzhr.api.applications.list` | `read` | Find Applicants2Jobs mapping By parameters. Use the page input to request additional results. |
| `categories.create` | `jazzhr.api.categories.create` | `write` | Create a category for organizing applicants. |
| `categories.get` | `jazzhr.api.categories.get` | `read` | Find Category Details By ID. Returns a single record from JazzHR. |
| `categories.list` | `jazzhr.api.categories.list` | `read` | Find Categories By parameters. Use the page input to request additional results. |
| `categoryMemberships.create` | `jazzhr.api.categoryMemberships.create` | `write` | Associate an applicant with an existing applicant category. |
| `categoryMemberships.get` | `jazzhr.api.categoryMemberships.get` | `read` | Find Prospect2Category Details By ID. Returns a single record from JazzHR. |
| `categoryMemberships.list` | `jazzhr.api.categoryMemberships.list` | `read` | Find categories2applicants By parameters. Use the page input to request additional results. |
| `contacts.get` | `jazzhr.api.contacts.get` | `read` | Find Contact By ID. Returns a single record from JazzHR. |
| `contacts.list` | `jazzhr.api.contacts.list` | `read` | Find Contacts By Parameters. Use the page input to request additional results. |
| `files.get` | `jazzhr.api.files.get` | `read` | Find File Details By ID. Returns a single record from JazzHR. |
| `files.list` | `jazzhr.api.files.list` | `read` | Find Files By parameters. Use the page input to request additional results. |
| `files.upload` | `jazzhr.api.files.upload` | `destructive` | Attach a base64-encoded file to an applicant and choose who can access it. |
| `hires.list` | `jazzhr.api.hires.list` | `read` | Find candidates who were hired. Use the page input to request additional results. Results are ordered by hire date. |
| `jobs.create` | `jazzhr.api.jobs.create` | `destructive` | Create a job posting. An open job may be published and syndicated to external job boards. |
| `jobs.get` | `jazzhr.api.jobs.get` | `read` | Find Job By ID. Returns a single record from JazzHR. |
| `jobs.list` | `jazzhr.api.jobs.list` | `read` | Find Jobs By Parameters. Use the page input to request additional results. |
| `notes.create` | `jazzhr.api.notes.create` | `destructive` | Add a note to an applicant with the selected visibility. |
| `questionnaireAnswers.create` | `jazzhr.api.questionnaireAnswers.create` | `destructive` | Submit questionnaire answers for an applicant and optionally associate them with a job. |
| `questionnaireAnswers.list` | `jazzhr.api.questionnaireAnswers.list` | `read` | Find Questionnaire Answers by ID. Use the page input to request additional results. |
| `questionnaireQuestions.list` | `jazzhr.api.questionnaireQuestions.list` | `read` | Get Questionnaire Questions By parameters. Use the page input to request additional results. |
| `questionnaires.get` | `jazzhr.api.questionnaires.get` | `read` | Find Questionnaire By ID. Returns a single record from JazzHR. |
| `questionnaires.list` | `jazzhr.api.questionnaires.list` | `read` | List Questionnaires. Use the page input to request additional results. |
| `tasks.get` | `jazzhr.api.tasks.get` | `read` | Find Task By ID. Returns a single record from JazzHR. |
| `tasks.list` | `jazzhr.api.tasks.list` | `read` | Find Tasks By Parameters. Use the page input to request additional results. |
| `users.get` | `jazzhr.api.users.get` | `read` | Find User By ID. Returns a single record from JazzHR. |
| `users.list` | `jazzhr.api.users.list` | `read` | Find Users By Parameters. Use the page input to request additional results. |
| `workflows.get` | `jazzhr.api.workflows.get` | `read` | Find Workflow By ID. Returns a single record from JazzHR. |
| `workflows.list` | `jazzhr.api.workflows.list` | `read` | List Workflows. Use the page input to request additional results. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jazzhr

## License

Apache-2.0
