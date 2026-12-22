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

Set service to the Git provider, such as github or gitlab. The connection checks the list of owners for GitHub. Use page and page_size on paginated reads. Supply owner_username and repo_name separately, and use a commit SHA for a specific revision.  The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise.

[API reference](https://docs.codecov.com/reference/overview)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `owners.list` | read | Returns all owners to which the currently authenticated user has access. |
| `owners.get` | read | Returns a single owner by name. |
| `repositories.list` | read | Returns a paginated list of repositories for the specified provider service and owner username. |
| `repositories.get` | read | Returns a single repository by name. |
| `branches.list` | read | Returns a paginated list of branches for the specified repository. |
| `branches.get` | read | Read a branch by name. Codecov may reject an encoded slash in a branch name. Use report.get or totals.get with the branch filter in that case. |
| `commits.list` | read | Returns a paginated list of commits for the specified repository. |
| `commits.get` | read | Returns a single commit by commitid (SHA). |
| `commits.uploadsList` | read | Returns a paginated list of uploads for a single commit by commitid (SHA). |
| `compare.get` | read | Compare coverage between two commits or for one pull request. |
| `compare.componentsGet` | read | Component comparison. |
| `compare.fileGet` | read | Returns a comparison for a specific file path. |
| `compare.flagsGet` | read | Returns flag comparisons. |
| `compare.impactedFilesGet` | read | Compare the affected files between commits or for a pull request. |
| `compare.segmentsGet` | read | Read changed coverage segments for one file. |
| `components.list` | read | List coverage components for a repository. |
| `coverage.list` | read | Read coverage measurements for a repository over time. |
| `file.reportGet` | read | Read coverage for one file at a commit. |
| `flags.list` | read | Returns a paginated list of flags for the specified repository. |
| `flags.coverageList` | read | Read coverage measurements for the selected flags over time. |
| `pulls.list` | read | Returns a paginated list of pulls for the specified repository. |
| `pulls.get` | read | Returns a single pull by ID. |
| `report.get` | read | Read coverage totals and line-level coverage by file at a commit. |
| `report.treeGet` | read | Returns a hierarchical view of the report that matches the file structure of the covered files. |
| `test.analyticsList` | read | Returns a list of test analytics for the specified repository. |
| `test.resultsList` | read | Retrieve test results. |
| `test.resultsGet` | read | Retrieve test results. |
| `totals.get` | read | Read coverage totals for a commit and the breakdown by file. |
| `users.list` | read | Returns a paginated list of users for the specified owner (org). |
| `users.get` | read | Returns a user for the specified owner_username or ownerid. |
| `users.setActivation` | destructive | Change whether a user occupies an active seat. |
| `file.downloadReport` | read | Download the JSON coverage report for a repository file as a Corsair file. |
