# @corsair-dev/testrail

Manage TestRail projects, cases, milestones, test runs, plans and results.

## Install

```bash
pnpm add @corsair-dev/testrail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.getAttachmentsForCase` | `testrail.api.attachments.getAttachmentsForCase` | `read` | Get attachments for case |
| `attachments.getAttachmentsForPlan` | `testrail.api.attachments.getAttachmentsForPlan` | `read` | Get attachments for plan |
| `attachments.getAttachmentsForPlanEntry` | `testrail.api.attachments.getAttachmentsForPlanEntry` | `read` | Get attachments for plan entry |
| `attachments.getAttachmentsForRun` | `testrail.api.attachments.getAttachmentsForRun` | `read` | Get attachments for run |
| `attachments.getAttachmentsForTest` | `testrail.api.attachments.getAttachmentsForTest` | `read` | Get attachments for test |
| `bDDs.getBddsCount` | `testrail.api.bDDs.getBddsCount` | `read` | Get bdds count |
| `caseFields.addCaseField` | `testrail.api.caseFields.addCaseField` | `write` | Add case field |
| `caseFields.getCaseFields` | `testrail.api.caseFields.getCaseFields` | `read` | Get case fields |
| `cases.addCase` | `testrail.api.cases.addCase` | `write` | Add case |
| `cases.addCases` | `testrail.api.cases.addCases` | `write` | Add cases |
| `cases.copyCasesToSection` | `testrail.api.cases.copyCasesToSection` | `write` | Copy cases to section |
| `cases.getCase` | `testrail.api.cases.getCase` | `read` | Get case |
| `cases.getCases` | `testrail.api.cases.getCases` | `read` | Get cases |
| `cases.getCasesCount` | `testrail.api.cases.getCasesCount` | `read` | Get cases count |
| `cases.getHistoryForCase` | `testrail.api.cases.getHistoryForCase` | `read` | Get history for case |
| `cases.moveCasesToSection` | `testrail.api.cases.moveCasesToSection` | `destructive` | Move cases to section |
| `cases.updateCase` | `testrail.api.cases.updateCase` | `write` | Update case |
| `cases.updateCases` | `testrail.api.cases.updateCases` | `write` | Update cases |
| `caseTypes.getCaseTypes` | `testrail.api.caseTypes.getCaseTypes` | `read` | Get case types |
| `configurations.addConfig` | `testrail.api.configurations.addConfig` | `write` | Add config |
| `configurations.addConfigGroup` | `testrail.api.configurations.addConfigGroup` | `write` | Add config group |
| `configurations.getConfigs` | `testrail.api.configurations.getConfigs` | `read` | Get configs |
| `configurations.updateConfig` | `testrail.api.configurations.updateConfig` | `write` | Update config |
| `configurations.updateConfigGroup` | `testrail.api.configurations.updateConfigGroup` | `write` | Update config group |
| `datasets.addDataset` | `testrail.api.datasets.addDataset` | `write` | Add dataset |
| `datasets.getDataset` | `testrail.api.datasets.getDataset` | `read` | Get dataset |
| `datasets.getDatasets` | `testrail.api.datasets.getDatasets` | `read` | Get datasets |
| `datasets.updateDataset` | `testrail.api.datasets.updateDataset` | `write` | Update dataset |
| `groups.addGroup` | `testrail.api.groups.addGroup` | `write` | Add group |
| `groups.getGroup` | `testrail.api.groups.getGroup` | `read` | Get group |
| `groups.getGroups` | `testrail.api.groups.getGroups` | `read` | Get groups |
| `groups.updateGroup` | `testrail.api.groups.updateGroup` | `write` | Update group |
| `labels.getLabel` | `testrail.api.labels.getLabel` | `read` | Get label |
| `labels.getLabels` | `testrail.api.labels.getLabels` | `read` | Get labels |
| `milestones.addMilestone` | `testrail.api.milestones.addMilestone` | `write` | Add milestone |
| `milestones.getMilestone` | `testrail.api.milestones.getMilestone` | `read` | Get milestone |
| `milestones.getMilestones` | `testrail.api.milestones.getMilestones` | `read` | Get milestones |
| `milestones.updateMilestone` | `testrail.api.milestones.updateMilestone` | `write` | Update milestone |
| `plans.addPlan` | `testrail.api.plans.addPlan` | `write` | Add plan |
| `plans.addPlanEntry` | `testrail.api.plans.addPlanEntry` | `write` | Add plan entry |
| `plans.addRunToPlanEntry` | `testrail.api.plans.addRunToPlanEntry` | `write` | Add run to plan entry |
| `plans.closePlan` | `testrail.api.plans.closePlan` | `destructive` | Close plan |
| `plans.getPlan` | `testrail.api.plans.getPlan` | `read` | Get plan |
| `plans.getPlans` | `testrail.api.plans.getPlans` | `read` | Get plans |
| `plans.rerunPlan` | `testrail.api.plans.rerunPlan` | `destructive` | Rerun plan |
| `plans.updatePlan` | `testrail.api.plans.updatePlan` | `write` | Update plan |
| `plans.updatePlanEntry` | `testrail.api.plans.updatePlanEntry` | `write` | Update plan entry |
| `plans.updateRunInPlanEntry` | `testrail.api.plans.updateRunInPlanEntry` | `write` | Update run in plan entry |
| `priorities.getPriorities` | `testrail.api.priorities.getPriorities` | `read` | Get priorities |
| `projects.addProject` | `testrail.api.projects.addProject` | `write` | Add project |
| `projects.getProject` | `testrail.api.projects.getProject` | `read` | Get project |
| `projects.getProjects` | `testrail.api.projects.getProjects` | `read` | Get projects |
| `projects.updateProject` | `testrail.api.projects.updateProject` | `destructive` | Update project |
| `reportsAndCrossProjectReports.getCrossProjectReports` | `testrail.api.reportsAndCrossProjectReports.getCrossProjectReports` | `read` | Get cross project reports |
| `reportsAndCrossProjectReports.getReports` | `testrail.api.reportsAndCrossProjectReports.getReports` | `read` | Get reports |
| `reportsAndCrossProjectReports.runCrossProjectReport` | `testrail.api.reportsAndCrossProjectReports.runCrossProjectReport` | `destructive` | Run cross project report |
| `reportsAndCrossProjectReports.runReport` | `testrail.api.reportsAndCrossProjectReports.runReport` | `destructive` | Run report |
| `resultFields.getResultFields` | `testrail.api.resultFields.getResultFields` | `read` | Get result fields |
| `results.addResult` | `testrail.api.results.addResult` | `destructive` | Add result |
| `results.addResultForCase` | `testrail.api.results.addResultForCase` | `destructive` | Add result for case |
| `results.addResults` | `testrail.api.results.addResults` | `destructive` | Add results |
| `results.addResultsForCases` | `testrail.api.results.addResultsForCases` | `destructive` | Add results for cases |
| `results.editResult` | `testrail.api.results.editResult` | `destructive` | Edit result |
| `results.getResults` | `testrail.api.results.getResults` | `read` | Get results |
| `results.getResultsForCase` | `testrail.api.results.getResultsForCase` | `read` | Get results for case |
| `results.getResultsForRun` | `testrail.api.results.getResultsForRun` | `read` | Get results for run |
| `results.getTestStatesForRun` | `testrail.api.results.getTestStatesForRun` | `read` | Get test states for run |
| `results.updateResults` | `testrail.api.results.updateResults` | `destructive` | Update results |
| `roles.getRoles` | `testrail.api.roles.getRoles` | `read` | Get roles |
| `runs.addCasesToRun` | `testrail.api.runs.addCasesToRun` | `write` | Add cases to run |
| `runs.addRun` | `testrail.api.runs.addRun` | `write` | Add run |
| `runs.closeRun` | `testrail.api.runs.closeRun` | `destructive` | Close run |
| `runs.getRun` | `testrail.api.runs.getRun` | `read` | Get run |
| `runs.getRuns` | `testrail.api.runs.getRuns` | `read` | Get runs |
| `runs.rerunRun` | `testrail.api.runs.rerunRun` | `destructive` | Rerun run |
| `runs.updateRun` | `testrail.api.runs.updateRun` | `write` | Update run |
| `sections.addSection` | `testrail.api.sections.addSection` | `write` | Add section |
| `sections.getSection` | `testrail.api.sections.getSection` | `read` | Get section |
| `sections.getSections` | `testrail.api.sections.getSections` | `read` | Get sections |
| `sections.moveSection` | `testrail.api.sections.moveSection` | `destructive` | Move section |
| `sections.updateSection` | `testrail.api.sections.updateSection` | `write` | Update section |
| `sharedSteps.addSharedStep` | `testrail.api.sharedSteps.addSharedStep` | `write` | Add shared step |
| `sharedSteps.getSharedStep` | `testrail.api.sharedSteps.getSharedStep` | `read` | Get shared step |
| `sharedSteps.getSharedStepHistory` | `testrail.api.sharedSteps.getSharedStepHistory` | `read` | Get shared step history |
| `sharedSteps.getSharedSteps` | `testrail.api.sharedSteps.getSharedSteps` | `read` | Get shared steps |
| `sharedSteps.updateSharedStep` | `testrail.api.sharedSteps.updateSharedStep` | `write` | Update shared step |
| `statuses.getCaseStatuses` | `testrail.api.statuses.getCaseStatuses` | `read` | Get case statuses |
| `statuses.getStatuses` | `testrail.api.statuses.getStatuses` | `read` | Get statuses |
| `suites.addSuite` | `testrail.api.suites.addSuite` | `write` | Add suite |
| `suites.getSuite` | `testrail.api.suites.getSuite` | `read` | Get suite |
| `suites.getSuites` | `testrail.api.suites.getSuites` | `read` | Get suites |
| `suites.updateSuite` | `testrail.api.suites.updateSuite` | `write` | Update suite |
| `templates.getTemplates` | `testrail.api.templates.getTemplates` | `read` | Get templates |
| `tests.getTest` | `testrail.api.tests.getTest` | `read` | Get test |
| `tests.getTests` | `testrail.api.tests.getTests` | `read` | Get tests |
| `tests.updateTest` | `testrail.api.tests.updateTest` | `write` | Update test |
| `tests.updateTests` | `testrail.api.tests.updateTests` | `write` | Update tests |
| `users.addUser` | `testrail.api.users.addUser` | `destructive` | Add user |
| `users.getCurrentUser` | `testrail.api.users.getCurrentUser` | `read` | Get current user |
| `users.getUser` | `testrail.api.users.getUser` | `read` | Get user |
| `users.getUserByEmail` | `testrail.api.users.getUserByEmail` | `read` | Get user by email |
| `users.getUsers` | `testrail.api.users.getUsers` | `read` | Get users |
| `users.updateUser` | `testrail.api.users.updateUser` | `destructive` | Update user |
| `variables.addVariable` | `testrail.api.variables.addVariable` | `write` | Add variable |
| `variables.getVariables` | `testrail.api.variables.getVariables` | `read` | Get variables |
| `variables.updateVariable` | `testrail.api.variables.updateVariable` | `write` | Update variable |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/testrail

## License

Apache-2.0
