# @corsair-dev/planday

Schedule staff with Planday: employees, shifts, shift requests and swaps, availability, absence, punch clock, timesheets, pay rates, payroll, revenue and budgets.

## Install

```bash
pnpm add @corsair-dev/planday
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absenceAccounts.addTransaction` | `planday.api.absenceAccounts.addTransaction` | `destructive` | Add hours or money to a time off in lieu account, or take some off. Each call adds another transaction, so do not repeat it. |
| `absenceAccounts.adjust` | `planday.api.absenceAccounts.adjust` | `destructive` | Change the balance of an account by an amount. Each call adds another adjustment, so do not repeat it. |
| `absenceAccounts.getBalance` | `planday.api.absenceAccounts.getBalance` | `read` | Get the balance of an absence account, today or on a day. |
| `absenceAccounts.getPrimary` | `planday.api.absenceAccounts.getPrimary` | `read` | Get the account that an employee's absence is taken from first on a day. |
| `absenceAccounts.list` | `planday.api.absenceAccounts.list` | `read` | List absence accounts, such as vacation or overtime, with their employee and period. |
| `absenceAccounts.listAdjustments` | `planday.api.absenceAccounts.listAdjustments` | `read` | List the manual changes to the balance of an account. |
| `absenceAccounts.listBalances` | `planday.api.absenceAccounts.listBalances` | `read` | List the absence balances of several employees, each on a day of your choice. |
| `absenceAccounts.listTransactions` | `planday.api.absenceAccounts.listTransactions` | `read` | List what was added to and taken from a time off in lieu account. |
| `absenceAccountTypes.createAccrued` | `planday.api.absenceAccountTypes.createAccrued` | `destructive` | Create an account type that grows over time. With createAutomatically or renewAutomatically, Planday can open accounts for employees by itself. |
| `absenceAccountTypes.delete` | `planday.api.absenceAccountTypes.delete` | `destructive` | Delete a type of absence accounts. |
| `absenceAccountTypes.getAccrued` | `planday.api.absenceAccountTypes.getAccrued` | `read` | Get an account type that grows over time, with its rules. |
| `absenceAccountTypes.list` | `planday.api.absenceAccountTypes.list` | `read` | List the types of absence accounts. |
| `absenceAccountTypes.updateAccrued` | `planday.api.absenceAccountTypes.updateAccrued` | `destructive` | Replace the rules of an account type that grows over time. It can change what employees earn. Give all its rules, with absenceAccountTypes.getAccrued as the source. |
| `absenceRecords.decline` | `planday.api.absenceRecords.decline` | `destructive` | Decline absence that is registered. notify true tells the employee. |
| `absenceRecords.list` | `planday.api.absenceRecords.list` | `read` | List registered absence of employees. |
| `absenceRequests.approve` | `planday.api.absenceRequests.approve` | `destructive` | Approve an absence request. existingShifts says what happens to the employee's shifts in that period: NoAction keeps them, Delete deletes them, ChangeShiftType changes them. coverShifts says whether open shifts are made to cover for them. notify true tells the employee. |
| `absenceRequests.create` | `planday.api.absenceRequests.create` | `write` | Submit an absence request for an employee. Get the values from absenceRequests.getDraft first. status in the reply says whether it still waits or is approved already. |
| `absenceRequests.deny` | `planday.api.absenceRequests.deny` | `destructive` | Deny an absence request that is pending. notify true tells the employee. |
| `absenceRequests.getDraft` | `planday.api.absenceRequests.getDraft` | `read` | Get a draft of an absence request, with the days and hours filled in. Pass its values to absenceRequests.create. |
| `absenceRequests.list` | `planday.api.absenceRequests.list` | `read` | List absence requests, or filter by employee, status, period or change date. |
| `absenceTypes.list` | `planday.api.absenceTypes.list` | `read` | List the types of absence. |
| `availabilities.create` | `planday.api.availabilities.create` | `destructive` | Set whether an employee can work on a day. It replaces the entry that the day already has, also one the employee made. Look with availabilities.listForEmployee first. |
| `availabilities.delete` | `planday.api.availabilities.delete` | `destructive` | Delete an availability entry of an employee. |
| `availabilities.list` | `planday.api.availabilities.list` | `read` | List when employees can and cannot work. |
| `availabilities.listForEmployee` | `planday.api.availabilities.listForEmployee` | `read` | List when one employee can and cannot work. |
| `availabilities.update` | `planday.api.availabilities.update` | `destructive` | Replace whether an employee can work on a day, with the description and times. null clears one of them. The lock stays unless locked is given. |
| `budgets.list` | `planday.api.budgets.list` | `read` | List daily budgets. |
| `budgets.set` | `planday.api.budgets.set` | `destructive` | Create daily budgets, or replace those whose id you give. Send every value of a budget you change, as budgets.list has them. |
| `contractRules.assign` | `planday.api.contractRules.assign` | `destructive` | Give an employee another contract rule. It replaces the one they have. |
| `contractRules.get` | `planday.api.contractRules.get` | `read` | Get one contract rule. |
| `contractRules.getForEmployee` | `planday.api.contractRules.getForEmployee` | `read` | Get the contract rule of an employee. |
| `contractRules.list` | `planday.api.contractRules.list` | `read` | List contract rules, which set how many hours employees work. |
| `countries.list` | `planday.api.countries.list` | `read` | List countries with the ids that employees use. |
| `dataSets.list` | `planday.api.dataSets.list` | `read` | List the data sets of the data center. |
| `dataSets.listValues` | `planday.api.dataSets.listValues` | `read` | List the values of a data set in a period. |
| `dataSets.replaceValues` | `planday.api.dataSets.replaceValues` | `destructive` | Replace all values of a data set in a period. Planday accepts them and stores them later, so read dataSets.listValues afterwards. Planday clears every value in that time frame first, also those of other departments, and then stores yours. |
| `dataSets.setValues` | `planday.api.dataSets.setValues` | `destructive` | Store values in a data set. A value that is there for the same time is replaced. Planday accepts them and stores them later, so read dataSets.listValues afterwards. |
| `departments.create` | `planday.api.departments.create` | `write` | Create a department. |
| `departments.delete` | `planday.api.departments.delete` | `destructive` | Delete a department. Planday says to use this with caution. |
| `departments.get` | `planday.api.departments.get` | `read` | Get one department. |
| `departments.list` | `planday.api.departments.list` | `read` | List departments. |
| `departments.listEmployees` | `planday.api.departments.listEmployees` | `read` | List the ids of the employees in a department. |
| `departments.update` | `planday.api.departments.update` | `write` | Change the name and number of a department. Send both, because Planday does not say what happens to a number that is left out. |
| `employeeGroups.create` | `planday.api.employeeGroups.create` | `write` | Create an employee group, such as waiters. |
| `employeeGroups.delete` | `planday.api.employeeGroups.delete` | `destructive` | Delete an employee group. Planday says to use this with caution. |
| `employeeGroups.get` | `planday.api.employeeGroups.get` | `read` | Get one employee group. |
| `employeeGroups.list` | `planday.api.employeeGroups.list` | `read` | List employee groups. |
| `employeeGroups.listEmployees` | `planday.api.employeeGroups.listEmployees` | `read` | List the ids of the employees in a group. |
| `employeeGroups.update` | `planday.api.employeeGroups.update` | `write` | Rename an employee group. |
| `employeeImages.create` | `planday.api.employeeImages.create` | `write` | Set the picture of an image field of an employee that has none yet. |
| `employeeImages.delete` | `planday.api.employeeImages.delete` | `destructive` | Delete the picture in an image field of an employee. |
| `employeeImages.get` | `planday.api.employeeImages.get` | `read` | Get the picture in an image field of an employee. |
| `employeeImages.update` | `planday.api.employeeImages.update` | `write` | Replace the picture in an image field of an employee. |
| `employees.changeUsername` | `planday.api.employees.changeUsername` | `destructive` | Change the login of an employee. Planday emails the new address, and the change counts only after they click the link in it. |
| `employees.create` | `planday.api.employees.create` | `destructive` | Create an employee with an account. To invite them, use employees.invite. Without userName and email it is a draft employee. See employees.getFieldDefinitions for the fields this portal requires. |
| `employees.deactivate` | `planday.api.employees.deactivate` | `destructive` | Take away an employee's access, at once or from a day on. With keepShifts false, later shifts lose their employee. |
| `employees.get` | `planday.api.employees.get` | `read` | Get one employee with all details and custom fields. |
| `employees.getFieldDefinitions` | `planday.api.employees.getFieldDefinitions` | `read` | Get the fields an employee can have in this portal, custom fields included, and which are required. |
| `employees.getHistory` | `planday.api.employees.getHistory` | `read` | Get what was changed on an employee's account, when and by whom. |
| `employees.invite` | `planday.api.employees.invite` | `destructive` | Email an employee an invitation with a link to set their password. Give an email only for a draft employee: it becomes their login. Without one, a draft employee gets no invitation and the call still succeeds. |
| `employees.list` | `planday.api.employees.list` | `read` | List active employees, or search by name, email, phone or salary identifier. |
| `employees.listDeactivated` | `planday.api.employees.listDeactivated` | `read` | List employees who no longer have access. |
| `employees.listSupervisors` | `planday.api.employees.listSupervisors` | `read` | List employees who can be a supervisor. |
| `employees.reactivate` | `planday.api.employees.reactivate` | `destructive` | Give a deactivated employee access again, at once. |
| `employees.sendPasswordReset` | `planday.api.employees.sendPasswordReset` | `destructive` | Email an employee a link to reset their password. |
| `employees.update` | `planday.api.employees.update` | `write` | Change the name, phone, address, birth date, gender or job title of an employee. For departments, groups, pay details, contract, supervisor and custom fields use employees.updateEmployment, and for the login employees.changeUsername. |
| `employees.updateEmployment` | `planday.api.employees.updateEmployment` | `destructive` | Change departments, employee groups, employee type, bank account, social security number, salary identifier, contract, hours, first day of work, skills, supervisor or custom fields of an employee, whether they are a supervisor (isSupervisor), and whether other employees see their details (isPublic). For the email, which is their login, use employees.changeUsername. departments, employeeGroups and skillIds are whole lists, so send the ones to keep too. It can change what they see and how they are paid. |
| `employeeTypes.list` | `planday.api.employeeTypes.list` | `read` | List employee types. |
| `metrics.getValues` | `planday.api.metrics.getValues` | `read` | Calculate a metric for a department and period. |
| `metrics.list` | `planday.api.metrics.list` | `read` | List the metrics of the data center. |
| `payRates.get` | `planday.api.payRates.get` | `read` | Get the pay rate of an employee in a group. |
| `payRates.getDefault` | `planday.api.payRates.getDefault` | `read` | Get the default pay rate of an employee group. |
| `payRates.listDefaults` | `planday.api.payRates.listDefaults` | `read` | List the default pay rate of every employee group. |
| `payRates.listForEmployee` | `planday.api.payRates.listForEmployee` | `read` | List the pay rates of an employee in all their groups. |
| `payRates.listHistory` | `planday.api.payRates.listHistory` | `read` | List the pay rates of an employee in a group over time. |
| `payRates.set` | `planday.api.payRates.set` | `destructive` | Set the pay rate of employees in a group. It changes what they are paid. overwriteSalaries true also replaces rates that start later. |
| `payRates.setDefault` | `planday.api.payRates.setDefault` | `destructive` | Set the default pay rate of an employee group. |
| `payroll.query` | `planday.api.payroll.query` | `read` | Get the payroll of departments for up to 3 months: shifts, supplements, salaries, absence and leave pay. The salary of a shift already includes its supplements and leaves out unpaid breaks. |
| `portal.get` | `planday.api.portal.get` | `read` | Get the Planday portal behind this sign-in: company name, country, time zone and connected portals. |
| `positions.create` | `planday.api.positions.create` | `write` | Create a position in a department for an employee group. |
| `positions.delete` | `planday.api.positions.delete` | `destructive` | Delete a position. deleteOption says what happens to its shifts after today: KeepPosition, RemovePosition, ReplacePosition, or DeleteShifts, which deletes them. |
| `positions.get` | `planday.api.positions.get` | `read` | Get one position. |
| `positions.list` | `planday.api.positions.list` | `read` | List positions, the places that shifts fill. |
| `positions.update` | `planday.api.positions.update` | `write` | Change a position. Give all values that must stay, most of which positions.get has, because Planday does not say what happens to those left out. |
| `punchClock.endBreak` | `planday.api.punchClock.endBreak` | `write` | End the break of an employee, now or at a given time. |
| `punchClock.getBreakAccess` | `planday.api.punchClock.getBreakAccess` | `read` | See whether an employee can take breaks in a punch clock record. |
| `punchClock.getByShift` | `planday.api.punchClock.getByShift` | `read` | Get the punch clock record of a shift. |
| `punchClock.list` | `planday.api.punchClock.list` | `read` | List punch clock records in a period. |
| `punchClock.listBreaks` | `planday.api.punchClock.listBreaks` | `read` | List the breaks of a punch clock record. |
| `punchClock.listTodaysShifts` | `planday.api.punchClock.listTodaysShifts` | `read` | List the shifts of today that employees can punch in to. |
| `punchClock.punchIn` | `planday.api.punchClock.punchIn` | `write` | Punch an employee in to a shift, now or at a given time. Without shiftId, Planday makes a new shift, and employeeGroupId is needed. The hours can count towards pay. |
| `punchClock.punchInEmployee` | `planday.api.punchClock.punchInEmployee` | `write` | Punch an employee in to their current or next shift, now or at a given time. Give shiftId when they have several shifts that day. |
| `punchClock.punchOut` | `planday.api.punchClock.punchOut` | `write` | Punch an employee out of a punch clock record, now or at a given time. The hours can count towards pay. |
| `punchClock.punchOutEmployee` | `planday.api.punchClock.punchOutEmployee` | `write` | Punch an employee out of the shift they are punched in to, now or at a given time. |
| `punchClock.startBreak` | `planday.api.punchClock.startBreak` | `write` | Start a break of an employee, now or at a given time. |
| `reports.getSchedulingHistory` | `planday.api.reports.getSchedulingHistory` | `read` | Get a report of the shifts in a period, with employee, times, breaks and whether they are approved. |
| `revenue.delete` | `planday.api.revenue.delete` | `destructive` | Delete the revenue of a revenue unit on a day. |
| `revenue.list` | `planday.api.revenue.list` | `read` | List revenue by day and revenue unit. |
| `revenue.set` | `planday.api.revenue.set` | `destructive` | Set the revenue of a revenue unit on a day. It replaces the amount that is there. |
| `revenueUnits.create` | `planday.api.revenueUnits.create` | `write` | Create a revenue unit. |
| `revenueUnits.list` | `planday.api.revenueUnits.list` | `read` | List revenue units, the places where a department earns money. |
| `revenueUnits.listForDepartment` | `planday.api.revenueUnits.listForDepartment` | `read` | List the revenue units of a department. |
| `revenueUnits.update` | `planday.api.revenueUnits.update` | `write` | Change a revenue unit. All values are needed: revenueUnits.list has the present ones. |
| `salaries.get` | `planday.api.salaries.get` | `read` | Get the salary of an employee. null means that none is set. |
| `salaries.listHistory` | `planday.api.salaries.listHistory` | `read` | List the salaries of an employee over time. |
| `salaries.listTypes` | `planday.api.salaries.listTypes` | `read` | List salary types. |
| `salaries.set` | `planday.api.salaries.set` | `destructive` | Set the salary of an employee for a period. It changes what they are paid. |
| `salaryAllocations.get` | `planday.api.salaryAllocations.get` | `read` | Get how the salary of an employee is spread over the schedule. null means that none is set. |
| `salaryAllocations.listHistory` | `planday.api.salaryAllocations.listHistory` | `read` | List how the salary of an employee was spread over the schedule in the past. |
| `salaryAllocations.setBusinessDays` | `planday.api.salaryAllocations.setBusinessDays` | `destructive` | Spread the monthly salary of an employee over chosen business days. |
| `salaryAllocations.setMonthlySalary` | `planday.api.salaryAllocations.setMonthlySalary` | `destructive` | Spread the monthly salary of an employee over the hours they are scheduled for. The total stays the monthly salary. |
| `salaryAllocations.setScheduledHours` | `planday.api.salaryAllocations.setScheduledHours` | `destructive` | Cost the scheduled hours of an employee by an hourly rate from salary and contract hours. The total can differ from the monthly salary. |
| `salaryAllocations.turnOff` | `planday.api.salaryAllocations.turnOff` | `destructive` | Leave the salary of an employee out of the cost of the schedule. |
| `salaryIdentifiers.get` | `planday.api.salaryIdentifiers.get` | `read` | Get the ids an employee has in the payroll system. |
| `salaryIdentifiers.getForDepartment` | `planday.api.salaryIdentifiers.getForDepartment` | `read` | Get the payroll id of an employee in a department. |
| `salaryIdentifiers.list` | `planday.api.salaryIdentifiers.list` | `read` | List the payroll ids of all employees. |
| `salaryIdentifiers.set` | `planday.api.salaryIdentifiers.set` | `destructive` | Set the ids an employee has in the payroll system. A wrong one can pay the wrong person. |
| `salaryIdentifiers.setForDepartment` | `planday.api.salaryIdentifiers.setForDepartment` | `destructive` | Set the payroll id of an employee in a department. A wrong one can pay the wrong person. |
| `scheduleDays.list` | `planday.api.scheduleDays.list` | `read` | List the title, notes and visibility of schedule days. |
| `scheduleDays.update` | `planday.api.scheduleDays.update` | `destructive` | Set the title, notes and visibility of a schedule day. isVisible true shows the day to employees. Send the title and description too, because Planday does not say what happens to those left out. |
| `sections.create` | `planday.api.sections.create` | `write` | Create a section of positions or of employees in a department. |
| `sections.delete` | `planday.api.sections.delete` | `destructive` | Delete a section. |
| `sections.list` | `planday.api.sections.list` | `read` | List the sections of the schedule. |
| `sections.listColors` | `planday.api.sections.listColors` | `read` | List the colors a section can have. |
| `sections.update` | `planday.api.sections.update` | `write` | Change the name or color of a section. The color stays when it is left out. |
| `securityGroups.list` | `planday.api.securityGroups.list` | `read` | List security groups, which decide what administrators may do. |
| `securityGroups.listMemberships` | `planday.api.securityGroups.listMemberships` | `read` | List the security groups of an employee. |
| `securityGroups.removeMember` | `planday.api.securityGroups.removeMember` | `destructive` | Take an employee out of security groups, which takes away the rights they got there. |
| `securityGroups.setMember` | `planday.api.securityGroups.setMember` | `destructive` | Give an employee the rights of a security group, for all departments or for those you list. For someone who is in the group already, it changes the departments they have. |
| `shifts.approve` | `planday.api.shifts.approve` | `destructive` | Approve a shift for payroll. |
| `shifts.approveRequest` | `planday.api.shifts.approveRequest` | `destructive` | Give an open shift to an employee who asked for it. The employee gets a message or a text only when notifyByMessage or notifyBySms is true. |
| `shifts.approveSwap` | `planday.api.shifts.approveSwap` | `destructive` | Approve a swap or handover of a shift. Both employees get a message or a text only when notifyByMessage or notifyBySms is true. |
| `shifts.assign` | `planday.api.shifts.assign` | `destructive` | Give a shift to an employee, or make it open with employeeId null. |
| `shifts.create` | `planday.api.shifts.create` | `destructive` | Create a shift that is visible to employees at once. Without employeeId it is an open shift. allowConflicts true creates it even when it conflicts with other shifts or rules. For a shift nobody sees yet, use shifts.createDraft. |
| `shifts.createDraft` | `planday.api.shifts.createDraft` | `write` | Create a draft of a shift. Employees do not see it until shifts.publishDrafts. |
| `shifts.createMany` | `planday.api.shifts.createMany` | `destructive` | Create up to 50 shifts in one department. If one of them fails, none is created. isDraft false shows a shift to employees at once. |
| `shifts.declineRequest` | `planday.api.shifts.declineRequest` | `destructive` | Decline the request of one employee for a shift. The employee gets a message or a text only when notifyByMessage or notifyBySms is true. |
| `shifts.declineSwap` | `planday.api.shifts.declineSwap` | `destructive` | Decline a swap or handover of a shift. Both employees get a message or a text only when notifyByMessage or notifyBySms is true. |
| `shifts.delete` | `planday.api.shifts.delete` | `destructive` | Delete a shift. |
| `shifts.get` | `planday.api.shifts.get` | `read` | Get one shift. |
| `shifts.getHistory` | `planday.api.shifts.getHistory` | `read` | Get what was changed on a shift, when and by whom. |
| `shifts.list` | `planday.api.shifts.list` | `read` | List shifts, or filter by department, group, position, employee, status, day or change time. |
| `shifts.listDeleted` | `planday.api.shifts.listDeleted` | `read` | List deleted shifts. |
| `shifts.listRequests` | `planday.api.shifts.listRequests` | `read` | List open shifts that employees have asked for. |
| `shifts.listStatuses` | `planday.api.shifts.listStatuses` | `read` | List the statuses a shift can have. |
| `shifts.listSwaps` | `planday.api.shifts.listSwaps` | `read` | List swaps and handovers of shifts that wait for approval. |
| `shifts.publishDrafts` | `planday.api.shifts.publishDrafts` | `destructive` | Show draft shifts to employees. |
| `shifts.update` | `planday.api.shifts.update` | `destructive` | Change a shift, also one that employees see. manualBreaks replaces all manual breaks, an empty list removes them, and breaks that no longer fit after new times are removed too. Give all values that must stay, most of which shifts.get has, because Planday does not say what happens to those left out. isDraft false publishes a draft. |
| `shiftTypes.create` | `planday.api.shiftTypes.create` | `write` | Create a shift type. |
| `shiftTypes.list` | `planday.api.shiftTypes.list` | `read` | List shift types, such as normal, sick or training. |
| `shiftTypes.update` | `planday.api.shiftTypes.update` | `destructive` | Change a shift type. Its salary code and supplements decide how shifts are paid. Send every value, because Planday does not say what happens to those left out. |
| `skills.create` | `planday.api.skills.create` | `write` | Create a skill. |
| `skills.delete` | `planday.api.skills.delete` | `destructive` | Delete a skill. |
| `skills.list` | `planday.api.skills.list` | `read` | List the skills of the portal. |
| `skills.listForScheduling` | `planday.api.skills.listForScheduling` | `read` | List the skills that shifts of a department can ask for. |
| `skills.update` | `planday.api.skills.update` | `write` | Change the name, description or time limit of a skill. Send the description too, because Planday does not say what happens when it is left out. |
| `terminationTypes.list` | `planday.api.terminationTypes.list` | `read` | List the reasons for leaving that employees.deactivate takes. |
| `timeAndCost.get` | `planday.api.timeAndCost.get` | `read` | Get the hours and cost of all shifts of a department in a period. |
| `timesheets.approve` | `planday.api.timesheets.approve` | `destructive` | Approve timesheets of an employee for payroll. The same call can create, change and delete shifts in them. |
| `timesheets.approveOne` | `planday.api.timesheets.approveOne` | `destructive` | Approve one shift with the start and end you give, for payroll. |
| `timesheets.delete` | `planday.api.timesheets.delete` | `destructive` | Delete the shifts behind timesheets, in the schedule, the punch clock or both. |
| `timesheets.list` | `planday.api.timesheets.list` | `read` | List timesheets in a period, with scheduled and punched hours. |
| `timesheets.recalculate` | `planday.api.timesheets.recalculate` | `read` | Calculate hours, breaks and pay for the times you give. Planday lists this under reading rights. |
| `timesheets.unapprove` | `planday.api.timesheets.unapprove` | `destructive` | Take back the approval of timesheets. |

## Auth

In Planday, open Settings > Integrations > API Access as an administrator. Choose Create app, select the scopes you need, save, and press Authorize on its card. Then copy the Application ID and the Token from the card.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/planday

## License

Apache-2.0
