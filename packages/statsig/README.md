# @corsair-dev/statsig

Manage feature gates, experiments, dynamic configs, metrics, and project settings through the Statsig Console API.

## Install

```bash
pnpm add @corsair-dev/statsig
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.create` | `statsig.api.alerts.create` | `write` | Create Topline Alert. |
| `alerts.delete` | `statsig.api.alerts.delete` | `destructive` | Delete Topline Alert. |
| `alerts.events.get` | `statsig.api.alerts.events.get` | `read` | Read Topline Alert Event. |
| `alerts.events.list` | `statsig.api.alerts.events.list` | `read` | List Topline Alert Events. |
| `alerts.get` | `statsig.api.alerts.get` | `read` | Read Topline Alert (GET /console/v1/alerts/{id}). |
| `alerts.list` | `statsig.api.alerts.list` | `read` | List Topline Alerts (GET /console/v1/alerts). |
| `alerts.mute.create` | `statsig.api.alerts.mute.create` | `write` | Mute Topline Alert (POST /console/v1/alerts/{id}/mute). |
| `alerts.unmute.create` | `statsig.api.alerts.unmute.create` | `write` | Unmute Topline Alert. |
| `alerts.update` | `statsig.api.alerts.update` | `write` | Update Topline Alert. |
| `auditLogs.list` | `statsig.api.auditLogs.list` | `read` | List Audit Logs (GET /console/v1/audit_logs). |
| `autotunes.create` | `statsig.api.autotunes.create` | `write` | Create Autotune (POST /console/v1/autotunes). |
| `autotunes.delete` | `statsig.api.autotunes.delete` | `destructive` | Delete Autotune (DELETE /console/v1/autotunes/{id}). |
| `autotunes.get` | `statsig.api.autotunes.get` | `read` | Read Autotune (GET /console/v1/autotunes/{id}). |
| `autotunes.list` | `statsig.api.autotunes.list` | `read` | List Autotune (GET /console/v1/autotunes). |
| `autotunes.makeDecision.replace` | `statsig.api.autotunes.makeDecision.replace` | `write` | Finish Experiment Early. |
| `autotunes.overrides.create` | `statsig.api.autotunes.overrides.create` | `write` | Update Autotune Overrides. |
| `autotunes.overrides.delete` | `statsig.api.autotunes.overrides.delete` | `destructive` | Delete Autotune Overrides. |
| `autotunes.overrides.get` | `statsig.api.autotunes.overrides.get` | `read` | Get Autotune Overrides. |
| `autotunes.overrides.update` | `statsig.api.autotunes.overrides.update` | `write` | Partially Update Autotune Overrides. |
| `autotunes.overridesConditional.delete` | `statsig.api.autotunes.overridesConditional.delete` | `destructive` | Delete a Single Autotune Override. |
| `autotunes.overridesUserID.delete` | `statsig.api.autotunes.overridesUserID.delete` | `destructive` | Delete a Single Autotune User ID Override. |
| `autotunes.replace` | `statsig.api.autotunes.replace` | `write` | Fully Update Autotune. |
| `autotunes.reset` | `statsig.api.autotunes.reset` | `destructive` | Reset Experiment (PUT /console/v1/autotunes/{id}/reset). |
| `autotunes.reviews.create` | `statsig.api.autotunes.reviews.create` | `write` | Create Autotune Review. |
| `autotunes.reviews.delete` | `statsig.api.autotunes.reviews.delete` | `destructive` | Cancel Autotune Review. |
| `autotunes.reviews.get` | `statsig.api.autotunes.reviews.get` | `read` | Get Autotune Review (GET /console/v1/autotunes/{id}/reviews/{reviewID}). |
| `autotunes.reviews.list` | `statsig.api.autotunes.reviews.list` | `read` | List Autotune Reviews. |
| `autotunes.reviews.replace` | `statsig.api.autotunes.reviews.replace` | `write` | Edit Autotune Review. |
| `autotunes.reviewsApprove.replace` | `statsig.api.autotunes.reviewsApprove.replace` | `write` | Approve Autotune Review. |
| `autotunes.reviewsCommit.replace` | `statsig.api.autotunes.reviewsCommit.replace` | `destructive` | Commit Autotune Review. |
| `autotunes.reviewsReject.replace` | `statsig.api.autotunes.reviewsReject.replace` | `write` | Reject Autotune Review. |
| `autotunes.scheduleStart.create` | `statsig.api.autotunes.scheduleStart.create` | `write` | Schedule Autotune Start. |
| `autotunes.start` | `statsig.api.autotunes.start` | `write` | Start Autotune Experiment. |
| `autotunes.team.replace` | `statsig.api.autotunes.team.replace` | `write` | Update Autotune Team. |
| `autotunes.update` | `statsig.api.autotunes.update` | `write` | Partially Update Autotune. |
| `changeValidation.create` | `statsig.api.changeValidation.create` | `destructive` | Change Validation (POST /console/v1/change_validation). |
| `changeValidation.message.update` | `statsig.api.changeValidation.message.update` | `write` | Update change validation message. |
| `company.list` | `statsig.api.company.list` | `read` | Get Company Info (GET /console/v1/company). |
| `dashboards.create` | `statsig.api.dashboards.create` | `write` | Create Dashboard (POST /console/v1/dashboards). |
| `dashboards.get` | `statsig.api.dashboards.get` | `read` | Read Dashboard (GET /console/v1/dashboards/{id}). |
| `dashboards.list` | `statsig.api.dashboards.list` | `read` | List Dashboards (GET /console/v1/dashboards). |
| `dashboards.update` | `statsig.api.dashboards.update` | `write` | Update Dashboard (PATCH /console/v1/dashboards/{id}). |
| `dashboards.widgets.create` | `statsig.api.dashboards.widgets.create` | `write` | Add Widgets to Dashboard. |
| `dashboards.widgets.delete` | `statsig.api.dashboards.widgets.delete` | `destructive` | Delete Dashboard Widget. |
| `dashboards.widgets.replace` | `statsig.api.dashboards.widgets.replace` | `destructive` | Replace Widgets on Dashboard. |
| `dashboards.widgets.update` | `statsig.api.dashboards.widgets.update` | `write` | Update Dashboard Widget. |
| `dashboards.widgetsResults.get` | `statsig.api.dashboards.widgetsResults.get` | `read` | Read Dashboard Widget Results. |
| `dynamicConfigs.archive.replace` | `statsig.api.dynamicConfigs.archive.replace` | `write` | Archive Dynamic Config. |
| `dynamicConfigs.create` | `statsig.api.dynamicConfigs.create` | `write` | Create Dynamic Config. |
| `dynamicConfigs.delete` | `statsig.api.dynamicConfigs.delete` | `destructive` | Delete Dynamic Config. |
| `dynamicConfigs.disable` | `statsig.api.dynamicConfigs.disable` | `write` | Disable Dynamic Config. |
| `dynamicConfigs.eligibleReviewers.get` | `statsig.api.dynamicConfigs.eligibleReviewers.get` | `read` | Get Eligible Reviewers. |
| `dynamicConfigs.enable` | `statsig.api.dynamicConfigs.enable` | `write` | Enable Dynamic Config. |
| `dynamicConfigs.get` | `statsig.api.dynamicConfigs.get` | `read` | Get Dynamic Config (GET /console/v1/dynamic_configs/{id}). |
| `dynamicConfigs.list` | `statsig.api.dynamicConfigs.list` | `read` | List Dynamic Configs. |
| `dynamicConfigs.replace` | `statsig.api.dynamicConfigs.replace` | `write` | Fully Update Dynamic Config. |
| `dynamicConfigs.reviews.create` | `statsig.api.dynamicConfigs.reviews.create` | `write` | Create Dynamic Config Review. |
| `dynamicConfigs.reviews.delete` | `statsig.api.dynamicConfigs.reviews.delete` | `destructive` | Cancel Dynamic Config Review. |
| `dynamicConfigs.reviews.get` | `statsig.api.dynamicConfigs.reviews.get` | `read` | Get Dynamic Config Review. |
| `dynamicConfigs.reviews.list` | `statsig.api.dynamicConfigs.reviews.list` | `read` | List Dynamic Config Reviews. |
| `dynamicConfigs.reviews.replace` | `statsig.api.dynamicConfigs.reviews.replace` | `write` | Edit Dynamic Config Review. |
| `dynamicConfigs.reviewsApprove.replace` | `statsig.api.dynamicConfigs.reviewsApprove.replace` | `write` | Approve Dynamic Config Review. |
| `dynamicConfigs.reviewsCommit.replace` | `statsig.api.dynamicConfigs.reviewsCommit.replace` | `destructive` | Commit Dynamic Config Review. |
| `dynamicConfigs.reviewsReject.replace` | `statsig.api.dynamicConfigs.reviewsReject.replace` | `write` | Reject Dynamic Config Review. |
| `dynamicConfigs.rule.delete` | `statsig.api.dynamicConfigs.rule.delete` | `destructive` | Delete Dynamic Config Rule. |
| `dynamicConfigs.rule.get` | `statsig.api.dynamicConfigs.rule.get` | `read` | Get Specific Dynamic Config Rule. |
| `dynamicConfigs.rule.update` | `statsig.api.dynamicConfigs.rule.update` | `write` | Update Dynamic Config Rule By Id. |
| `dynamicConfigs.rules.get` | `statsig.api.dynamicConfigs.rules.get` | `read` | Get Dynamic Config Rules. |
| `dynamicConfigs.unarchive.replace` | `statsig.api.dynamicConfigs.unarchive.replace` | `write` | Unarchive Dynamic Config. |
| `dynamicConfigs.update` | `statsig.api.dynamicConfigs.update` | `write` | Partially Update Dynamic Config. |
| `dynamicConfigs.versions.list` | `statsig.api.dynamicConfigs.versions.list` | `read` | List Dynamic Config Versions. |
| `environments.create` | `statsig.api.environments.create` | `write` | Update Environments (POST /console/v1/environments). |
| `environments.list` | `statsig.api.environments.list` | `read` | Get Environments (GET /console/v1/environments). |
| `evalDatasets.create` | `statsig.api.evalDatasets.create` | `write` | Create Eval Dataset (POST /console/v1/eval_datasets). |
| `evalDatasets.delete` | `statsig.api.evalDatasets.delete` | `destructive` | Delete Eval Dataset (DELETE /console/v1/eval_datasets/{name}). |
| `evalDatasets.get` | `statsig.api.evalDatasets.get` | `read` | Get Eval Dataset (GET /console/v1/eval_datasets/{name}). |
| `evalDatasets.list` | `statsig.api.evalDatasets.list` | `read` | List Eval Datasets (GET /console/v1/eval_datasets). |
| `evalDatasets.rows.list` | `statsig.api.evalDatasets.rows.list` | `read` | List Eval Dataset Rows. |
| `evalDatasets.update` | `statsig.api.evalDatasets.update` | `write` | Update Eval Dataset (partial). |
| `evalGraders.create` | `statsig.api.evalGraders.create` | `write` | Create Eval Grader (POST /console/v1/eval_graders). |
| `evalGraders.delete` | `statsig.api.evalGraders.delete` | `destructive` | Delete Eval Grader (DELETE /console/v1/eval_graders/{name}). |
| `evalGraders.get` | `statsig.api.evalGraders.get` | `read` | Get Eval Grader (GET /console/v1/eval_graders/{name}). |
| `evalGraders.list` | `statsig.api.evalGraders.list` | `read` | List Eval Graders (GET /console/v1/eval_graders). |
| `evalGraders.update` | `statsig.api.evalGraders.update` | `write` | Update Eval Grader (partial). |
| `evals.create` | `statsig.api.evals.create` | `write` | Create Eval (POST /console/v1/evals). |
| `evals.delete` | `statsig.api.evals.delete` | `destructive` | Delete Eval (DELETE /console/v1/evals/{name}). |
| `evals.get` | `statsig.api.evals.get` | `read` | Get Eval (GET /console/v1/evals/{name}). |
| `evals.list` | `statsig.api.evals.list` | `read` | List Evals (GET /console/v1/evals). |
| `evals.replace` | `statsig.api.evals.replace` | `destructive` | Create Eval Run (POST /console/v1/evals/{name}). |
| `evals.runs.get` | `statsig.api.evals.runs.get` | `read` | Get Eval Run (GET /console/v1/evals/{name}/runs/{runId}). |
| `evals.runs.list` | `statsig.api.evals.runs.list` | `read` | List Eval Runs (GET /console/v1/evals/{name}/runs). |
| `evals.runsResults.get` | `statsig.api.evals.runsResults.get` | `read` | Get Eval Run Results. |
| `evals.runsResultsRows.list` | `statsig.api.evals.runsResultsRows.list` | `read` | List Eval Run Result Rows. |
| `evals.sendResults.create` | `statsig.api.evals.sendResults.create` | `destructive` | Send eval results (POST /console/v1/evals/send_results/{name}). |
| `events.get` | `statsig.api.events.get` | `read` | Get specific events (GET /console/v1/events/{eventName}). |
| `events.list` | `statsig.api.events.list` | `read` | List Events (GET /console/v1/events). |
| `events.metrics.list` | `statsig.api.events.metrics.list` | `read` | Get metrics using event name. |
| `experiments.abandon.replace` | `statsig.api.experiments.abandon.replace` | `write` | Abandon Experiment (PUT /console/v1/experiments/{id}/abandon). |
| `experiments.alerts.get` | `statsig.api.experiments.alerts.get` | `read` | Get Experiment Guardrail Alert Statuses. |
| `experiments.alertsResolve.create` | `statsig.api.experiments.alertsResolve.create` | `write` | Resolve Metric Rollout Alert. |
| `experiments.allVariantPulseResults.list` | `statsig.api.experiments.allVariantPulseResults.list` | `read` | Retrieve All-Variant Pulse Results. |
| `experiments.archive.replace` | `statsig.api.experiments.archive.replace` | `write` | Archive Experiment (PUT /console/v1/experiments/{id}/archive). |
| `experiments.assignmentSource.create` | `statsig.api.experiments.assignmentSource.create` | `write` | Post Assignment Source. |
| `experiments.assignmentSource.delete` | `statsig.api.experiments.assignmentSource.delete` | `destructive` | Delete Assignment Source. |
| `experiments.assignmentSource.update` | `statsig.api.experiments.assignmentSource.update` | `write` | Patch Assignment Source. |
| `experiments.assignmentSources.create` | `statsig.api.experiments.assignmentSources.create` | `write` | Create Assignment Source. |
| `experiments.assignmentSources.list` | `statsig.api.experiments.assignmentSources.list` | `read` | List Assignment Sources. |
| `experiments.cancelScheduledStop.create` | `statsig.api.experiments.cancelScheduledStop.create` | `write` | Cancel Scheduled Experiment Stop. |
| `experiments.codeCleanup.create` | `statsig.api.experiments.codeCleanup.create` | `write` | Start Experiment Code Cleanup. |
| `experiments.context.get` | `statsig.api.experiments.context.get` | `read` | Get Experiment Context. |
| `experiments.create` | `statsig.api.experiments.create` | `write` | Create Experiment (POST /console/v1/experiments). |
| `experiments.cumulativeExposures.get` | `statsig.api.experiments.cumulativeExposures.get` | `read` | Retrieve cumulative exposures. |
| `experiments.deferDecision.replace` | `statsig.api.experiments.deferDecision.replace` | `write` | Conclude Experiment & Defer Decision. |
| `experiments.delete` | `statsig.api.experiments.delete` | `destructive` | Delete Experiment (DELETE /console/v1/experiments/{id}). |
| `experiments.diagnosticsChecks.get` | `statsig.api.experiments.diagnosticsChecks.get` | `read` | Retrieve Experiment Checks Diagnostics. |
| `experiments.dimensionalExposures.get` | `statsig.api.experiments.dimensionalExposures.get` | `read` | Retrieve Exposures By Dimension. |
| `experiments.disableGroups.create` | `statsig.api.experiments.disableGroups.create` | `write` | Disable Experiment Groups. |
| `experiments.editScheduledStop.create` | `statsig.api.experiments.editScheduledStop.create` | `write` | Edit Scheduled Experiment Stop. |
| `experiments.eligibleReviewers.get` | `statsig.api.experiments.eligibleReviewers.get` | `read` | Get Eligible Reviewers. |
| `experiments.enableGroups.create` | `statsig.api.experiments.enableGroups.create` | `write` | Enable Experiment Groups. |
| `experiments.entityProperties.create` | `statsig.api.experiments.entityProperties.create` | `write` | Create Entity Property Source. |
| `experiments.entityProperties.list` | `statsig.api.experiments.entityProperties.list` | `read` | List Entity Property Sources. |
| `experiments.entityProperty.create` | `statsig.api.experiments.entityProperty.create` | `write` | Post Entity Property Source. |
| `experiments.entityProperty.delete` | `statsig.api.experiments.entityProperty.delete` | `destructive` | Delete Entity Property Source. |
| `experiments.entityProperty.get` | `statsig.api.experiments.entityProperty.get` | `read` | Get Entity Property Source. |
| `experiments.entityProperty.update` | `statsig.api.experiments.entityProperty.update` | `write` | Patch Entity Property Source. |
| `experiments.get` | `statsig.api.experiments.get` | `read` | Get Experiment (GET /console/v1/experiments/{id}). |
| `experiments.list` | `statsig.api.experiments.list` | `read` | List Experiments (GET /console/v1/experiments). |
| `experiments.loadPulse.create` | `statsig.api.experiments.loadPulse.create` | `write` | Load Pulse (Warehouse Native). |
| `experiments.makeDecision.replace` | `statsig.api.experiments.makeDecision.replace` | `write` | Finish Experiment Early. |
| `experiments.metricBackfills.get` | `statsig.api.experiments.metricBackfills.get` | `read` | Get Experiment Metric Backfills. |
| `experiments.overrides.create` | `statsig.api.experiments.overrides.create` | `write` | Update Experiment Overrides. |
| `experiments.overrides.delete` | `statsig.api.experiments.overrides.delete` | `destructive` | Delete Experiment Overrides. |
| `experiments.overrides.get` | `statsig.api.experiments.overrides.get` | `read` | Get Experiment Overrides. |
| `experiments.overrides.update` | `statsig.api.experiments.overrides.update` | `write` | Partially Update Experiment Overrides. |
| `experiments.overridesConditional.delete` | `statsig.api.experiments.overridesConditional.delete` | `destructive` | Delete a Single Experiment Override. |
| `experiments.overridesUserID.delete` | `statsig.api.experiments.overridesUserID.delete` | `destructive` | Delete a Single Experiment User ID Override. |
| `experiments.pulseLoadHistory.get` | `statsig.api.experiments.pulseLoadHistory.get` | `read` | Get Pulse Load History Details (Warehouse Native). |
| `experiments.pulseLoadHistory.list` | `statsig.api.experiments.pulseLoadHistory.list` | `read` | Pulse Load History (Warehouse Native). |
| `experiments.pulseLoadHistoryCancel.create` | `statsig.api.experiments.pulseLoadHistoryCancel.create` | `write` | Cancel Pulse Load (Warehouse Native). |
| `experiments.pulseMetricResult.get` | `statsig.api.experiments.pulseMetricResult.get` | `read` | Retrieve Pulse Metric Result. |
| `experiments.pulseResults.get` | `statsig.api.experiments.pulseResults.get` | `read` | Retrieve Pulse Results (Beta). |
| `experiments.qualifyingEvents.create` | `statsig.api.experiments.qualifyingEvents.create` | `write` | Create Qualifying Event. |
| `experiments.qualifyingEvents.delete` | `statsig.api.experiments.qualifyingEvents.delete` | `destructive` | Delete Qualifying Event. |
| `experiments.qualifyingEvents.get` | `statsig.api.experiments.qualifyingEvents.get` | `read` | Read Qualifying Event. |
| `experiments.qualifyingEvents.list` | `statsig.api.experiments.qualifyingEvents.list` | `read` | List qualifying event. |
| `experiments.qualifyingEvents.replace` | `statsig.api.experiments.qualifyingEvents.replace` | `write` | Update Qualifying Event. |
| `experiments.replace` | `statsig.api.experiments.replace` | `write` | Fully Update Experiment. |
| `experiments.reset` | `statsig.api.experiments.reset` | `destructive` | Reset Experiment (PUT /console/v1/experiments/{id}/reset). |
| `experiments.restartAsNew.create` | `statsig.api.experiments.restartAsNew.create` | `write` | Restart As New Experiment. |
| `experiments.reviews.create` | `statsig.api.experiments.reviews.create` | `write` | Create Experiment Review. |
| `experiments.reviews.delete` | `statsig.api.experiments.reviews.delete` | `destructive` | Cancel Experiment Review. |
| `experiments.reviews.get` | `statsig.api.experiments.reviews.get` | `read` | Get Experiment Review. |
| `experiments.reviews.list` | `statsig.api.experiments.reviews.list` | `read` | List Experiment Reviews. |
| `experiments.reviews.replace` | `statsig.api.experiments.reviews.replace` | `write` | Edit Experiment Review. |
| `experiments.reviewsApprove.replace` | `statsig.api.experiments.reviewsApprove.replace` | `write` | Approve Experiment Review. |
| `experiments.reviewsCommit.replace` | `statsig.api.experiments.reviewsCommit.replace` | `destructive` | Commit Experiment Review. |
| `experiments.reviewsReject.replace` | `statsig.api.experiments.reviewsReject.replace` | `write` | Reject Experiment Review. |
| `experiments.scheduleStart.create` | `statsig.api.experiments.scheduleStart.create` | `write` | Schedule Experiment Start. |
| `experiments.scheduleStop.create` | `statsig.api.experiments.scheduleStop.create` | `write` | Schedule Experiment Stop. |
| `experiments.start` | `statsig.api.experiments.start` | `write` | Start Experiment (PUT /console/v1/experiments/{id}/start). |
| `experiments.summaryCharts.get` | `statsig.api.experiments.summaryCharts.get` | `read` | Retrieve Experiment Summary Charts (Beta). |
| `experiments.unarchive.replace` | `statsig.api.experiments.unarchive.replace` | `write` | Unarchive Experiment. |
| `experiments.update` | `statsig.api.experiments.update` | `write` | Partially Update Experiment. |
| `experiments.versions.list` | `statsig.api.experiments.versions.list` | `read` | List Experiment Versions. |
| `exports.getStatus` | `statsig.api.exports.getStatus` | `read` | List warehouse export status. |
| `exposureCount.list` | `statsig.api.exposureCount.list` | `read` | Read Exposure Event Count. |
| `gates.alertsResolve.create` | `statsig.api.gates.alertsResolve.create` | `write` | Resolve Metric Rollout Alert. |
| `gates.archive.replace` | `statsig.api.gates.archive.replace` | `write` | Archive Gate (PUT /console/v1/gates/{id}/archive). |
| `gates.checks.get` | `statsig.api.gates.checks.get` | `read` | Read Gate Checks (GET /console/v1/gates/{id}/checks). |
| `gates.codeCleanup.create` | `statsig.api.gates.codeCleanup.create` | `write` | Start Gate Code Cleanup. |
| `gates.create` | `statsig.api.gates.create` | `write` | Create Gate (POST /console/v1/gates). |
| `gates.delete` | `statsig.api.gates.delete` | `destructive` | Delete Gates (DELETE /console/v1/gates/{id}). |
| `gates.disable` | `statsig.api.gates.disable` | `write` | Disable Gate (PUT /console/v1/gates/{id}/disable). |
| `gates.dynamicConfigReferences.list` | `statsig.api.gates.dynamicConfigReferences.list` | `read` | List Dynamic Config References. |
| `gates.eligibleReviewers.get` | `statsig.api.gates.eligibleReviewers.get` | `read` | Get Eligible Reviewers. |
| `gates.enable` | `statsig.api.gates.enable` | `write` | Enable Gate (PUT /console/v1/gates/{id}/enable). |
| `gates.experimentReferences.list` | `statsig.api.gates.experimentReferences.list` | `read` | List Experiment References. |
| `gates.gateReferences.list` | `statsig.api.gates.gateReferences.list` | `read` | List Gate References. |
| `gates.get` | `statsig.api.gates.get` | `read` | Read Gate (GET /console/v1/gates/{id}). |
| `gates.launch.replace` | `statsig.api.gates.launch.replace` | `write` | Launch Gate (PUT /console/v1/gates/{id}/launch). |
| `gates.list` | `statsig.api.gates.list` | `read` | List Gates (GET /console/v1/gates). |
| `gates.loadPulse.create` | `statsig.api.gates.loadPulse.create` | `write` | Load Pulse Gate (POST /console/v1/gates/{id}/load_pulse). |
| `gates.overrides.create` | `statsig.api.gates.overrides.create` | `write` | Update Gate Overrides. |
| `gates.overrides.delete` | `statsig.api.gates.overrides.delete` | `destructive` | Delete Gate Overrides. |
| `gates.overrides.get` | `statsig.api.gates.overrides.get` | `read` | Get Gate Override (GET /console/v1/gates/{id}/overrides). |
| `gates.overrides.update` | `statsig.api.gates.overrides.update` | `write` | Add Gate Overrides (PATCH /console/v1/gates/{id}/overrides). |
| `gates.overridesUserID.delete` | `statsig.api.gates.overridesUserID.delete` | `destructive` | Delete a Single Gate User ID Override. |
| `gates.replace` | `statsig.api.gates.replace` | `write` | Fully Update Gates (POST /console/v1/gates/{id}). |
| `gates.reviews.create` | `statsig.api.gates.reviews.create` | `write` | Create Gate Review (POST /console/v1/gates/{id}/reviews). |
| `gates.reviews.delete` | `statsig.api.gates.reviews.delete` | `destructive` | Cancel Gate Review (DELETE /console/v1/gates/{id}/reviews/{reviewID}). |
| `gates.reviews.get` | `statsig.api.gates.reviews.get` | `read` | Get Gate Review (GET /console/v1/gates/{id}/reviews/{reviewID}). |
| `gates.reviews.list` | `statsig.api.gates.reviews.list` | `read` | List Gate Reviews (GET /console/v1/gates/{id}/reviews). |
| `gates.reviews.replace` | `statsig.api.gates.reviews.replace` | `write` | Edit Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}). |
| `gates.reviewsApprove.replace` | `statsig.api.gates.reviewsApprove.replace` | `write` | Approve Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/approve). |
| `gates.reviewsCommit.replace` | `statsig.api.gates.reviewsCommit.replace` | `destructive` | Commit Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/commit). |
| `gates.reviewsReject.replace` | `statsig.api.gates.reviewsReject.replace` | `write` | Reject Gate Review (PUT /console/v1/gates/{id}/reviews/{reviewID}/reject). |
| `gates.rule.create` | `statsig.api.gates.rule.create` | `write` | Add Gate Rule (POST /console/v1/gates/{id}/rule). |
| `gates.rules.delete` | `statsig.api.gates.rules.delete` | `destructive` | Delete Gate Rule (DELETE /console/v1/gates/{id}/rules/{ruleID}). |
| `gates.rules.get` | `statsig.api.gates.rules.get` | `read` | Read Gate Rules (GET /console/v1/gates/{id}/rules). |
| `gates.rules.update` | `statsig.api.gates.rules.update` | `write` | Update Gate Rules (PATCH /console/v1/gates/{id}/rules/{ruleID}). |
| `gates.rulesPulseLoadHistory.list` | `statsig.api.gates.rulesPulseLoadHistory.list` | `read` | Pulse Load History (Warehouse Native). |
| `gates.rulesPulseResults.get` | `statsig.api.gates.rulesPulseResults.get` | `read` | Retrieve Pulse Results. |
| `gates.unarchive.replace` | `statsig.api.gates.unarchive.replace` | `write` | Unarchive Gate (PUT /console/v1/gates/{id}/unarchive). |
| `gates.update` | `statsig.api.gates.update` | `write` | Partially Update Gates. |
| `gates.versions.list` | `statsig.api.gates.versions.list` | `read` | List Gate Versions (GET /console/v1/gates/{id}/versions). |
| `holdouts.create` | `statsig.api.holdouts.create` | `write` | Create holdout (POST /console/v1/holdouts). |
| `holdouts.delete` | `statsig.api.holdouts.delete` | `destructive` | Delete holdout by id. |
| `holdouts.get` | `statsig.api.holdouts.get` | `read` | Get holdout by id (GET /console/v1/holdouts/{id}). |
| `holdouts.list` | `statsig.api.holdouts.list` | `read` | List Holdouts (GET /console/v1/holdouts). |
| `holdouts.overrides.create` | `statsig.api.holdouts.overrides.create` | `write` | Update Holdout Overrides. |
| `holdouts.overrides.delete` | `statsig.api.holdouts.overrides.delete` | `destructive` | Remove Holdout Overrides. |
| `holdouts.overrides.get` | `statsig.api.holdouts.overrides.get` | `read` | Read Holdout Overrides. |
| `holdouts.overrides.update` | `statsig.api.holdouts.overrides.update` | `write` | Add Holdout Overrides. |
| `holdouts.pulseResults.get` | `statsig.api.holdouts.pulseResults.get` | `read` | Retrieve Pulse Results. |
| `holdouts.replace` | `statsig.api.holdouts.replace` | `write` | Update holdout by id. |
| `holdouts.team.replace` | `statsig.api.holdouts.team.replace` | `write` | Update Holdout Team (PUT /console/v1/holdouts/{id}/team). |
| `holdouts.update` | `statsig.api.holdouts.update` | `write` | Partially update holdout by id. |
| `ingestion.backfill.create` | `statsig.api.ingestion.backfill.create` | `write` | Backfill Ingestion (POST /console/v1/ingestion/backfill). |
| `ingestion.connectionDatabricks.create` | `statsig.api.ingestion.connectionDatabricks.create` | `write` | Create Ingestion Databricks. |
| `ingestion.create` | `statsig.api.ingestion.create` | `write` | Create Ingestion Source. |
| `ingestion.delete` | `statsig.api.ingestion.delete` | `destructive` | Delete Ingestion Source. |
| `ingestion.eventsCount.get` | `statsig.api.ingestion.eventsCount.get` | `read` | Get Ingestion Event Count. |
| `ingestion.eventsDelta.get` | `statsig.api.ingestion.eventsDelta.get` | `read` | Get Ingestion Event Delta Ledger. |
| `ingestion.getStatus` | `statsig.api.ingestion.getStatus` | `read` | List Ingestions Status. |
| `ingestion.list` | `statsig.api.ingestion.list` | `read` | Read Ingestion (GET /console/v1/ingestion). |
| `ingestion.runs.get` | `statsig.api.ingestion.runs.get` | `read` | Read Ingestion Run (GET /console/v1/ingestion/runs/{id}). |
| `ingestion.runs.list` | `statsig.api.ingestion.runs.list` | `read` | List Ingestion Runs (GET /console/v1/ingestion/runs). |
| `ingestion.schedule.create` | `statsig.api.ingestion.schedule.create` | `write` | Update Ingestion Schedule. |
| `ingestion.schedule.get` | `statsig.api.ingestion.schedule.get` | `read` | Read Ingestion Schedule. |
| `ingestion.update` | `statsig.api.ingestion.update` | `write` | Update Ingestion Source. |
| `keys.create` | `statsig.api.keys.create` | `write` | Create Key (POST /console/v1/keys). |
| `keys.deactivate` | `statsig.api.keys.deactivate` | `write` | Deactivate Key (PATCH /console/v1/keys/{id}/deactivate). |
| `keys.delete` | `statsig.api.keys.delete` | `destructive` | Delete Key (DELETE /console/v1/keys/{id}). |
| `keys.get` | `statsig.api.keys.get` | `read` | Read Key (GET /console/v1/keys/{id}). |
| `keys.list` | `statsig.api.keys.list` | `read` | List Keys (GET /console/v1/keys). |
| `keys.rotate` | `statsig.api.keys.rotate` | `destructive` | Rotate Key (PATCH /console/v1/keys/{id}/rotate). |
| `keys.update` | `statsig.api.keys.update` | `write` | Update Key (PATCH /console/v1/keys/{id}). |
| `layers.create` | `statsig.api.layers.create` | `write` | Create a Layer (POST /console/v1/layers). |
| `layers.delete` | `statsig.api.layers.delete` | `destructive` | Delete a layer (DELETE /console/v1/layers/{id}). |
| `layers.experiments.list` | `statsig.api.layers.experiments.list` | `read` | Lineage: List Experiment related to Layer. |
| `layers.get` | `statsig.api.layers.get` | `read` | Get one layer (GET /console/v1/layers/{id}). |
| `layers.list` | `statsig.api.layers.list` | `read` | Get Layers (GET /console/v1/layers). |
| `layers.overrides.create` | `statsig.api.layers.overrides.create` | `write` | Update Layer Overrides. |
| `layers.overrides.delete` | `statsig.api.layers.overrides.delete` | `destructive` | Delete Layer Overrides. |
| `layers.overrides.get` | `statsig.api.layers.overrides.get` | `read` | Get Layer Overrides (GET /console/v1/layers/{id}/overrides). |
| `layers.overrides.update` | `statsig.api.layers.overrides.update` | `write` | Add Layer Overrides (PATCH /console/v1/layers/{id}/overrides). |
| `layers.overridesConditional.delete` | `statsig.api.layers.overridesConditional.delete` | `destructive` | Delete a Single Layer Override. |
| `layers.overridesUserID.delete` | `statsig.api.layers.overridesUserID.delete` | `destructive` | Delete a Single Layer User ID Override. |
| `layers.replace` | `statsig.api.layers.replace` | `write` | Update a layer (POST /console/v1/layers/{id}). |
| `layers.team.replace` | `statsig.api.layers.team.replace` | `write` | Update Layer Team (PUT /console/v1/layers/{id}/team). |
| `layers.update` | `statsig.api.layers.update` | `write` | Partially update a layer. |
| `logs.list` | `statsig.api.logs.list` | `read` | List recent events for the Logs Explorer. |
| `metrics.cancelArchive.replace` | `statsig.api.metrics.cancelArchive.replace` | `write` | Cancel archive a metric. |
| `metrics.create` | `statsig.api.metrics.create` | `write` | Create Metric (POST /console/v1/metrics). |
| `metrics.delete` | `statsig.api.metrics.delete` | `destructive` | Delete a metric (DELETE /console/v1/metrics/{id}). |
| `metrics.experiments.list` | `statsig.api.metrics.experiments.list` | `read` | Lineage: List experiments related to Metric. |
| `metrics.get` | `statsig.api.metrics.get` | `read` | Read Metric Definition. |
| `metrics.getByNameAndType` | `statsig.api.metrics.getByNameAndType` | `read` | Read Metric Definition by Name. |
| `metrics.list.list` | `statsig.api.metrics.list.list` | `read` | List all Metrics (GET /console/v1/metrics/list). |
| `metrics.listIncluded` | `statsig.api.metrics.listIncluded` | `read` | Read Single Metric Value. |
| `metrics.metricSource.create` | `statsig.api.metrics.metricSource.create` | `write` | Create Metric Source. |
| `metrics.metricSource.delete` | `statsig.api.metrics.metricSource.delete` | `destructive` | Delete Metric Source. |
| `metrics.metricSource.get` | `statsig.api.metrics.metricSource.get` | `read` | Read Metric Source (GET /console/v1/metrics/metric_source/{name}). |
| `metrics.metricSource.replace` | `statsig.api.metrics.metricSource.replace` | `write` | Update Metric Source. |
| `metrics.metricSourceList.list` | `statsig.api.metrics.metricSourceList.list` | `read` | List metric source (GET /console/v1/metrics/metric_source/list). |
| `metrics.metricSourceMetrics.list` | `statsig.api.metrics.metricSourceMetrics.list` | `read` | Read Metric Source Metrics. |
| `metrics.reload.create` | `statsig.api.metrics.reload.create` | `write` | Reload metric data (POST /console/v1/metrics/{id}/reload). |
| `metrics.replace` | `statsig.api.metrics.replace` | `write` | Update a metric (POST /console/v1/metrics/{id}). |
| `metrics.scheduleArchive.replace` | `statsig.api.metrics.scheduleArchive.replace` | `write` | Schedule a metric archive. |
| `metrics.sql.get` | `statsig.api.metrics.sql.get` | `read` | Get SQL for a metric. |
| `metrics.unarchive.replace` | `statsig.api.metrics.unarchive.replace` | `write` | Unarchive a metric (PUT /console/v1/metrics/{id}/unarchive). |
| `metrics.values.list` | `statsig.api.metrics.values.list` | `read` | List All Metric Values. |
| `overrides.list` | `statsig.api.overrides.list` | `read` | Audit Overrides (GET /console/v1/overrides). |
| `paramStores.create` | `statsig.api.paramStores.create` | `write` | Create Param Store (POST /console/v1/param_stores). |
| `paramStores.delete` | `statsig.api.paramStores.delete` | `destructive` | Delete Param Store (DELETE /console/v1/param_stores/{name}). |
| `paramStores.get` | `statsig.api.paramStores.get` | `read` | Get Param Store (GET /console/v1/param_stores/{name}). |
| `paramStores.list` | `statsig.api.paramStores.list` | `read` | List Param Stores (GET /console/v1/param_stores). |
| `paramStores.replace` | `statsig.api.paramStores.replace` | `write` | Update Param Store (POST /console/v1/param_stores/{name}). |
| `paramStores.team.replace` | `statsig.api.paramStores.team.replace` | `write` | Update Parameter Store Team. |
| `project.list` | `statsig.api.project.list` | `read` | Get Project Info (GET /console/v1/project). |
| `project.usageBillingReport.get` | `statsig.api.project.usageBillingReport.get` | `read` | Get Report in CSV format. |
| `prompts.create` | `statsig.api.prompts.create` | `write` | Create Prompt (POST /console/v1/prompts). |
| `prompts.delete` | `statsig.api.prompts.delete` | `destructive` | Delete Prompt (DELETE /console/v1/prompts/{id}). |
| `prompts.evalSettings.get` | `statsig.api.prompts.evalSettings.get` | `read` | Get Prompt Eval Settings. |
| `prompts.evalSettings.update` | `statsig.api.prompts.evalSettings.update` | `write` | Update Prompt Eval Settings. |
| `prompts.get` | `statsig.api.prompts.get` | `read` | Get Prompt (GET /console/v1/prompts/{id}). |
| `prompts.list` | `statsig.api.prompts.list` | `read` | List Prompts (GET /console/v1/prompts). |
| `prompts.update` | `statsig.api.prompts.update` | `write` | Update Prompt (partial). |
| `prompts.versions.create` | `statsig.api.prompts.versions.create` | `write` | Create Prompt Version. |
| `prompts.versions.delete` | `statsig.api.prompts.versions.delete` | `destructive` | Delete Prompt Version. |
| `prompts.versions.get` | `statsig.api.prompts.versions.get` | `read` | Get Prompt Version (GET /console/v1/prompts/{id}/versions/{versionId}). |
| `prompts.versions.list` | `statsig.api.prompts.versions.list` | `read` | List Prompt Versions. |
| `prompts.versions.update` | `statsig.api.prompts.versions.update` | `write` | Update Prompt Version (partial). |
| `prompts.versionsEvalRuns.get` | `statsig.api.prompts.versionsEvalRuns.get` | `read` | Get Prompt Version Eval Run. |
| `prompts.versionsEvalRuns.list` | `statsig.api.prompts.versionsEvalRuns.list` | `read` | List Prompt Version Eval Runs. |
| `prompts.versionsEvalRunsResults.list` | `statsig.api.prompts.versionsEvalRunsResults.list` | `read` | List Prompt Version Eval Run Results. |
| `prompts.versionsStartEvals.create` | `statsig.api.prompts.versionsStartEvals.create` | `destructive` | Start Prompt Version Evaluation Job. |
| `prompts.versionsStopEvals.create` | `statsig.api.prompts.versionsStopEvals.create` | `write` | Stop Prompt Version Evaluation Job. |
| `releasePipelines.create` | `statsig.api.releasePipelines.create` | `write` | Create Pipeline (POST /console/v1/release_pipelines). |
| `releasePipelines.delete` | `statsig.api.releasePipelines.delete` | `destructive` | Delete Pipeline (DELETE /console/v1/release_pipelines/{id}). |
| `releasePipelines.get` | `statsig.api.releasePipelines.get` | `read` | Get Pipeline (GET /console/v1/release_pipelines/{id}). |
| `releasePipelines.list` | `statsig.api.releasePipelines.list` | `read` | List Pipelines (GET /console/v1/release_pipelines). |
| `releasePipelines.replace` | `statsig.api.releasePipelines.replace` | `write` | Update Pipeline (POST /console/v1/release_pipelines/{id}). |
| `releasePipelineTriggers.abort.replace` | `statsig.api.releasePipelineTriggers.abort.replace` | `write` | Abort Pipeline Trigger. |
| `releasePipelineTriggers.approve.replace` | `statsig.api.releasePipelineTriggers.approve.replace` | `write` | Approve Pipeline Trigger Phase. |
| `releasePipelineTriggers.get` | `statsig.api.releasePipelineTriggers.get` | `read` | Get Pipeline Trigger. |
| `releasePipelineTriggers.list` | `statsig.api.releasePipelineTriggers.list` | `read` | List Pipeline Triggers. |
| `releasePipelineTriggers.pause.replace` | `statsig.api.releasePipelineTriggers.pause.replace` | `write` | Pause Pipeline Trigger. |
| `releasePipelineTriggers.rollout.replace` | `statsig.api.releasePipelineTriggers.rollout.replace` | `write` | Fully Roll Out Pipeline Trigger. |
| `releasePipelineTriggers.skip.replace` | `statsig.api.releasePipelineTriggers.skip.replace` | `write` | Skip to Pipeline Trigger Phase. |
| `releasePipelineTriggers.unpause.replace` | `statsig.api.releasePipelineTriggers.unpause.replace` | `write` | Unpause Pipeline Trigger. |
| `reloadSchedules.list` | `statsig.api.reloadSchedules.list` | `read` | List Reload Schedules. |
| `reports.list` | `statsig.api.reports.list` | `read` | Get Reports (GET /console/v1/reports). |
| `roles.create` | `statsig.api.roles.create` | `write` | Create Role (POST /console/v1/roles). |
| `roles.delete` | `statsig.api.roles.delete` | `destructive` | Delete Role (DELETE /console/v1/roles/{id}). |
| `roles.get` | `statsig.api.roles.get` | `read` | Get Role (GET /console/v1/roles/{id}). |
| `roles.list` | `statsig.api.roles.list` | `read` | List Roles (GET /console/v1/roles). |
| `roles.update` | `statsig.api.roles.update` | `write` | Update Role (PATCH /console/v1/roles/{id}). |
| `segments.addIds.update` | `statsig.api.segments.addIds.update` | `write` | Add IDs to User Store ID List. |
| `segments.archive.replace` | `statsig.api.segments.archive.replace` | `write` | Archive Segment (PUT /console/v1/segments/{id}/archive). |
| `segments.conditional.create` | `statsig.api.segments.conditional.create` | `write` | Update Segment Rules. |
| `segments.create` | `statsig.api.segments.create` | `write` | Create Segment (POST /console/v1/segments). |
| `segments.delete` | `statsig.api.segments.delete` | `destructive` | Delete Segment (DELETE /console/v1/segments/{id}). |
| `segments.get` | `statsig.api.segments.get` | `read` | Get Segment (GET /console/v1/segments/{id}). |
| `segments.idList.deleteMany` | `statsig.api.segments.idList.deleteMany` | `destructive` | Remove IDs from Segment. |
| `segments.idList.list` | `statsig.api.segments.idList.list` | `read` | Get IDs in a Segment. |
| `segments.idList.reset` | `statsig.api.segments.idList.reset` | `destructive` | Reset ID List Segment. |
| `segments.idList.update` | `statsig.api.segments.idList.update` | `write` | Add IDs to Segment (PATCH /console/v1/segments/{id}/id_list). |
| `segments.idlistMetadata.get` | `statsig.api.segments.idlistMetadata.get` | `read` | Get ID List Metadata. |
| `segments.idListOperations.get` | `statsig.api.segments.idListOperations.get` | `read` | Get ID-list mutation status. |
| `segments.list` | `statsig.api.segments.list` | `read` | List Segments (GET /console/v1/segments). |
| `segments.removeIds.update` | `statsig.api.segments.removeIds.update` | `write` | Remove IDs from User Store ID List. |
| `segments.reviews.delete` | `statsig.api.segments.reviews.delete` | `destructive` | Cancel Segment Review. |
| `segments.reviewsCommit.replace` | `statsig.api.segments.reviewsCommit.replace` | `destructive` | Commit Segment Review. |
| `segments.team.replace` | `statsig.api.segments.team.replace` | `write` | Update Segment Team (PUT /console/v1/segments/{id}/team). |
| `settings.project.create` | `statsig.api.settings.project.create` | `write` | Update Project Settings. |
| `settings.project.get` | `statsig.api.settings.project.get` | `read` | Get Project Settings. |
| `settings.reviews.create` | `statsig.api.settings.reviews.create` | `write` | Update Reviews Settings. |
| `settings.reviews.get` | `statsig.api.settings.reviews.get` | `read` | Get Reviews Settings. |
| `settings.roles.create` | `statsig.api.settings.roles.create` | `write` | Update Roles Settings. |
| `settings.roles.get` | `statsig.api.settings.roles.get` | `read` | Get Roles Settings (GET /console/v1/settings/roles). |
| `settings.teams.create` | `statsig.api.settings.teams.create` | `write` | Update Teams Settings. |
| `settings.teams.get` | `statsig.api.settings.teams.get` | `read` | Get Teams Settings (GET /console/v1/settings/teams). |
| `tags.create` | `statsig.api.tags.create` | `write` | Create Tag (POST /console/v1/tags). |
| `tags.delete` | `statsig.api.tags.delete` | `destructive` | Delete Tag (DELETE /console/v1/tags/{id}). |
| `tags.get` | `statsig.api.tags.get` | `read` | Read Tag (GET /console/v1/tags/{id}). |
| `tags.list` | `statsig.api.tags.list` | `read` | List Tags (GET /console/v1/tags). |
| `tags.update` | `statsig.api.tags.update` | `write` | Update Tag (PATCH /console/v1/tags/{id}). |
| `targetApp.create` | `statsig.api.targetApp.create` | `write` | Create Target App (POST /console/v1/target_app). |
| `targetApp.delete` | `statsig.api.targetApp.delete` | `destructive` | Delete Target App (DELETE /console/v1/target_app/{id}). |
| `targetApp.get` | `statsig.api.targetApp.get` | `read` | Read Target App (GET /console/v1/target_app/{id}). |
| `targetApp.list` | `statsig.api.targetApp.list` | `read` | List Target Apps (GET /console/v1/target_app). |
| `targetApp.update` | `statsig.api.targetApp.update` | `write` | Update Target App (PATCH /console/v1/target_app/{id}). |
| `targetApp.updateMany` | `statsig.api.targetApp.updateMany` | `write` | Bulk Assign Target Apps. |
| `unitIdTypes.create` | `statsig.api.unitIdTypes.create` | `write` | Create Unit ID Type (POST /console/v1/unit_id_types). |
| `unitIdTypes.delete` | `statsig.api.unitIdTypes.delete` | `destructive` | Delete Unit ID Type (DELETE /console/v1/unit_id_types/{id}). |
| `unitIdTypes.get` | `statsig.api.unitIdTypes.get` | `read` | Get Unit ID Type (GET /console/v1/unit_id_types/{id}). |
| `unitIdTypes.list` | `statsig.api.unitIdTypes.list` | `read` | List Unit ID Types (GET /console/v1/unit_id_types). |
| `unitIdTypes.update` | `statsig.api.unitIdTypes.update` | `write` | Update Unit ID Type (PATCH /console/v1/unit_id_types/{id}). |
| `users.create` | `statsig.api.users.create` | `write` | Update user (POST /console/v1/users/{email}). |
| `users.get` | `statsig.api.users.get` | `read` | Get user by email (GET /console/v1/users/{email}). |
| `users.id.get` | `statsig.api.users.id.get` | `read` | Get user by ID (GET /console/v1/users/id/{id}). |
| `users.invite.create` | `statsig.api.users.invite.create` | `destructive` | Invite users (POST /console/v1/users/invite). |
| `users.list` | `statsig.api.users.list` | `read` | List Users (GET /console/v1/users). |
| `users.teams.create` | `statsig.api.users.teams.create` | `write` | Create Team (POST /console/v1/users/teams). |
| `users.teams.delete` | `statsig.api.users.teams.delete` | `destructive` | Delete Team (DELETE /console/v1/users/teams/{id}). |
| `users.teams.get` | `statsig.api.users.teams.get` | `read` | Get Team (GET /console/v1/users/teams/{id}). |
| `users.teams.list` | `statsig.api.users.teams.list` | `read` | List Teams (GET /console/v1/users/teams). |
| `users.teams.update` | `statsig.api.users.teams.update` | `write` | Update team (PATCH /console/v1/users/teams/{id}). |
| `whConnections.update` | `statsig.api.whConnections.update` | `write` | Update Warehouse Connection Parameters. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/statsig

## License

Apache-2.0
