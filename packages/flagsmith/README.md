# @corsair-dev/flagsmith

Manage feature flags, projects, environments, segments, targeting rules and signed change notifications.

## Install

```bash
pnpm add @corsair-dev/flagsmith
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audit.get` | `flagsmith.api.audit.get` | `read` | Retrieve an audit log entry. |
| `audit.list` | `flagsmith.api.audit.list` | `read` | List audit. |
| `auditHooks.get` | `flagsmith.api.auditHooks.get` | `read` | Retrieve one audit hook. |
| `auditHooks.list` | `flagsmith.api.auditHooks.list` | `read` | List audit hooks. |
| `auditHooks.remove` | `flagsmith.api.auditHooks.remove` | `destructive` | Remove one audit hook. |
| `changes.create` | `flagsmith.api.changes.create` | `write` | Create one change. |
| `changes.get` | `flagsmith.api.changes.get` | `read` | Retrieve one change. |
| `changes.list` | `flagsmith.api.changes.list` | `read` | List changes. |
| `changes.remove` | `flagsmith.api.changes.remove` | `destructive` | Remove one change. |
| `changes.update` | `flagsmith.api.changes.update` | `write` | Update one change. |
| `cohorts.create` | `flagsmith.api.cohorts.create` | `destructive` | Create one cohort. |
| `cohorts.get` | `flagsmith.api.cohorts.get` | `read` | Retrieve one cohort. |
| `cohorts.list` | `flagsmith.api.cohorts.list` | `read` | List cohorts. |
| `cohorts.update` | `flagsmith.api.cohorts.update` | `destructive` | Update one cohort. |
| `environmentFlags.create` | `flagsmith.api.environmentFlags.create` | `destructive` | Create one environment flag. |
| `environmentFlags.createOverride` | `flagsmith.api.environmentFlags.createOverride` | `destructive` | Create override for environment flags. |
| `environmentFlags.get` | `flagsmith.api.environmentFlags.get` | `read` | Retrieve one environment flag. |
| `environmentFlags.list` | `flagsmith.api.environmentFlags.list` | `read` | List environment flags. |
| `environmentFlags.remove` | `flagsmith.api.environmentFlags.remove` | `destructive` | Remove one environment flag. |
| `environmentFlags.update` | `flagsmith.api.environmentFlags.update` | `destructive` | Update one environment flag. |
| `environmentHooks.list` | `flagsmith.api.environmentHooks.list` | `read` | List environment hooks. |
| `environmentHooks.remove` | `flagsmith.api.environmentHooks.remove` | `destructive` | Remove one environment hook. |
| `environments.byUuid` | `flagsmith.api.environments.byUuid` | `read` | Look up environments by UUID. |
| `environments.changes` | `flagsmith.api.environments.changes` | `read` | Changes for environments. |
| `environments.clone` | `flagsmith.api.environments.clone` | `destructive` | Clone for environments. |
| `environments.create` | `flagsmith.api.environments.create` | `destructive` | Create one environment. |
| `environments.get` | `flagsmith.api.environments.get` | `read` | Retrieve one environment. |
| `environments.list` | `flagsmith.api.environments.list` | `read` | List environments in a project. |
| `environments.metrics` | `flagsmith.api.environments.metrics` | `read` | Metrics for environments. |
| `environments.permissionDefinitions` | `flagsmith.api.environments.permissionDefinitions` | `read` | List available environment permission definitions. |
| `environments.remove` | `flagsmith.api.environments.remove` | `destructive` | Remove one environment. |
| `environments.traitKeys` | `flagsmith.api.environments.traitKeys` | `read` | Trait keys for environments. |
| `environments.update` | `flagsmith.api.environments.update` | `destructive` | Update one environment. |
| `experimentMetrics.get` | `flagsmith.api.experimentMetrics.get` | `read` | Retrieve one experiment metric. |
| `experimentMetrics.list` | `flagsmith.api.experimentMetrics.list` | `read` | List experiment metrics. |
| `experiments.allResults` | `flagsmith.api.experiments.allResults` | `read` | All results for experiments. |
| `experiments.exposures` | `flagsmith.api.experiments.exposures` | `read` | Exposures for experiments. |
| `experiments.get` | `flagsmith.api.experiments.get` | `read` | Retrieve one experiment. |
| `experiments.list` | `flagsmith.api.experiments.list` | `read` | List experiments. |
| `experiments.results` | `flagsmith.api.experiments.results` | `read` | Results for experiments. |
| `experimentTargets.get` | `flagsmith.api.experimentTargets.get` | `read` | Retrieve one experiment target. |
| `experimentTargets.list` | `flagsmith.api.experimentTargets.list` | `read` | List experiment targets. |
| `externalResources.get` | `flagsmith.api.externalResources.get` | `read` | Retrieve one external resource. |
| `externalResources.list` | `flagsmith.api.externalResources.list` | `read` | List external resources. |
| `features.byUuid` | `flagsmith.api.features.byUuid` | `read` | Look up features by UUID. |
| `features.codeReferences` | `flagsmith.api.features.codeReferences` | `read` | Code references for features. |
| `features.create` | `flagsmith.api.features.create` | `destructive` | Create one feature. |
| `features.dependencies` | `flagsmith.api.features.dependencies` | `read` | Dependencies for features. |
| `features.dependents` | `flagsmith.api.features.dependents` | `read` | Dependents for features. |
| `features.evaluations` | `flagsmith.api.features.evaluations` | `read` | Evaluations for features. |
| `features.exports` | `flagsmith.api.features.exports` | `read` | Exports for features. |
| `features.get` | `flagsmith.api.features.get` | `read` | Retrieve one feature. |
| `features.healthEvents` | `flagsmith.api.features.healthEvents` | `read` | Health events for features. |
| `features.healthProviders` | `flagsmith.api.features.healthProviders` | `read` | Health providers for features. |
| `features.imports` | `flagsmith.api.features.imports` | `read` | Imports for features. |
| `features.list` | `flagsmith.api.features.list` | `read` | List features. |
| `features.remove` | `flagsmith.api.features.remove` | `destructive` | Remove one feature. |
| `features.update` | `flagsmith.api.features.update` | `destructive` | Update one feature. |
| `featureSegments.byUuid` | `flagsmith.api.featureSegments.byUuid` | `read` | Look up feature segments by UUID. |
| `featureSegments.create` | `flagsmith.api.featureSegments.create` | `destructive` | Create one feature segment. |
| `featureSegments.get` | `flagsmith.api.featureSegments.get` | `read` | Retrieve one feature segment. |
| `featureSegments.list` | `flagsmith.api.featureSegments.list` | `read` | List feature segments. |
| `featureSegments.remove` | `flagsmith.api.featureSegments.remove` | `destructive` | Remove one feature segment. |
| `featureStates.byUuid` | `flagsmith.api.featureStates.byUuid` | `read` | Look up feature states by UUID. |
| `featureStates.create` | `flagsmith.api.featureStates.create` | `destructive` | Create one feature state. |
| `featureStates.list` | `flagsmith.api.featureStates.list` | `read` | List feature states. |
| `featureStates.update` | `flagsmith.api.featureStates.update` | `destructive` | Update one feature state. |
| `groups.get` | `flagsmith.api.groups.get` | `read` | Retrieve one group. |
| `groups.list` | `flagsmith.api.groups.list` | `read` | List groups. |
| `groups.summaries` | `flagsmith.api.groups.summaries` | `read` | Summaries for groups. |
| `identities.get` | `flagsmith.api.identities.get` | `read` | Retrieve one identitie. |
| `identities.list` | `flagsmith.api.identities.list` | `read` | List identities. |
| `metadataFields.get` | `flagsmith.api.metadataFields.get` | `read` | Retrieve one metadata field. |
| `metadataFields.list` | `flagsmith.api.metadataFields.list` | `read` | List metadata fields. |
| `multivariateOptions.create` | `flagsmith.api.multivariateOptions.create` | `destructive` | Create one multivariate option. |
| `multivariateOptions.get` | `flagsmith.api.multivariateOptions.get` | `read` | Retrieve one multivariate option. |
| `multivariateOptions.list` | `flagsmith.api.multivariateOptions.list` | `read` | List multivariate options. |
| `multivariateOptions.remove` | `flagsmith.api.multivariateOptions.remove` | `destructive` | Remove one multivariate option. |
| `multivariateOptions.update` | `flagsmith.api.multivariateOptions.update` | `destructive` | Update one multivariate option. |
| `organisations.byUuid` | `flagsmith.api.organisations.byUuid` | `read` | Look up organisations by UUID. |
| `organisations.get` | `flagsmith.api.organisations.get` | `read` | Retrieve one organisation. |
| `organisations.list` | `flagsmith.api.organisations.list` | `read` | List organisations. |
| `organisations.projects` | `flagsmith.api.organisations.projects` | `read` | Projects for organisations. |
| `organisations.totalUsage` | `flagsmith.api.organisations.totalUsage` | `read` | Total usage for organisations. |
| `organisations.usage` | `flagsmith.api.organisations.usage` | `read` | Usage for organisations. |
| `organisations.usageNotifications` | `flagsmith.api.organisations.usageNotifications` | `read` | Usage notifications for organisations. |
| `overrides.all` | `flagsmith.api.overrides.all` | `read` | All for overrides. |
| `overrides.create` | `flagsmith.api.overrides.create` | `destructive` | Create one override. |
| `overrides.get` | `flagsmith.api.overrides.get` | `read` | Retrieve one override. |
| `overrides.list` | `flagsmith.api.overrides.list` | `read` | List overrides. |
| `overrides.remove` | `flagsmith.api.overrides.remove` | `destructive` | Remove one override. |
| `overrides.update` | `flagsmith.api.overrides.update` | `destructive` | Update one override. |
| `pipelines.get` | `flagsmith.api.pipelines.get` | `read` | Retrieve one pipeline. |
| `pipelines.list` | `flagsmith.api.pipelines.list` | `read` | List pipelines. |
| `projectMetadata.get` | `flagsmith.api.projectMetadata.get` | `read` | Retrieve one project metadata. |
| `projectMetadata.list` | `flagsmith.api.projectMetadata.list` | `read` | List project metadata. |
| `projects.byUuid` | `flagsmith.api.projects.byUuid` | `read` | Look up projects by UUID. |
| `projects.create` | `flagsmith.api.projects.create` | `write` | Create one project. |
| `projects.environments` | `flagsmith.api.projects.environments` | `read` | Environments for projects. |
| `projects.get` | `flagsmith.api.projects.get` | `read` | Retrieve one project. |
| `projects.list` | `flagsmith.api.projects.list` | `read` | List projects. |
| `projects.permissionDefinitions` | `flagsmith.api.projects.permissionDefinitions` | `read` | List available project permission definitions. |
| `projects.remove` | `flagsmith.api.projects.remove` | `destructive` | Remove one project. |
| `projects.update` | `flagsmith.api.projects.update` | `write` | Update one project. |
| `roles.get` | `flagsmith.api.roles.get` | `read` | Retrieve one role. |
| `roles.list` | `flagsmith.api.roles.list` | `read` | List roles. |
| `segments.byUuid` | `flagsmith.api.segments.byUuid` | `read` | Look up segments by UUID. |
| `segments.clone` | `flagsmith.api.segments.clone` | `destructive` | Clone for segments. |
| `segments.create` | `flagsmith.api.segments.create` | `destructive` | Create one segment. |
| `segments.features` | `flagsmith.api.segments.features` | `read` | Features for segments. |
| `segments.get` | `flagsmith.api.segments.get` | `read` | Retrieve one segment. |
| `segments.list` | `flagsmith.api.segments.list` | `read` | List segments. |
| `segments.members` | `flagsmith.api.segments.members` | `read` | Members for segments. |
| `segments.remove` | `flagsmith.api.segments.remove` | `destructive` | Remove one segment. |
| `segments.update` | `flagsmith.api.segments.update` | `destructive` | Update one segment. |
| `tags.byUuid` | `flagsmith.api.tags.byUuid` | `read` | Look up tags by UUID. |
| `tags.create` | `flagsmith.api.tags.create` | `write` | Create one tag. |
| `tags.get` | `flagsmith.api.tags.get` | `read` | Retrieve one tag. |
| `tags.list` | `flagsmith.api.tags.list` | `read` | List tags. |
| `tags.remove` | `flagsmith.api.tags.remove` | `destructive` | Remove one tag. |
| `tags.update` | `flagsmith.api.tags.update` | `write` | Update one tag. |
| `traits.get` | `flagsmith.api.traits.get` | `read` | Retrieve one trait. |
| `traits.list` | `flagsmith.api.traits.list` | `read` | List traits. |
| `versions.create` | `flagsmith.api.versions.create` | `destructive` | Create one version. |
| `versions.get` | `flagsmith.api.versions.get` | `read` | Retrieve one version. |
| `versions.list` | `flagsmith.api.versions.list` | `read` | List versions. |
| `versions.publish` | `flagsmith.api.versions.publish` | `destructive` | Publish for versions. |
| `versions.remove` | `flagsmith.api.versions.remove` | `destructive` | Remove one version. |
| `versionStates.create` | `flagsmith.api.versionStates.create` | `destructive` | Create one version state. |
| `versionStates.list` | `flagsmith.api.versionStates.list` | `read` | List version states. |
| `versionStates.remove` | `flagsmith.api.versionStates.remove` | `destructive` | Remove one version state. |
| `versionStates.update` | `flagsmith.api.versionStates.update` | `destructive` | Update one version state. |

## Auth

Store a Flagsmith API key for each tenant or account before its first call.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/flagsmith

## License

Apache-2.0
