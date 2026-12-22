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

Set service to the Git provider, such as github or gitlab. The connection checks the list of owners for GitHub. Use page and page_size on paginated reads. Supply owner_username and repo_name separately, and use a commit SHA for a specific revision. Files use the Corsair file format. Supply a public URL or a small base64 file with an optional filename. The transfer limit is 256 MiB. Larger downloads require the provider’s direct download tools.

[API reference](https://docs.codecov.com/reference/overview)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `owners.list` | read | Returns all owners to which the currently authenticated user has access. |
| `owners.get` | read | Returns a single owner by name. |
| `repositories.list` | read | Returns a paginated list of repositories for the specified provider service and owner username. |
| `repositories.get` | read | Returns a single repository by name. |
| `branches.list` | read | Returns a paginated list of branches for the specified repository. |
| `branches.get` | read | Returns a single branch by name. |
| `commits.list` | read | Returns a paginated list of commits for the specified repository. |
| `commits.get` | read | Returns a single commit by commitid (SHA). |
| `commits.uploadsList` | read | Returns a paginated list of uploads for a single commit by commitid (SHA). |
| `compare.get` | read | Returns a comparison for either a pair of commits or a pull. |
| `compare.componentsGet` | read | Component comparison. |
| `compare.fileGet` | read | Returns a comparison for a specific file path. |
| `compare.flagsGet` | read | Returns flag comparisons. |
| `compare.impactedFilesGet` | read | Returns a comparison for either a pair of commits or a pull. |
| `compare.segmentsGet` | read | Returns a comparison for a specific file path only showing the segments. |
| `components.list` | read | Returns a list of components for the specified repository. |
| `coverage.list` | read | Returns a paginated list of timeseries measurements aggregated by the specified. |
| `file.reportGet` | read | Similar to the coverage report endpoint but only returns coverage info for a single. |
| `flags.list` | read | Returns a paginated list of flags for the specified repository. |
| `flags.coverageList` | read | Returns a paginated list of timeseries measurements aggregated by the specified. |
| `pulls.list` | read | Returns a paginated list of pulls for the specified repository. |
| `pulls.get` | read | Returns a single pull by ID. |
| `report.get` | read | Similar to the coverage totals endpoint but also returns line-by-line. |
| `report.treeGet` | read | Returns a hierarchical view of the report that matches the file structure of the covered files. |
| `test.analyticsList` | read | Returns a list of test analytics for the specified repository. |
| `test.resultsList` | read | Retrieve test results. |
| `test.resultsGet` | read | Retrieve test results. |
| `totals.get` | read | Returns the coverage totals for a given commit and the. |
| `users.list` | read | Returns a paginated list of users for the specified owner (org). |
| `users.get` | read | Returns a user for the specified owner_username or ownerid. |
| `users.setActivation` | destructive | Updates a user for the specified owner_username or ownerid. |
| `file.downloadReport` | read | Download the JSON coverage report for a repository file as a Corsair file. |
