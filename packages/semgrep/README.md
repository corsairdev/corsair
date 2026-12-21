# @corsair-dev/semgrep

Read your Semgrep deployments, projects, policies, dependencies and existing scan history.

## Install

```bash
pnpm add @corsair-dev/semgrep
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.list` | `semgrep.api.deployments.list` | `read` | List deployments |
| `projects.getProject` | `semgrep.api.projects.getProject` | `read` | Get project details |
| `projects.listProjects` | `semgrep.api.projects.listProjects` | `read` | List all projects |
| `scans.getScan` | `semgrep.api.scans.getScan` | `read` | Get scan details |
| `scans.searchScans` | `semgrep.api.scans.searchScans` | `read` | List scans (beta) |
| `supplyChain.listDependencies` | `semgrep.api.supplyChain.listDependencies` | `read` | List dependencies |
| `supplyChain.listLockfilesForDependencies` | `semgrep.api.supplyChain.listLockfilesForDependencies` | `read` | List lockfiles in a given repository with dependencies |
| `supplyChain.listRepositoriesForDependencies` | `semgrep.api.supplyChain.listRepositoriesForDependencies` | `read` | List repositories with dependencies |
| `teams.checkRbacStatus` | `semgrep.api.teams.checkRbacStatus` | `read` | Check RBAC status |
| `teams.getDeploymentTeam` | `semgrep.api.teams.getDeploymentTeam` | `read` | Get a deployment RBAC team |
| `teams.listTeamRepos` | `semgrep.api.teams.listTeamRepos` | `read` | List an RBAC team's projects |
| `teams.listTeamUsers` | `semgrep.api.teams.listTeamUsers` | `read` | List an RBAC team's users |

## Auth

Web API token from Semgrep Settings → Tokens.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semgrep

## License

Apache-2.0
