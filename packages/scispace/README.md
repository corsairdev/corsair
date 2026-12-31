# @corsair-dev/scispace

Search research papers, hand research questions to the SciSpace agent for a cited answer with files, and keep the documents it reads.

## Install

```bash
pnpm add @corsair-dev/scispace
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.delete` | `scispace.api.files.delete` | `destructive` | Delete one of your files for good. Give its path as well, so that the right file goes. Tasks that have started keep the copy they made. |
| `files.download` | `scispace.api.files.download` | `read` | Download a file: one of yours, or a report, table or slide deck the agent made. Files of a task are kept for at least 30 days after its last run. |
| `files.get` | `scispace.api.files.get` | `read` | Get the path, type, size and date of one file. |
| `files.list` | `scispace.api.files.list` | `read` | List your files in SciSpace, or with scope_id every file the agent made in a task. A folder that does not exist is an error, not an empty list. |
| `files.move` | `scispace.api.files.move` | `write` | Rename or move one of your files. Its ID and content stay, and a taken path is refused. A folder moves when its files do. |
| `files.replace` | `scispace.api.files.replace` | `destructive` | Put new content in a file that is there. The old content is gone for good, and the ID stays. Tasks that have started keep the copy they made. |
| `files.upload` | `scispace.api.files.upload` | `write` | Upload a file of up to 100 MB, so that tasks can read it. A path that already has a file is refused: files.replace is for that. Everybody with an API key of the organisation can read it. |
| `papers.search` | `scispace.api.papers.search` | `read` | Search research papers in plain words, best match first, with abstract, summary, DOI, authors, journal and citation count. Filter by year, type, open access, journal or conference. A search reaches 100 papers at most and costs $0.015, each page again. |
| `tasks.create` | `scispace.api.tasks.create` | `destructive` | Start the SciSpace agent on a research question, a literature review or a table of facts from papers or your own files. It answers at once with a task ID and works for minutes: read tasks.get until the status is completed. A run costs $0.001 to $1, rarely more, and more papers cost more. |
| `tasks.followUp` | `scispace.api.tasks.followUp` | `destructive` | Ask a task to go on. The new run sees everything the task said and made before, and costs like a task of its own. The run before has to be over. |
| `tasks.get` | `scispace.api.tasks.get` | `read` | Get a task with its status, its cost, and the answer, citations and files of its latest runs. While it is queued or running, wait 5 seconds or more between two reads. |
| `tasks.listEvents` | `scispace.api.tasks.listEvents` | `read` | See what the agent is doing in the latest run of a task: what it writes and the tools it uses, up to the wait you give and 100 events at a time. Single words and its reasoning are left out. The events are kept until 30 minutes after the run ended. |
| `tasks.stop` | `scispace.api.tasks.stop` | `destructive` | Stop the run of a task that is queued or running. The work up to then is charged, and what it wrote stays. The run cannot go on, but tasks.followUp can start another. A task that has ended stays as it is. |

## Auth

Create an API key at https://platform.scispace.com/api-keys. The API has its own prepaid balance, apart from a plan for the SciSpace app, and a new account starts with $5.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/scispace

## License

Apache-2.0
