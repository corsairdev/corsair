# @corsair-dev/employmenthero

Manage Employment Hero HR organisations, employees, leaves, timesheets, people records and rosters.

## Install

```bash
pnpm add @corsair-dev/employmenthero
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `asset.assign` | `employmenthero.api.asset.assign` | `destructive` | Assign. |
| `asset.bulkAssign` | `employmenthero.api.asset.bulkAssign` | `destructive` | Bulk Assign. |
| `asset.create` | `employmenthero.api.asset.create` | `destructive` | Assets. |
| `asset.delete` | `employmenthero.api.asset.delete` | `destructive` | Delete asset. |
| `asset.dispose` | `employmenthero.api.asset.dispose` | `write` | Dispose. |
| `asset.get` | `employmenthero.api.asset.get` | `read` | Get asset. |
| `asset.getAssignmentHistory` | `employmenthero.api.asset.getAssignmentHistory` | `read` | Assignment History. Use page_index and item_per_page to page through the results. |
| `asset.list` | `employmenthero.api.asset.list` | `read` | Assets. Use page_index and item_per_page to page through the results. |
| `asset.reassign` | `employmenthero.api.asset.reassign` | `destructive` | Reassign. |
| `asset.return` | `employmenthero.api.asset.return` | `write` | Return. |
| `asset.update` | `employmenthero.api.asset.update` | `write` | Update asset. |
| `assetCategory.create` | `employmenthero.api.assetCategory.create` | `write` | Asset Categories. |
| `assetCategory.delete` | `employmenthero.api.assetCategory.delete` | `destructive` | Delete asset category. |
| `assetCategory.list` | `employmenthero.api.assetCategory.list` | `read` | Asset Categories. Use page_index and item_per_page to page through the results. |
| `assetCategory.update` | `employmenthero.api.assetCategory.update` | `write` | Update asset category. |
| `assetCustomField.create` | `employmenthero.api.assetCustomField.create` | `write` | Asset Custom Fields. |
| `assetCustomField.delete` | `employmenthero.api.assetCustomField.delete` | `destructive` | Delete asset custom field. |
| `assetCustomField.list` | `employmenthero.api.assetCustomField.list` | `read` | Asset Custom Fields. Use page_index and item_per_page to page through the results. |
| `assetCustomField.update` | `employmenthero.api.assetCustomField.update` | `write` | Update asset custom field. |
| `awardClassification.list` | `employmenthero.api.awardClassification.list` | `read` | Awards And Classifications. Use page_index and item_per_page to page through the results. |
| `benefit.list` | `employmenthero.api.benefit.list` | `read` | Benefits. |
| `benefitsAndPerksOrder.get` | `employmenthero.api.benefitsAndPerksOrder.get` | `read` | Get benefits and perks order. |
| `benefitsAndPerksOrder.list` | `employmenthero.api.benefitsAndPerksOrder.list` | `read` | Orders. Use page_index and item_per_page to page through the results. |
| `certification.create` | `employmenthero.api.certification.create` | `destructive` | Certifications. |
| `certification.delete` | `employmenthero.api.certification.delete` | `destructive` | Delete certification. |
| `certification.get` | `employmenthero.api.certification.get` | `read` | Get certification. |
| `certification.list` | `employmenthero.api.certification.list` | `read` | Certifications. Use page_index and item_per_page to page through the results. |
| `certification.listByPollingStatus` | `employmenthero.api.certification.listByPollingStatus` | `read` | Polling Status. |
| `certification.update` | `employmenthero.api.certification.update` | `destructive` | Update certification. |
| `certification.updateMany` | `employmenthero.api.certification.updateMany` | `destructive` | Archive Status. |
| `clockEvent.clockIn` | `employmenthero.api.clockEvent.clockIn` | `destructive` | Clock In. |
| `clockEvent.clockOut` | `employmenthero.api.clockEvent.clockOut` | `destructive` | Clock Out. |
| `complianceDocumentTag.archive` | `employmenthero.api.complianceDocumentTag.archive` | `write` | Archive. |
| `complianceDocumentTag.create` | `employmenthero.api.complianceDocumentTag.create` | `write` | Compliance Document Tags. |
| `complianceDocumentTag.list` | `employmenthero.api.complianceDocumentTag.list` | `read` | Compliance Document Tags. Use page_index and item_per_page to page through the results. |
| `complianceDocumentTag.update` | `employmenthero.api.complianceDocumentTag.update` | `write` | Update compliance document tag. |
| `contractorJobHistory.create` | `employmenthero.api.contractorJobHistory.create` | `write` | Job Histories. |
| `contractorJobHistory.delete` | `employmenthero.api.contractorJobHistory.delete` | `destructive` | Delete contractor job history. |
| `contractorJobHistory.list` | `employmenthero.api.contractorJobHistory.list` | `read` | Job Histories. Use page_index and item_per_page to page through the results. |
| `contractorJobHistory.update` | `employmenthero.api.contractorJobHistory.update` | `write` | Update contractor job history. |
| `contractorUnavailability.create` | `employmenthero.api.contractorUnavailability.create` | `destructive` | Contractor Unavailabilities. |
| `contractorUnavailability.delete` | `employmenthero.api.contractorUnavailability.delete` | `destructive` | Delete contractor unavailability. |
| `contractorUnavailability.get` | `employmenthero.api.contractorUnavailability.get` | `read` | Get contractor unavailability. |
| `contractorUnavailability.list` | `employmenthero.api.contractorUnavailability.list` | `read` | Contractor Unavailabilities. Use page_index and item_per_page to page through the results. |
| `contractorUnavailability.update` | `employmenthero.api.contractorUnavailability.update` | `destructive` | Update contractor unavailability. |
| `costCentres.create` | `employmenthero.api.costCentres.create` | `write` | Cost Centres. |
| `costCentres.delete` | `employmenthero.api.costCentres.delete` | `destructive` | Delete cost centre. |
| `costCentres.list` | `employmenthero.api.costCentres.list` | `read` | Cost Centres. Use page_index and item_per_page to page through the results. |
| `costCentres.update` | `employmenthero.api.costCentres.update` | `write` | Update cost centre. |
| `costCentres.updateMany` | `employmenthero.api.costCentres.updateMany` | `write` | Active Status. |
| `customField.create` | `employmenthero.api.customField.create` | `destructive` | Custom Fields. |
| `customField.delete` | `employmenthero.api.customField.delete` | `destructive` | Delete custom field. |
| `customField.get` | `employmenthero.api.customField.get` | `read` | Get custom field. |
| `customField.list` | `employmenthero.api.customField.list` | `read` | Custom Fields. Use page_index and item_per_page to page through the results. |
| `customField.update` | `employmenthero.api.customField.update` | `destructive` | Update custom field. |
| `customSurvey.archive` | `employmenthero.api.customSurvey.archive` | `write` | Archive. |
| `customSurvey.create` | `employmenthero.api.customSurvey.create` | `destructive` | Surveys. |
| `customSurvey.delete` | `employmenthero.api.customSurvey.delete` | `destructive` | Delete custom survey. |
| `customSurvey.get` | `employmenthero.api.customSurvey.get` | `read` | Get custom survey. |
| `customSurvey.list` | `employmenthero.api.customSurvey.list` | `read` | Surveys. Use page_index and item_per_page to page through the results. |
| `customSurvey.listByResponses` | `employmenthero.api.customSurvey.listByResponses` | `read` | Responses. Use page_index and item_per_page to page through the results. |
| `customSurvey.listByResults` | `employmenthero.api.customSurvey.listByResults` | `read` | Results. |
| `customSurvey.publish` | `employmenthero.api.customSurvey.publish` | `destructive` | Publish. |
| `customSurvey.update` | `employmenthero.api.customSurvey.update` | `write` | Update custom survey. |
| `departments.create` | `employmenthero.api.departments.create` | `destructive` | Departments. |
| `departments.disable` | `employmenthero.api.departments.disable` | `write` | Disable. |
| `departments.enable` | `employmenthero.api.departments.enable` | `write` | Enable. |
| `departments.get` | `employmenthero.api.departments.get` | `read` | Get department. |
| `departments.list` | `employmenthero.api.departments.list` | `read` | Departments. Use page_index and item_per_page to page through the results. |
| `departments.update` | `employmenthero.api.departments.update` | `destructive` | Update department. |
| `disciplinarySummary.getSummary` | `employmenthero.api.disciplinarySummary.getSummary` | `read` | Summary. |
| `document.list` | `employmenthero.api.document.list` | `read` | Documents. Use page_index and item_per_page to page through the results. |
| `emergencyContact.create` | `employmenthero.api.emergencyContact.create` | `destructive` | Emergency Contacts. |
| `emergencyContact.delete` | `employmenthero.api.emergencyContact.delete` | `destructive` | Delete emergency contact. |
| `emergencyContact.list` | `employmenthero.api.emergencyContact.list` | `read` | Emergency Contacts. Use page_index and item_per_page to page through the results. |
| `emergencyContact.listByEmergencyContacts` | `employmenthero.api.emergencyContact.listByEmergencyContacts` | `read` | Emergency Contacts. Use page_index and item_per_page to page through the results. |
| `emergencyContact.update` | `employmenthero.api.emergencyContact.update` | `destructive` | Update emergency contact. |
| `employeeBenefit.create` | `employmenthero.api.employeeBenefit.create` | `write` | Employee Benefits. |
| `employeeBenefit.delete` | `employmenthero.api.employeeBenefit.delete` | `destructive` | Delete employee benefit. |
| `employeeBenefit.list` | `employmenthero.api.employeeBenefit.list` | `read` | Employee Benefits. |
| `employeeBenefit.listByEmployeeBenefits` | `employmenthero.api.employeeBenefit.listByEmployeeBenefits` | `read` | Employee Benefits. Use page_index and item_per_page to page through the results. |
| `employeeBenefit.update` | `employmenthero.api.employeeBenefit.update` | `write` | Update employee benefit. |
| `employeeCertificationDetail.list` | `employmenthero.api.employeeCertificationDetail.list` | `read` | Certifications. Use page_index and item_per_page to page through the results. |
| `employeeCertificationDetail.update` | `employmenthero.api.employeeCertificationDetail.update` | `destructive` | Update employee certification detail. |
| `employeeCustomField.bulk` | `employmenthero.api.employeeCustomField.bulk` | `write` | Bulk. |
| `employeeCustomField.list` | `employmenthero.api.employeeCustomField.list` | `read` | Custom Fields. Use page_index and item_per_page to page through the results. |
| `employeeCustomField.update` | `employmenthero.api.employeeCustomField.update` | `write` | Update employee custom field. |
| `employeeDisciplinary.list` | `employmenthero.api.employeeDisciplinary.list` | `read` | Disciplinaries. Use page_index and item_per_page to page through the results. |
| `employeePolicy.list` | `employmenthero.api.employeePolicy.list` | `read` | Policies. Use page_index and item_per_page to page through the results. |
| `employees.delete` | `employmenthero.api.employees.delete` | `destructive` | Delete employee. |
| `employees.get` | `employmenthero.api.employees.get` | `read` | Get employee. |
| `employees.list` | `employmenthero.api.employees.list` | `read` | Employees. Use page_index and item_per_page to page through the results. |
| `employees.listByPollingStatus` | `employmenthero.api.employees.listByPollingStatus` | `read` | Polling Status. |
| `employees.offboard` | `employmenthero.api.employees.offboard` | `destructive` | Offboard. |
| `employees.pollingOnboardEmployee` | `employmenthero.api.employees.pollingOnboardEmployee` | `destructive` | Polling Onboard Employee. |
| `employees.quickAdd` | `employmenthero.api.employees.quickAdd` | `destructive` | Quick Add Employee. |
| `employees.quickAddContractor` | `employmenthero.api.employees.quickAddContractor` | `destructive` | Quick Add Contractor. |
| `employees.updateMany` | `employmenthero.api.employees.updateMany` | `destructive` | Employment Details. |
| `employees.updateManyByContractorDetails` | `employmenthero.api.employees.updateManyByContractorDetails` | `write` | Contractor Details. |
| `employingEntity.list` | `employmenthero.api.employingEntity.list` | `read` | Employing Entities. Use page_index and item_per_page to page through the results. |
| `employmentHistory.create` | `employmenthero.api.employmentHistory.create` | `destructive` | Employment Histories. |
| `employmentHistory.delete` | `employmenthero.api.employmentHistory.delete` | `destructive` | Delete employment history. |
| `employmentHistory.list` | `employmenthero.api.employmentHistory.list` | `read` | Employment Histories. Use page_index and item_per_page to page through the results. |
| `employmentHistory.update` | `employmenthero.api.employmentHistory.update` | `destructive` | Update employment history. |
| `exitInterview.create` | `employmenthero.api.exitInterview.create` | `destructive` | Exit Interviews. |
| `exitInterview.delete` | `employmenthero.api.exitInterview.delete` | `destructive` | Delete exit interview. |
| `exitInterview.get` | `employmenthero.api.exitInterview.get` | `read` | Get exit interview. |
| `exitInterview.list` | `employmenthero.api.exitInterview.list` | `read` | Exit Interviews. Use page_index and item_per_page to page through the results. |
| `exitInterview.publish` | `employmenthero.api.exitInterview.publish` | `destructive` | Publish. |
| `exitInterview.update` | `employmenthero.api.exitInterview.update` | `destructive` | Update exit interview. |
| `form.approve` | `employmenthero.api.form.approve` | `destructive` | Approve. |
| `form.archive` | `employmenthero.api.form.archive` | `write` | Archive. |
| `form.assign` | `employmenthero.api.form.assign` | `destructive` | Assign. |
| `form.close` | `employmenthero.api.form.close` | `write` | Close. |
| `form.create` | `employmenthero.api.form.create` | `destructive` | Forms. |
| `form.decline` | `employmenthero.api.form.decline` | `write` | Decline. |
| `form.delete` | `employmenthero.api.form.delete` | `destructive` | Delete form. |
| `form.get` | `employmenthero.api.form.get` | `read` | Get form. |
| `form.getByResponses` | `employmenthero.api.form.getByResponses` | `read` | Get form. |
| `form.list` | `employmenthero.api.form.list` | `read` | Forms. Use page_index and item_per_page to page through the results. |
| `form.listByAssignments` | `employmenthero.api.form.listByAssignments` | `read` | Assignments. Use page_index and item_per_page to page through the results. |
| `form.listByFormResponses` | `employmenthero.api.form.listByFormResponses` | `read` | Form Responses. Use page_index and item_per_page to page through the results. |
| `form.listByResponses` | `employmenthero.api.form.listByResponses` | `read` | Responses. Use page_index and item_per_page to page through the results. |
| `form.publish` | `employmenthero.api.form.publish` | `destructive` | Publish. |
| `form.update` | `employmenthero.api.form.update` | `destructive` | Update form. |
| `formCategory.create` | `employmenthero.api.formCategory.create` | `write` | Form Categories. |
| `formCategory.delete` | `employmenthero.api.formCategory.delete` | `destructive` | Delete form category. |
| `formCategory.list` | `employmenthero.api.formCategory.list` | `read` | Form Categories. Use page_index and item_per_page to page through the results. |
| `formCategory.update` | `employmenthero.api.formCategory.update` | `write` | Update form category. |
| `formTemplate.create` | `employmenthero.api.formTemplate.create` | `destructive` | Form Templates. |
| `formTemplate.delete` | `employmenthero.api.formTemplate.delete` | `destructive` | Delete form template. |
| `formTemplate.get` | `employmenthero.api.formTemplate.get` | `read` | Get form template. |
| `formTemplate.list` | `employmenthero.api.formTemplate.list` | `read` | Form Templates. Use page_index and item_per_page to page through the results. |
| `formTemplate.update` | `employmenthero.api.formTemplate.update` | `destructive` | Update form template. |
| `goal.create` | `employmenthero.api.goal.create` | `write` | Goals. |
| `goal.createByKeyResults` | `employmenthero.api.goal.createByKeyResults` | `write` | Key Results. |
| `goal.delete` | `employmenthero.api.goal.delete` | `destructive` | Delete goal. |
| `goal.deleteByGoals` | `employmenthero.api.goal.deleteByGoals` | `destructive` | Delete goal. |
| `goal.get` | `employmenthero.api.goal.get` | `read` | Get goal. |
| `goal.getByKeyResults` | `employmenthero.api.goal.getByKeyResults` | `read` | Get goal. |
| `goal.list` | `employmenthero.api.goal.list` | `read` | Goals. Use page_index and item_per_page to page through the results. |
| `goal.listByComments` | `employmenthero.api.goal.listByComments` | `read` | Comments. Use page_index and item_per_page to page through the results. |
| `goal.listByKeyResults` | `employmenthero.api.goal.listByKeyResults` | `read` | Key Results. Use page_index and item_per_page to page through the results. |
| `goal.update` | `employmenthero.api.goal.update` | `destructive` | Update goal. |
| `goal.updateByKeyResults` | `employmenthero.api.goal.updateByKeyResults` | `write` | Update goal. |
| `goal.updateMany` | `employmenthero.api.goal.updateMany` | `destructive` | Archive Status. |
| `goal.updateManyByArchiveStatus` | `employmenthero.api.goal.updateManyByArchiveStatus` | `destructive` | Archive Status. |
| `goal.updateManyByStatus` | `employmenthero.api.goal.updateManyByStatus` | `destructive` | Status. |
| `goal.updateManyByStatusPatch` | `employmenthero.api.goal.updateManyByStatusPatch` | `destructive` | Status. |
| `happinessSurvey.configuration` | `employmenthero.api.happinessSurvey.configuration` | `destructive` | Configuration. |
| `happinessSurvey.get` | `employmenthero.api.happinessSurvey.get` | `read` | Get happiness survey. |
| `happinessSurvey.getConfiguration` | `employmenthero.api.happinessSurvey.getConfiguration` | `read` | Configuration. |
| `happinessSurvey.list` | `employmenthero.api.happinessSurvey.list` | `read` | Periods. Use page_index and item_per_page to page through the results. |
| `happinessSurvey.listByAnswers` | `employmenthero.api.happinessSurvey.listByAnswers` | `read` | Answers. Use page_index and item_per_page to page through the results. |
| `inductionContent.create` | `employmenthero.api.inductionContent.create` | `write` | Induction Contents. |
| `inductionContent.delete` | `employmenthero.api.inductionContent.delete` | `destructive` | Delete induction content. |
| `inductionContent.get` | `employmenthero.api.inductionContent.get` | `read` | Get induction content. |
| `inductionContent.list` | `employmenthero.api.inductionContent.list` | `read` | Induction Contents. Use page_index and item_per_page to page through the results. |
| `inductionContent.share` | `employmenthero.api.inductionContent.share` | `write` | Share. |
| `inductionContent.update` | `employmenthero.api.inductionContent.update` | `write` | Update induction content. |
| `kioskMember.list` | `employmenthero.api.kioskMember.list` | `read` | Kiosk Members. Use page_index and item_per_page to page through the results. |
| `kioskMember.updateMany` | `employmenthero.api.kioskMember.updateMany` | `write` | Bulk Grant Access. |
| `kioskMember.updateManyByBulkRevokeAccess` | `employmenthero.api.kioskMember.updateManyByBulkRevokeAccess` | `destructive` | Bulk Revoke Access. |
| `labourRule.create` | `employmenthero.api.labourRule.create` | `destructive` | Labour Rules. |
| `labourRule.delete` | `employmenthero.api.labourRule.delete` | `destructive` | Delete labour rule. |
| `labourRule.get` | `employmenthero.api.labourRule.get` | `read` | Get labour rule. |
| `labourRule.list` | `employmenthero.api.labourRule.list` | `read` | Labour Rules. Use page_index and item_per_page to page through the results. |
| `labourRule.listByMetrics` | `employmenthero.api.labourRule.listByMetrics` | `read` | Metrics. |
| `labourRule.update` | `employmenthero.api.labourRule.update` | `destructive` | Update labour rule. |
| `leaveBalance.bulk` | `employmenthero.api.leaveBalance.bulk` | `destructive` | Bulk. |
| `leaveBalance.list` | `employmenthero.api.leaveBalance.list` | `read` | Leave Balances. Use page_index and item_per_page to page through the results. |
| `leaveBalance.update` | `employmenthero.api.leaveBalance.update` | `destructive` | Update leave balance. |
| `leaveCategories.list` | `employmenthero.api.leaveCategories.list` | `read` | Leave Categories. Use page_index and item_per_page to page through the results. |
| `leaveRequests.approve` | `employmenthero.api.leaveRequests.approve` | `destructive` | Approve. |
| `leaveRequests.create` | `employmenthero.api.leaveRequests.create` | `destructive` | Leave Requests. |
| `leaveRequests.decline` | `employmenthero.api.leaveRequests.decline` | `destructive` | Decline. |
| `leaveRequests.delete` | `employmenthero.api.leaveRequests.delete` | `destructive` | Delete leave request. |
| `leaveRequests.get` | `employmenthero.api.leaveRequests.get` | `read` | Get leave request. |
| `leaveRequests.list` | `employmenthero.api.leaveRequests.list` | `read` | Leave Requests. Use page_index and item_per_page to page through the results. |
| `leaveRequests.listByLeaveRequests` | `employmenthero.api.leaveRequests.listByLeaveRequests` | `read` | Leave Requests. Use page_index and item_per_page to page through the results. |
| `leaveRequests.update` | `employmenthero.api.leaveRequests.update` | `destructive` | Update leave request. |
| `oneOnOne.cancel` | `employmenthero.api.oneOnOne.cancel` | `write` | Cancel. |
| `oneOnOne.create` | `employmenthero.api.oneOnOne.create` | `destructive` | One On Ones. |
| `oneOnOne.delete` | `employmenthero.api.oneOnOne.delete` | `destructive` | Delete one on one. |
| `oneOnOne.get` | `employmenthero.api.oneOnOne.get` | `read` | Get one on one. |
| `oneOnOne.list` | `employmenthero.api.oneOnOne.list` | `read` | One On Ones. Use page_index and item_per_page to page through the results. |
| `oneOnOne.listBySessions` | `employmenthero.api.oneOnOne.listBySessions` | `read` | Sessions. Use page_index and item_per_page to page through the results. |
| `oneOnOne.update` | `employmenthero.api.oneOnOne.update` | `destructive` | Update one on one. |
| `organisations.get` | `employmenthero.api.organisations.get` | `read` | Get organisation. |
| `organisations.list` | `employmenthero.api.organisations.list` | `read` | Organisations. Use page_index and item_per_page to page through the results. |
| `payCategory.list` | `employmenthero.api.payCategory.list` | `read` | Pay Categories. Use page_index and item_per_page to page through the results. |
| `payDetail.create` | `employmenthero.api.payDetail.create` | `destructive` | Salary Versions. |
| `payDetail.list` | `employmenthero.api.payDetail.list` | `read` | Pay Details. Use page_index and item_per_page to page through the results. |
| `payDetail.updateMany` | `employmenthero.api.payDetail.updateMany` | `destructive` | Work Hours. |
| `performanceReview.create` | `employmenthero.api.performanceReview.create` | `destructive` | Performance Reviews. |
| `performanceReview.delete` | `employmenthero.api.performanceReview.delete` | `destructive` | Delete performance review. |
| `performanceReview.get` | `employmenthero.api.performanceReview.get` | `read` | Get performance review. |
| `performanceReview.list` | `employmenthero.api.performanceReview.list` | `read` | Performance Reviews. Use page_index and item_per_page to page through the results. |
| `performanceReview.listByParticipants` | `employmenthero.api.performanceReview.listByParticipants` | `read` | Participants. Use page_index and item_per_page to page through the results. |
| `performanceReview.listByResults` | `employmenthero.api.performanceReview.listByResults` | `read` | Results. |
| `performanceReview.update` | `employmenthero.api.performanceReview.update` | `destructive` | Update performance review. |
| `policy.archive` | `employmenthero.api.policy.archive` | `write` | Archive. |
| `policy.delete` | `employmenthero.api.policy.delete` | `destructive` | Delete policy. |
| `policy.get` | `employmenthero.api.policy.get` | `read` | Get policy. |
| `policy.list` | `employmenthero.api.policy.list` | `read` | Policies. Use page_index and item_per_page to page through the results. |
| `policy.listByAcknowledgements` | `employmenthero.api.policy.listByAcknowledgements` | `read` | Acknowledgements. Use page_index and item_per_page to page through the results. |
| `policy.remind` | `employmenthero.api.policy.remind` | `destructive` | Remind. |
| `policy.remindAll` | `employmenthero.api.policy.remindAll` | `destructive` | Remind All. |
| `policy.share` | `employmenthero.api.policy.share` | `write` | Share. |
| `policy.unarchive` | `employmenthero.api.policy.unarchive` | `write` | Unarchive. |
| `positions.create` | `employmenthero.api.positions.create` | `destructive` | Positions. |
| `positions.disable` | `employmenthero.api.positions.disable` | `write` | Disable. |
| `positions.enable` | `employmenthero.api.positions.enable` | `write` | Enable. |
| `positions.get` | `employmenthero.api.positions.get` | `read` | Get position. |
| `positions.list` | `employmenthero.api.positions.list` | `read` | Positions. Use page_index and item_per_page to page through the results. |
| `positions.update` | `employmenthero.api.positions.update` | `destructive` | Update position. |
| `primaryContacts.list` | `employmenthero.api.primaryContacts.list` | `read` | Primary Contacts. |
| `primaryContacts.updateMany` | `employmenthero.api.primaryContacts.updateMany` | `destructive` | Primary Contacts. |
| `publicHolidayCalendar.create` | `employmenthero.api.publicHolidayCalendar.create` | `destructive` | Public Holiday Calendars. |
| `publicHolidayCalendar.delete` | `employmenthero.api.publicHolidayCalendar.delete` | `destructive` | Delete public holiday calendar. |
| `publicHolidayCalendar.get` | `employmenthero.api.publicHolidayCalendar.get` | `read` | Get public holiday calendar. |
| `publicHolidayCalendar.list` | `employmenthero.api.publicHolidayCalendar.list` | `read` | Public Holiday Calendars. Use page_index and item_per_page to page through the results. |
| `publicHolidayCalendar.listByTemplates` | `employmenthero.api.publicHolidayCalendar.listByTemplates` | `read` | Templates. Use page_index and item_per_page to page through the results. |
| `publicHolidayCalendar.update` | `employmenthero.api.publicHolidayCalendar.update` | `destructive` | Update public holiday calendar. |
| `publicHolidayCalendar.updateByPublicHolidayCalendars` | `employmenthero.api.publicHolidayCalendar.updateByPublicHolidayCalendars` | `destructive` | Update public holiday calendar. |
| `rosteredShifts.bulkCreate` | `employmenthero.api.rosteredShifts.bulkCreate` | `destructive` | Bulk Create. |
| `rosteredShifts.bulkDestroy` | `employmenthero.api.rosteredShifts.bulkDestroy` | `destructive` | Bulk Destroy. |
| `rosteredShifts.bulkPublish` | `employmenthero.api.rosteredShifts.bulkPublish` | `destructive` | Bulk Publish. |
| `rosteredShifts.bulkUnpublish` | `employmenthero.api.rosteredShifts.bulkUnpublish` | `destructive` | Bulk Unpublish. |
| `rosteredShifts.get` | `employmenthero.api.rosteredShifts.get` | `read` | Get rostered shift. |
| `rosteredShifts.getByJobStatus` | `employmenthero.api.rosteredShifts.getByJobStatus` | `read` | Get rostered shift. |
| `rosteredShifts.getCost` | `employmenthero.api.rosteredShifts.getCost` | `read` | Cost. |
| `rosteredShifts.list` | `employmenthero.api.rosteredShifts.list` | `read` | Rostered Shifts. Use page_index and item_per_page to page through the results. |
| `rosteredShifts.listByRoles` | `employmenthero.api.rosteredShifts.listByRoles` | `read` | Roles. Use page_index and item_per_page to page through the results. |
| `rosteredShifts.update` | `employmenthero.api.rosteredShifts.update` | `destructive` | Update rostered shift. |
| `rosterTemplate.apply` | `employmenthero.api.rosterTemplate.apply` | `destructive` | Apply. |
| `rosterTemplate.create` | `employmenthero.api.rosterTemplate.create` | `destructive` | Roster Templates. |
| `rosterTemplate.delete` | `employmenthero.api.rosterTemplate.delete` | `destructive` | Delete roster template. |
| `rosterTemplate.get` | `employmenthero.api.rosterTemplate.get` | `read` | Get roster template. |
| `rosterTemplate.list` | `employmenthero.api.rosterTemplate.list` | `read` | Roster Templates. Use page_index and item_per_page to page through the results. |
| `salesData.create` | `employmenthero.api.salesData.create` | `destructive` | Sales Data. |
| `salesData.list` | `employmenthero.api.salesData.list` | `read` | Sales Data. Use page_index and item_per_page to page through the results. |
| `surveyTemplate.create` | `employmenthero.api.surveyTemplate.create` | `write` | Survey Templates. |
| `surveyTemplate.delete` | `employmenthero.api.surveyTemplate.delete` | `destructive` | Delete survey template. |
| `surveyTemplate.get` | `employmenthero.api.surveyTemplate.get` | `read` | Get survey template. |
| `surveyTemplate.list` | `employmenthero.api.surveyTemplate.list` | `read` | Survey Templates. Use page_index and item_per_page to page through the results. |
| `surveyTemplate.update` | `employmenthero.api.surveyTemplate.update` | `write` | Update survey template. |
| `talentAssessment.create` | `employmenthero.api.talentAssessment.create` | `write` | Talent Assessments. |
| `talentAssessment.list` | `employmenthero.api.talentAssessment.list` | `read` | Talent Assessments. Use page_index and item_per_page to page through the results. |
| `talentAssessment.listByTalentAssessment` | `employmenthero.api.talentAssessment.listByTalentAssessment` | `read` | Talent Assessment. |
| `talentAssessment.listByTalentAssessments` | `employmenthero.api.talentAssessment.listByTalentAssessments` | `read` | Talent Assessments. Use page_index and item_per_page to page through the results. |
| `talentAssessment.update` | `employmenthero.api.talentAssessment.update` | `destructive` | Update talent assessment. |
| `teams.list` | `employmenthero.api.teams.list` | `read` | Teams. Use page_index and item_per_page to page through the results. |
| `teams.listByEmployees` | `employmenthero.api.teams.listByEmployees` | `read` | Employees. Use page_index and item_per_page to page through the results. |
| `timesheets.approve` | `employmenthero.api.timesheets.approve` | `destructive` | Approve. |
| `timesheets.bulkApprove` | `employmenthero.api.timesheets.bulkApprove` | `destructive` | Bulk Approve. |
| `timesheets.bulkDecline` | `employmenthero.api.timesheets.bulkDecline` | `destructive` | Bulk Decline. |
| `timesheets.create` | `employmenthero.api.timesheets.create` | `destructive` | Timesheet Entries. |
| `timesheets.decline` | `employmenthero.api.timesheets.decline` | `destructive` | Decline. |
| `timesheets.delete` | `employmenthero.api.timesheets.delete` | `destructive` | Delete timesheet entry. |
| `timesheets.list` | `employmenthero.api.timesheets.list` | `read` | Timesheet Entries. Use page_index and item_per_page to page through the results. |
| `timesheets.listByTimesheetEntries` | `employmenthero.api.timesheets.listByTimesheetEntries` | `read` | Timesheet Entries. Use page_index and item_per_page to page through the results. |
| `timesheets.update` | `employmenthero.api.timesheets.update` | `destructive` | Update timesheet entry. |
| `unavailability.get` | `employmenthero.api.unavailability.get` | `read` | Get unavailability. |
| `unavailability.list` | `employmenthero.api.unavailability.list` | `read` | Unavailabilities. Use page_index and item_per_page to page through the results. |
| `userInfo.list` | `employmenthero.api.userInfo.list` | `read` | User Info. |
| `workLocations.list` | `employmenthero.api.workLocations.list` | `read` | Work Locations. Use page_index and item_per_page to page through the results. |
| `workplaceIncident.close` | `employmenthero.api.workplaceIncident.close` | `write` | Close. |
| `workplaceIncident.create` | `employmenthero.api.workplaceIncident.create` | `destructive` | Incidents. |
| `workplaceIncident.delete` | `employmenthero.api.workplaceIncident.delete` | `destructive` | Delete workplace incident. |
| `workplaceIncident.get` | `employmenthero.api.workplaceIncident.get` | `read` | Get workplace incident. |
| `workplaceIncident.list` | `employmenthero.api.workplaceIncident.list` | `read` | Incidents. Use page_index and item_per_page to page through the results. |
| `workplaceIncident.update` | `employmenthero.api.workplaceIncident.update` | `destructive` | Update workplace incident. |
| `workplaceIncident.updateReview` | `employmenthero.api.workplaceIncident.updateReview` | `destructive` | Update Review. |
| `workSites.create` | `employmenthero.api.workSites.create` | `destructive` | Work Sites. |
| `workSites.disable` | `employmenthero.api.workSites.disable` | `write` | Disable. |
| `workSites.enable` | `employmenthero.api.workSites.enable` | `write` | Enable. |
| `workSites.list` | `employmenthero.api.workSites.list` | `read` | Work Sites. Use page_index and item_per_page to page through the results. |
| `workSites.update` | `employmenthero.api.workSites.update` | `destructive` | Update work site. |
| `workType.list` | `employmenthero.api.workType.list` | `read` | Work Types. Use page_index and item_per_page to page through the results. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/employmenthero

## License

Apache-2.0
