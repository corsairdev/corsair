# @corsair-dev/adobeanalytics

Run Adobe Analytics reports and manage segments, calculated metrics, projects, date ranges, annotations and report suites.

## Install

```bash
pnpm add @corsair-dev/adobeanalytics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.listCompanies` | `adobeanalytics.api.account.listCompanies` | `read` | List the Adobe organizations and Analytics companies this sign-in can reach. With more than one company, save the globalCompanyId you want as the company ID of the connection. |
| `annotations.create` | `adobeanalytics.api.annotations.create` | `write` | Add a note to a date or a period, such as a launch or an outage. People you share it with see it in their reports. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared. |
| `annotations.delete` | `adobeanalytics.api.annotations.delete` | `destructive` | Delete an annotation. It is hidden from everyone, in all menus and lists. annotations.get still returns it. |
| `annotations.get` | `adobeanalytics.api.annotations.get` | `read` | Read one annotation. |
| `annotations.list` | `adobeanalytics.api.annotations.list` | `read` | List annotations, the notes on dates that people see in their reports. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `annotations.update` | `adobeanalytics.api.annotations.update` | `write` | Change an annotation. Fields you leave out stay. |
| `calculatedMetrics.create` | `adobeanalytics.api.calculatedMetrics.create` | `write` | Create a calculated metric. Check the definition with calculatedMetrics.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared. |
| `calculatedMetrics.delete` | `adobeanalytics.api.calculatedMetrics.delete` | `destructive` | Delete a calculated metric. Adobe does not say what happens to reports and projects that use it, so look for them first. |
| `calculatedMetrics.get` | `adobeanalytics.api.calculatedMetrics.get` | `read` | Read a calculated metric. Set expansion to definition for its content. |
| `calculatedMetrics.getFunction` | `adobeanalytics.api.calculatedMetrics.getFunction` | `read` | Read one function with its parameters. |
| `calculatedMetrics.list` | `adobeanalytics.api.calculatedMetrics.list` | `read` | List calculated metrics. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `calculatedMetrics.listFunctions` | `adobeanalytics.api.calculatedMetrics.listFunctions` | `read` | List the functions a calculated metric can use, such as divide. |
| `calculatedMetrics.replaceDefinition` | `adobeanalytics.api.calculatedMetrics.replaceDefinition` | `destructive` | Replace the content of a calculated metric. Every report, project and alert that uses it shows other numbers from then on. The old content is gone, so read it first and keep a copy. |
| `calculatedMetrics.update` | `adobeanalytics.api.calculatedMetrics.update` | `write` | Change the name or description of a calculated metric. Everyone it is shared with sees the change. Fields you leave out stay. |
| `calculatedMetrics.validate` | `adobeanalytics.api.calculatedMetrics.validate` | `read` | Check the definition of a calculated metric without saving it. |
| `classifications.getDataset` | `adobeanalytics.api.classifications.getDataset` | `read` | Read one classification dataset with its columns. |
| `classifications.getJob` | `adobeanalytics.api.classifications.getJob` | `read` | Read the status of one classification job. |
| `classifications.importRows` | `adobeanalytics.api.classifications.importRows` | `destructive` | Import classification values for keys, such as the product name for a product ID. Values that a key has already can be overwritten, and reports show the new ones. Leave out the columns you have no value for. To empty one cell, give the row action delete-field with an empty text for the column. An empty text without it empties the whole column for every key, and is refused unless clearColumn is true. delete-key removes a key with all its values. It runs in the background: read classifications.getJob. |
| `classifications.listDatasets` | `adobeanalytics.api.classifications.listDatasets` | `read` | List what can be classified in a report suite, with the dataset IDs that imports and exports need. |
| `classifications.listExportFiles` | `adobeanalytics.api.classifications.listExportFiles` | `read` | List the files of a finished export job. |
| `classifications.listJobs` | `adobeanalytics.api.classifications.listJobs` | `read` | List the import and export jobs of a classification dataset. |
| `dataRepair.createJob` | `adobeanalytics.api.dataRepair.createJob` | `destructive` | Permanently delete or change collected data of a report suite, in the rows a filter matches. This cannot be undone, it also reaches the data sent on to Adobe Experience Platform, and Adobe charges for the rows it scans. Every delete needs a filter: without one Adobe clears the variable in every row. The dates are the ones of the estimate, in the time zone of the report suite, and end before the current month. One job runs at a time in a report suite. Set validateOnly true first, and try it on a development report suite and one day. Then follow dataRepair.getJob. |
| `dataRepair.estimate` | `adobeanalytics.api.dataRepair.estimate` | `read` | Count the server calls a data repair would scan, which sets its price. The reply has the validationToken that dataRepair.createJob needs, for the same dates. Data Repair is a paid extra. |
| `dataRepair.getJob` | `adobeanalytics.api.dataRepair.getJob` | `read` | Read the progress of one data repair job. |
| `dataRepair.listJobs` | `adobeanalytics.api.dataRepair.listJobs` | `read` | List the data repair jobs of a report suite. |
| `dataSources.getAccount` | `adobeanalytics.api.dataSources.getAccount` | `read` | Read one Data Sources account. The FTP login is left out. |
| `dataSources.getJob` | `adobeanalytics.api.dataSources.getJob` | `read` | Read one upload to a Data Sources account. |
| `dataSources.listAccounts` | `adobeanalytics.api.dataSources.listAccounts` | `read` | List the Data Sources accounts of a report suite, which take in data from outside. FTP logins are left out. |
| `dataSources.listJobs` | `adobeanalytics.api.dataSources.listJobs` | `read` | List the uploads to a Data Sources account with status and errors. |
| `dataWarehouse.getReport` | `adobeanalytics.api.dataWarehouse.getReport` | `read` | Read one Data Warehouse report, with its delivery status. |
| `dataWarehouse.getRequest` | `adobeanalytics.api.dataWarehouse.getRequest` | `read` | Read one Data Warehouse request. |
| `dataWarehouse.listReports` | `adobeanalytics.api.dataWarehouse.listReports` | `read` | List the reports that one Data Warehouse request made or is making, with their status. Adobe has no further pages here. When the list is as long as limit, narrow the dates or raise limit, or say that you saw only a part. |
| `dataWarehouse.listRequests` | `adobeanalytics.api.dataWarehouse.listRequests` | `read` | List the Data Warehouse requests of a report suite, with their schedule and status. Adobe has no further pages here. When the list is as long as limit, narrow the dates or raise limit, or say that you saw only a part. |
| `dataWarehouse.resendReport` | `adobeanalytics.api.dataWarehouse.resendReport` | `destructive` | Send a finished Data Warehouse report to its destination once more, such as an email address or a storage bucket. |
| `dateRanges.create` | `adobeanalytics.api.dateRanges.create` | `write` | Save a date range for use in reports. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared. |
| `dateRanges.delete` | `adobeanalytics.api.dateRanges.delete` | `destructive` | Delete a saved date range for good. |
| `dateRanges.get` | `adobeanalytics.api.dateRanges.get` | `read` | Read one saved date range. |
| `dateRanges.list` | `adobeanalytics.api.dateRanges.list` | `read` | List saved date ranges. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `dateRanges.update` | `adobeanalytics.api.dateRanges.update` | `destructive` | Change a saved date range. Fields you leave out stay. Projects that use it show the new period. Templates cannot be changed. |
| `dimensions.get` | `adobeanalytics.api.dimensions.get` | `read` | Read one dimension of a report suite. |
| `dimensions.list` | `adobeanalytics.api.dimensions.list` | `read` | List the dimensions of a report suite, such as page, country and eVars, with the IDs that reports use. |
| `metrics.get` | `adobeanalytics.api.metrics.get` | `read` | Read one metric of a report suite. |
| `metrics.list` | `adobeanalytics.api.metrics.list` | `read` | List the metrics of a report suite, such as visits, orders and custom events, with the IDs that reports use. |
| `projects.create` | `adobeanalytics.api.projects.create` | `write` | Create a Workspace project. Check the definition with projects.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared. |
| `projects.delete` | `adobeanalytics.api.projects.delete` | `destructive` | Delete a Workspace project. It is hidden from everyone it is shared with, in all menus and lists. projects.get still returns it. |
| `projects.get` | `adobeanalytics.api.projects.get` | `read` | Read a Workspace project. Set expansion to definition for its content. |
| `projects.list` | `adobeanalytics.api.projects.list` | `read` | List Workspace projects. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `projects.replaceDefinition` | `adobeanalytics.api.projects.replaceDefinition` | `destructive` | Replace the content of a Workspace project. Everyone it is shared with sees the new content. The old content is gone, so read it first and keep a copy. |
| `projects.update` | `adobeanalytics.api.projects.update` | `write` | Change the name or description of a Workspace project. Everyone it is shared with sees the change. Fields you leave out stay. |
| `projects.validate` | `adobeanalytics.api.projects.validate` | `read` | Check the definition of a Workspace project for a report suite without saving it. |
| `reports.listTopItems` | `adobeanalytics.api.reports.listTopItems` | `read` | List the most frequent values of one dimension, such as the top pages, with the itemId that a breakdown needs. The last 90 days when no dates are given. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `reports.run` | `adobeanalytics.api.reports.run` | `read` | Run a report: one or more metrics for a dimension, such as visits by page or by day, or only their totals without a dimension. dimensions.list and metrics.list have the IDs. A page has 50 rows unless settings.limit says more. totalElements is the number of all rows: read further pages, or say that you saw only a part. Dates are in the time zone of the report suite. Adobe allows 12 calls in 6 seconds and stops a call after 60 seconds, so ask for few rows and a short period. When note is there, columns are missing: say so. An empty table can also mean a wrong segment, a mistyped item or missing rights, not only no visits. Whether a value is a percentage shows in the type of the metric (metrics.get, calculatedMetrics.get), not here. A value can be the text NaN or Infinity when Adobe cannot calculate it. |
| `reports.runRealtime` | `adobeanalytics.api.reports.runRealtime` | `read` | Read what is happening on a site now, minute by minute. The report suite needs real-time reports turned on for the dimension and metric. The start can be 20 hours back at most. Give the minutes as dimensions with variables/daterangeminute, or get only totals. |
| `reportSuites.get` | `adobeanalytics.api.reportSuites.get` | `read` | Read one report suite. expansion adds settings, such as timezone and currency. |
| `reportSuites.list` | `adobeanalytics.api.reportSuites.list` | `read` | List the report suites of the company, each the data of a site or an app. Most other calls need an rsid from here. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `reportSuites.listMarketingChannels` | `adobeanalytics.api.reportSuites.listMarketingChannels` | `read` | List the marketing channels of report suites, such as paid search and email. |
| `reportSuites.listTimezones` | `adobeanalytics.api.reportSuites.listTimezones` | `read` | List the time zones a report suite can have. |
| `segments.create` | `adobeanalytics.api.segments.create` | `write` | Create a segment. Check the definition with segments.validate first. With a server-to-server credential it belongs to the technical account, and people see it only once it is shared. |
| `segments.delete` | `adobeanalytics.api.segments.delete` | `destructive` | Delete a segment. It is hidden from everyone, in all menus and lists. Reports and other sources that already use it can still use it, and segments.get still returns it. |
| `segments.get` | `adobeanalytics.api.segments.get` | `read` | Read a segment. Set expansion to definition for its content. |
| `segments.list` | `adobeanalytics.api.segments.list` | `read` | List segments, the filters that reports use. Without includeType you get your own. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `segments.replaceDefinition` | `adobeanalytics.api.segments.replaceDefinition` | `destructive` | Replace the content of a segment. Every report, project and alert that uses it shows other numbers from then on. The old content is gone, so read it first and keep a copy. |
| `segments.update` | `adobeanalytics.api.segments.update` | `write` | Change the name or description of a segment. Everyone it is shared with sees the change. Fields you leave out stay. |
| `segments.validate` | `adobeanalytics.api.segments.validate` | `read` | Check a segment definition for a report suite without saving it. |
| `shares.create` | `adobeanalytics.api.shares.create` | `destructive` | Share a segment or a project with a user, a group or everyone in the company. For a project, accessLevel says what they may do with it. |
| `shares.delete` | `adobeanalytics.api.shares.delete` | `destructive` | Remove a share from a component: the user, the group or everyone it was made for. |
| `shares.get` | `adobeanalytics.api.shares.get` | `read` | Read one share. |
| `shares.list` | `adobeanalytics.api.shares.list` | `read` | List what you shared with others. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `shares.listForComponents` | `adobeanalytics.api.shares.listForComponents` | `read` | List with whom components are shared, and what they may do. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `shares.listSharedWithMe` | `adobeanalytics.api.shares.listSharedWithMe` | `read` | List the IDs of the components others shared with you. |
| `shares.replaceForComponents` | `adobeanalytics.api.shares.replaceForComponents` | `destructive` | Set with whom components are shared. All shares they had before are removed, so read shares.listForComponents and give the full list back, each with its accessLevel. Adobe does not say what someone may do when that is left out. When Adobe refuses some components, the error says which, and the others may be saved. |
| `tags.create` | `adobeanalytics.api.tags.create` | `write` | Create tags, and put them on components. When Adobe refuses some of them, the error says which, and the others may be saved. |
| `tags.delete` | `adobeanalytics.api.tags.delete` | `destructive` | Delete a tag. It is removed from every component that has it. |
| `tags.findComponents` | `adobeanalytics.api.tags.findComponents` | `read` | Find the components that have a tag, by tag name. Several names go in one text with commas between them. |
| `tags.get` | `adobeanalytics.api.tags.get` | `read` | Read one tag with the components that have it. |
| `tags.list` | `adobeanalytics.api.tags.list` | `read` | List the tags of the company. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `tags.listForComponent` | `adobeanalytics.api.tags.listForComponent` | `read` | List the tags of one component, such as a segment. |
| `tags.removeFromComponents` | `adobeanalytics.api.tags.removeFromComponents` | `destructive` | Remove all tags from components. |
| `tags.replaceForComponents` | `adobeanalytics.api.tags.replaceForComponents` | `destructive` | Set the tags of components. All tags they had before are removed, so give the full list. When Adobe refuses some of them, the error says which, and the others may be saved. |
| `usageLogs.list` | `adobeanalytics.api.usageLogs.list` | `read` | List what users did in Adobe Analytics: sign-ins, reports, changes. Each row has a login and an IP address. That is personal data: repeat only what was asked for. One call covers 3 months at most. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `users.list` | `adobeanalytics.api.users.list` | `read` | List the users of the company with name, email address, phone number and last access. This is personal data: repeat only what was asked for. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `users.me` | `adobeanalytics.api.users.me` | `read` | Read the user this sign-in belongs to. |
| `virtualReportSuites.create` | `adobeanalytics.api.virtualReportSuites.create` | `write` | Create a virtual report suite: a view on a report suite with segments of its own. |
| `virtualReportSuites.delete` | `adobeanalytics.api.virtualReportSuites.delete` | `destructive` | Delete a virtual report suite. Adobe marks it as deleted. It does not say what happens to projects that use it, so look for them first. The data of its parent stays. |
| `virtualReportSuites.get` | `adobeanalytics.api.virtualReportSuites.get` | `read` | Read one virtual report suite. |
| `virtualReportSuites.list` | `adobeanalytics.api.virtualReportSuites.list` | `read` | List virtual report suites, the limited views on a report suite. It returns 10 results unless you set limit. Ask for the next page until one is empty or lastPage is true. |
| `virtualReportSuites.update` | `adobeanalytics.api.virtualReportSuites.update` | `destructive` | Change a virtual report suite. Everyone who reports on it sees other data when its segments, parent or time zone change. |
| `virtualReportSuites.validate` | `adobeanalytics.api.virtualReportSuites.validate` | `read` | Check the settings of a virtual report suite without saving it. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adobeanalytics

## License

Apache-2.0
