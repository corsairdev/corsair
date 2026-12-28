# @corsair-dev/leapcrm

Work with customers, jobs, appointments, production schedules, tasks, files and payments in Leap CRM (JobProgress), the CRM for roofers and home improvement contractors.

## Install

```bash
pnpm add @corsair-dev/leapcrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.create` | `leapcrm.api.appointments.create` | `write` | Create an appointment that nobody else is invited to. appointments.createWithGuests adds people and reminders. Accounts can be set to move the job to a later stage when this happens. Leap does not say in which time zone it reads the times, so check the reply. |
| `appointments.createWithGuests` | `leapcrm.api.appointments.createWithGuests` | `destructive` | Create an appointment with other users, people from outside or reminders. They can get emails about it. Accounts can be set to move the job to a later stage when this happens. Leap does not say in which time zone it reads the times, so check the reply. |
| `appointments.getResult` | `leapcrm.api.appointments.getResult` | `read` | Read the result of an appointment. |
| `appointments.list` | `leapcrm.api.appointments.list` | `read` | List the appointments, and search or filter them. Some users only get their own. |
| `appointments.listResultOptions` | `leapcrm.api.appointments.listResultOptions` | `read` | List the results that an appointment can get, such as a sale, with the fields to fill in. |
| `appointments.setResult` | `leapcrm.api.appointments.setResult` | `write` | Set the result of an appointment, such as a sale. The account can have automations that start with it. Accounts can be set to move the job to a later stage when this happens. |
| `appointments.update` | `leapcrm.api.appointments.update` | `destructive` | Save an appointment again. Leap does not say what happens to fields that you leave out. So read it first with appointments.list, its ID in ids, and attendees, jobs and reminders in includes, and send all of it back. A full-day one needs date, which the read does not show: it is the day of start_date_time in the time zone of the company. People on it can get emails. An empty list is not sent, because a form cannot hold one, so it takes nothing off. Leap does not say in which time zone it reads the times, so check the reply. |
| `changeOrders.list` | `leapcrm.api.changeOrders.list` | `read` | List the change orders of a job with their items. |
| `contacts.list` | `leapcrm.api.contacts.list` | `read` | List the contacts, who can belong to several jobs, with phones, emails and jobs. phone finds a number however it is written. |
| `countries.list` | `leapcrm.api.countries.list` | `read` | List the countries and their IDs for addresses. |
| `countries.listStates` | `leapcrm.api.countries.listStates` | `read` | List the states of a country and their IDs for addresses. |
| `customers.create` | `leapcrm.api.customers.create` | `write` | Create a customer. Leap does not say what happens when one with the same phone or email exists, so look with customers.list first. A company with is_commercial true needs company_name instead of a first and last name. Leap may pass this on to QuickBooks when the account is connected to it. |
| `customers.get` | `leapcrm.api.customers.get` | `read` | Read one customer. |
| `customers.list` | `leapcrm.api.customers.list` | `read` | List the customers, and search or filter them. query looks at names and emails, keyword at names and addresses, phone and email at exactly that. Name what you need in includes: without it phones and addresses are missing. |
| `customers.update` | `leapcrm.api.customers.update` | `destructive` | Save a customer again. Leap wants the name and all phone numbers with every change, and does not say what happens to other fields that you leave out. So read it first with phones, address, billing, rep, contacts, canvasser, call_center_rep, referred_by, flags and custom_fields.options.sub_options in includes, and send all of it back. The extension of a phone number and the second line of an address can get lost, because the API has no field to send them. custom_fields replaces every saved value. Without custom_fields those stay. An empty list is not sent, because a form cannot hold one, so it takes nothing off. Leap may pass this on to QuickBooks when the account is connected to it. |
| `customFields.list` | `leapcrm.api.customFields.list` | `read` | List the custom fields of customers or jobs with their options. includes with options.sub_options shows the values that can be picked. |
| `customFields.listSubOptions` | `leapcrm.api.customFields.listSubOptions` | `read` | List what can be picked under one option of a custom field. |
| `divisions.list` | `leapcrm.api.divisions.list` | `read` | List the divisions of the company. |
| `flags.list` | `leapcrm.api.flags.list` | `read` | List the flags that customers or jobs can have. |
| `invoices.list` | `leapcrm.api.invoices.list` | `read` | List the invoices of a job. Without status these are the open ones. Leap refuses it when the person behind the token may not see financials. |
| `itemCategories.list` | `leapcrm.api.itemCategories.list` | `read` | List the categories of the price list. items in includes shows the materials and labor in them. |
| `items.create` | `leapcrm.api.items.create` | `write` | Add a material, labor or other item to the price list. |
| `items.delete` | `leapcrm.api.items.delete` | `destructive` | Delete an item from the price list. |
| `items.update` | `leapcrm.api.items.update` | `destructive` | Save an item of the price list again, with its cost and price. Leap wants the category, unit and cost every time and does not say what happens to other fields that you leave out, so send all of them. An empty list is not sent, because a form cannot hold one, so it takes nothing off. |
| `jobFiles.createFolder` | `leapcrm.api.jobFiles.createFolder` | `write` | Find a folder of a job by its name or path, and create it when there is none. |
| `jobFiles.list` | `leapcrm.api.jobFiles.list` | `read` | List the folders and files of a job. Without parent_id these are the top folders. With one it is what is inside. A folder has no mime_type. |
| `jobFiles.upload` | `leapcrm.api.jobFiles.upload` | `write` | Add a file to a job, in the folder of your choice. It can have up to 25 MB. |
| `jobFiles.uploadContract` | `leapcrm.api.jobFiles.uploadContract` | `write` | Add a file to the contracts of a job. Accounts can be set to move the job to a later stage when this happens. It can have up to 25 MB. |
| `jobFiles.uploadEstimate` | `leapcrm.api.jobFiles.uploadEstimate` | `write` | Add a file to the estimates of a job. Accounts can be set to move the job to a later stage when this happens. It can have up to 25 MB. |
| `jobFiles.uploadMaterialList` | `leapcrm.api.jobFiles.uploadMaterialList` | `write` | Add a file to the material lists of a job. It can have up to 25 MB. |
| `jobFiles.uploadMeasurement` | `leapcrm.api.jobFiles.uploadMeasurement` | `write` | Add a file to the measurements of a job. It can have up to 25 MB. |
| `jobFiles.uploadPhoto` | `leapcrm.api.jobFiles.uploadPhoto` | `write` | Add a photo to a job, in a folder given by its name. It can have up to 25 MB. |
| `jobFiles.uploadProposal` | `leapcrm.api.jobFiles.uploadProposal` | `write` | Add a file to the proposals of a job. Accounts can be set to move the job to a later stage when this happens. It can have up to 25 MB. |
| `jobFiles.uploadWorkOrder` | `leapcrm.api.jobFiles.uploadWorkOrder` | `write` | Add a file to the work orders of a job. It can have up to 25 MB. |
| `jobNotes.create` | `leapcrm.api.jobNotes.create` | `write` | Add a note to a job. |
| `jobNotes.list` | `leapcrm.api.jobNotes.list` | `read` | List the notes of a job. |
| `jobNotes.update` | `leapcrm.api.jobNotes.update` | `write` | Replace the text of a job note. |
| `jobs.create` | `leapcrm.api.jobs.create` | `write` | Create a job for a customer. It starts in the first stage of the workflow. Subcontractors are added with jobs.update, because they can then see the job. |
| `jobs.get` | `leapcrm.api.jobs.get` | `read` | Read one job with its stage. |
| `jobs.getFinancialSummary` | `leapcrm.api.jobs.getFinancialSummary` | `read` | Read what a job costs, what was paid and what is still owed. Leap refuses it when the person behind the token may not see financials. |
| `jobs.list` | `leapcrm.api.jobs.list` | `read` | List the jobs, and search or filter them. Lost, archived and deleted jobs are only in here when you ask for them. |
| `jobs.listStageHistory` | `leapcrm.api.jobs.listStageHistory` | `read` | List the stages a job went through, with their dates. |
| `jobs.moveToStage` | `leapcrm.api.jobs.moveToStage` | `destructive` | Move a job to another stage of the workflow. The account can have automations that start there and write to the customer. |
| `jobs.setPrice` | `leapcrm.api.jobs.setPrice` | `destructive` | Set the price of a job, and its tax. Accounts that approve prices first save a request instead, and the reply then has job_price_request, which waits for approval. Leap documents no tax_amount in the reply, so look at the tax in Leap when you send one. Leap may pass this on to QuickBooks when the account is connected to it. Leap refuses it when the person behind the token may not see financials. |
| `jobs.update` | `leapcrm.api.jobs.update` | `destructive` | Save a job again. Leap wants the customer, description and all trades with every change, and does not say what happens to other fields that you leave out. So read it first with address, trades, work_types, reps, estimators, sub_contractors, division and custom_fields.options.sub_options in includes, and send all of it back. No read shows the job_types and contacts of a job, so look at them in Leap. Another customer_id moves the job to that customer. Subcontractors can see the jobs they are on. contacts adds people and removes nobody. custom_fields replaces every saved value. An empty list is not sent, because a form cannot hold one, so it takes nothing off. The stage stays: jobs.moveToStage changes it. |
| `measurements.create` | `leapcrm.api.measurements.create` | `write` | Add a measurement to a job. Leap makes a PDF of it. |
| `payments.list` | `leapcrm.api.payments.list` | `read` | List the payments of a job. Leap refuses it when the person behind the token may not see financials. |
| `payments.listMethods` | `leapcrm.api.payments.listMethods` | `read` | List the ways to pay that the account uses. |
| `payments.record` | `leapcrm.api.payments.record` | `destructive` | Record that a customer paid for a job. It changes what the customer owes and moves no money. The API cannot take it back. Leap may pass this on to QuickBooks when the account is connected to it. Leap refuses it when the person behind the token may not see financials. |
| `proposals.list` | `leapcrm.api.proposals.list` | `read` | List the proposals with their files. Links to Google Sheets are left out, because they can open without a sign-in: proposals.revealSheetLinks shows them. |
| `proposals.revealSheetLinks` | `leapcrm.api.proposals.revealSheetLinks` | `destructive` | List the proposals like proposals.list, with the links to their Google Sheets. Whoever has such a link may be able to change the sheet. |
| `prospects.create` | `leapcrm.api.prospects.create` | `write` | Create a customer together with a first job in one call. If anything in it is wrong, Leap saves neither. Leap may pass this on to QuickBooks when the account is connected to it. |
| `referrals.list` | `leapcrm.api.referrals.list` | `read` | List where customers can come from, such as ads. |
| `schedules.create` | `leapcrm.api.schedules.create` | `write` | Plan a job on the production calendar and tell nobody: no notification, no reminder and no event in Google Calendar. schedules.createWithCrew has those, and adds subcontractors. |
| `schedules.createWithCrew` | `leapcrm.api.schedules.createWithCrew` | `destructive` | Plan a job on the production calendar with its crew, and choose whether the reps are notified. The crew sees the job on its own list and may have to confirm. Reminders go out before the start, and each rep with a connected Google Calendar gets an event there. |
| `schedules.delete` | `leapcrm.api.schedules.delete` | `destructive` | Delete an entry of the production calendar. Nobody is told. |
| `schedules.get` | `leapcrm.api.schedules.get` | `read` | Read one entry of the production calendar. |
| `schedules.list` | `leapcrm.api.schedules.list` | `read` | List what is on the production calendar: job schedules and events. date gives those of a day and later. |
| `schedules.update` | `leapcrm.api.schedules.update` | `destructive` | Replace an entry of the production calendar. Leap resets what is missing, and takes the crew, trades, work types and notes off that you do not name. So read it first with sub_contractors, reps, trades, work_types, work_crew_notes and reminders in includes, and send all of it back. New people in the crew are always told. Changing one entry of a series gives it a new ID, which is in the reply. When that reply is lost, look for the entry with schedules.list before you change it again. |
| `subcontractors.list` | `leapcrm.api.subcontractors.list` | `read` | List the subcontractors of the company with their trades. |
| `suppliers.list` | `leapcrm.api.suppliers.list` | `read` | List the suppliers of the company. |
| `tasks.complete` | `leapcrm.api.tasks.complete` | `destructive` | Mark a task as done. Leap tells the users who are set to hear of it. A stage change that waits for this task can then go on. The API cannot open it again. |
| `tasks.create` | `leapcrm.api.tasks.create` | `write` | Create a task for users of the account, without an email or message about it. |
| `tasks.createAndNotify` | `leapcrm.api.tasks.createAndNotify` | `destructive` | Create a task and choose who hears of it: an email or message now, and users who are told when it is done. It can also go to roles on the job, and subs are people from outside. |
| `tasks.delete` | `leapcrm.api.tasks.delete` | `destructive` | Delete a task for good. |
| `tasks.get` | `leapcrm.api.tasks.get` | `read` | Read one task, with who does it and who is told when it is done. |
| `tasks.list` | `leapcrm.api.tasks.list` | `read` | List the tasks, newest first. Some users only get their own. |
| `tasks.setNotifiedUsers` | `leapcrm.api.tasks.setNotifiedUsers` | `destructive` | Replace the list of users who are told when a task is done. An empty list clears it. |
| `tasks.update` | `leapcrm.api.tasks.update` | `write` | Change a task. Fields that you leave out stay. Who does the task cannot change. |
| `trades.list` | `leapcrm.api.trades.list` | `read` | List the trades of the company, such as roofing, with their work types and measurements when you ask for them. |
| `users.checkEmail` | `leapcrm.api.users.checkEmail` | `read` | Check whether a user with this email exists in Leap. The answer null means yes. When there is none, Leap answers 404 and the call fails with Not found. |
| `users.list` | `leapcrm.api.users.list` | `read` | List the users of the company, and search them. |
| `vendorBills.list` | `leapcrm.api.vendorBills.list` | `read` | List the bills of vendors for a job. Leap refuses it when the person behind the token may not see financials. |
| `workflowStages.list` | `leapcrm.api.workflowStages.list` | `read` | List the stages that jobs go through. jobs.moveToStage needs the code of a stage. |
| `worksheets.createContract` | `leapcrm.api.worksheets.createContract` | `write` | Create a contract for a job from a list of items. Leap makes a worksheet and a PDF of it and sends it to nobody. Accounts can be set to move the job to a later stage when this happens. |
| `worksheets.createEstimate` | `leapcrm.api.worksheets.createEstimate` | `write` | Create an estimate for a job from a list of items. Leap makes a worksheet and a PDF of it and sends it to nobody. Accounts can be set to move the job to a later stage when this happens. |
| `worksheets.createMaterialList` | `leapcrm.api.worksheets.createMaterialList` | `write` | Create a material list for a job from a list of items. Leap makes a worksheet and a PDF of it and sends it to nobody. |
| `worksheets.createProposal` | `leapcrm.api.worksheets.createProposal` | `write` | Create a proposal for a job from a list of items. Leap makes a worksheet and a PDF of it and sends it to nobody. Accounts can be set to move the job to a later stage when this happens. |
| `worksheets.createWorkOrder` | `leapcrm.api.worksheets.createWorkOrder` | `write` | Create a work order for a job from a list of items. Leap makes a worksheet and a PDF of it and sends it to nobody. |
| `worksheets.get` | `leapcrm.api.worksheets.get` | `read` | Read one worksheet with its items, costs and prices. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leapcrm

## License

Apache-2.0
