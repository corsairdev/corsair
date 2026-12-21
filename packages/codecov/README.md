# @corsair-dev/codecov

Compare Codecov coverage, inspect commits and test results, and manage user activation.

Install with `pnpm add corsair @corsair-dev/codecov zod`.

Create a personal access token in Codecov settings. Use an account token with read access. Repository upload tokens cannot read the API.

```ts
import { createCorsair } from 'corsair/core';
import { codecov } from '@corsair-dev/codecov';

const app = createCorsair({
  plugins: [codecov({
    key: process.env.CODECOV_API_KEY,
  })],
});
const result = await app.codecov.api.owners.list({"page": 1, "page_size": 1, "service": "github"});
```

Set service to the Git provider, such as github or gitlab. The connection checks the list of owners for GitHub. Use page and page_size on paginated reads. Supply owner_username and repo_name separately, and use a commit SHA for a specific revision.

[API reference](https://docs.codecov.com/reference/overview)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `owners.list` | read | Service owners. |
| `owners.get` | read | Owner detail. |
| `repositories.list` | read | Repository list. |
| `repositories.get` | read | Repository detail. |
| `branches.list` | read | Branch list. |
| `branches.get` | read | Branch detail. |
| `commits.list` | read | Commit list. |
| `commits.get` | read | Commit detail. |
| `commits.uploadsList` | read | Commit uploads. |
| `compare.get` | read | Comparison. |
| `compare.componentsGet` | read | Component comparison. |
| `compare.fileGet` | read | File comparison. |
| `compare.flagsGet` | read | Flag comparison. |
| `compare.impactedFilesGet` | read | Impacted files comparison. |
| `compare.segmentsGet` | read | Segmented file comparison. |
| `components.list` | read | Component list. |
| `coverage.list` | read | Coverage trend. |
| `file.reportGet` | read | File coverage report. |
| `flags.list` | read | Flag list. |
| `flags.coverageList` | read | Coverage trend. |
| `pulls.list` | read | Pull list. |
| `pulls.get` | read | Pull detail. |
| `report.get` | read | Commit coverage report. |
| `report.treeGet` | read | Coverage report tree. |
| `test.analyticsList` | read | Test analytics list. |
| `test.resultsList` | read | Retrieve test results. |
| `test.resultsGet` | read | Retrieve test results. |
| `totals.get` | read | Commit coverage totals. |
| `users.list` | read | User list. |
| `users.get` | read | User detail. |
| `service.usersPartialUpdate` | destructive | Update a user. |
