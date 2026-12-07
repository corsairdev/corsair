# @corsair-dev/zohosheet

Zoho Sheet v2 workbook, worksheet, tabular and range operations.

## Install

```bash
pnpm add @corsair-dev/zohosheet
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cells.content.get` | `zohosheet.api.cells.content.get` | `read` | Get content of a cell. |
| `cells.content.set` | `zohosheet.api.cells.content.set` | `write` | Set content to a cell. |
| `cells.note.set` | `zohosheet.api.cells.note.set` | `write` | API to create a note to a cell in a specified worksheet. |
| `cells.search` | `zohosheet.api.cells.search` | `read` | Search for a string in a workbook, worksheet, row, or column. |
| `cells.setContentToMultipleCells` | `zohosheet.api.cells.setContentToMultipleCells` | `write` | Set content to multiple cells. |
| `charts.clone` | `zohosheet.api.charts.clone` | `write` | Clone Chart. |
| `charts.delete` | `zohosheet.api.charts.delete` | `destructive` | Delete Chart. |
| `charts.export` | `zohosheet.api.charts.export` | `read` | Export Chart. |
| `charts.insert` | `zohosheet.api.charts.insert` | `write` | Insert Chart. |
| `charts.list` | `zohosheet.api.charts.list` | `read` | List Chart. |
| `charts.move` | `zohosheet.api.charts.move` | `destructive` | Move Chart. |
| `charts.publish` | `zohosheet.api.charts.publish` | `destructive` | Publish Chart. |
| `charts.unpublish` | `zohosheet.api.charts.unpublish` | `destructive` | Unpublish Chart. |
| `charts.update` | `zohosheet.api.charts.update` | `write` | Update Chart. |
| `columns.delete` | `zohosheet.api.columns.delete` | `destructive` | API to delete a single column of a worksheet. |
| `columns.insert` | `zohosheet.api.columns.insert` | `write` | API to insert a new column into a specified worksheet. |
| `lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks` | `zohosheet.api.lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks` | `destructive` | Lock a worksheet or a selected range for shared users and external share links. |
| `merge.andEmailAsAttachment` | `zohosheet.api.merge.andEmailAsAttachment` | `destructive` | Merge and email as attachment. |
| `merge.andSave` | `zohosheet.api.merge.andSave` | `write` | Merge and save. |
| `mergeTemplates.list` | `zohosheet.api.mergeTemplates.list` | `read` | List merge templates. |
| `namedRanges.content.get` | `zohosheet.api.namedRanges.content.get` | `read` | Get content of a named range. |
| `namedRanges.create` | `zohosheet.api.namedRanges.create` | `write` | API to create an absolute named range. |
| `namedRanges.delete` | `zohosheet.api.namedRanges.delete` | `destructive` | API to delete an existing named range. |
| `namedRanges.list` | `zohosheet.api.namedRanges.list` | `read` | List of all the named ranges in a specified spreadsheet. |
| `namedRanges.update` | `zohosheet.api.namedRanges.update` | `write` | API to update the source range of an existing named range. |
| `pivotCharts.create` | `zohosheet.api.pivotCharts.create` | `write` | Create pivot chart. |
| `pivotCharts.delete` | `zohosheet.api.pivotCharts.delete` | `destructive` | Delete pivot chart. |
| `pivotCharts.list` | `zohosheet.api.pivotCharts.list` | `read` | List all pivot charts. |
| `pivotCharts.update` | `zohosheet.api.pivotCharts.update` | `write` | Update pivot chart. |
| `pivotTables.copy` | `zohosheet.api.pivotTables.copy` | `write` | Copy pivot table. |
| `pivotTables.create` | `zohosheet.api.pivotTables.create` | `write` | Create pivot table. |
| `pivotTables.delete` | `zohosheet.api.pivotTables.delete` | `destructive` | Delete pivot table. |
| `pivotTables.editPivotTable` | `zohosheet.api.pivotTables.editPivotTable` | `write` | Edit pivot table. |
| `pivotTables.filterPivotTable` | `zohosheet.api.pivotTables.filterPivotTable` | `write` | Filter pivot table. |
| `pivotTables.getPivotData` | `zohosheet.api.pivotTables.getPivotData` | `read` | Get pivot data. |
| `pivotTables.list` | `zohosheet.api.pivotTables.list` | `read` | List all pivot tables. |
| `pivotTables.movePivotTable` | `zohosheet.api.pivotTables.movePivotTable` | `destructive` | Move pivot table. |
| `pivotTables.refreshPivotTable` | `zohosheet.api.pivotTables.refreshPivotTable` | `write` | Refresh pivot table. |
| `pivotTables.sortPivotTable` | `zohosheet.api.pivotTables.sortPivotTable` | `write` | Sort pivot table. |
| `ranges.address.get` | `zohosheet.api.ranges.address.get` | `read` | Index to range conversion. |
| `ranges.apiChangeImageFitOptionsCellImages` | `zohosheet.api.ranges.apiChangeImageFitOptionsCellImages` | `write` | API to change the image fit options of cell images. |
| `ranges.cells.deleteMany` | `zohosheet.api.ranges.cells.deleteMany` | `destructive` | Delete cells. |
| `ranges.clear` | `zohosheet.api.ranges.clear` | `write` | Clears everything including style, format, and content of a specified cell range. |
| `ranges.content.clear` | `zohosheet.api.ranges.content.clear` | `write` | Clears only the contents (not formatting) of a specified cell range. |
| `ranges.content.get` | `zohosheet.api.ranges.content.get` | `read` | Get content of a range. |
| `ranges.fillCellsBasedOnSource` | `zohosheet.api.ranges.fillCellsBasedOnSource` | `write` | Fill a range of cells based on a source range. |
| `ranges.format.set` | `zohosheet.api.ranges.format.set` | `write` | Format ranges. |
| `ranges.index.get` | `zohosheet.api.ranges.index.get` | `read` | Range to index conversion. |
| `ranges.insertCells` | `zohosheet.api.ranges.insertCells` | `write` | Insert cells. |
| `ranges.note.clear` | `zohosheet.api.ranges.note.clear` | `write` | Clear notes from range. |
| `recalculate.formulaCellsWorkbook` | `zohosheet.api.recalculate.formulaCellsWorkbook` | `write` | Recalculate formula cells in a workbook. |
| `records.createMany` | `zohosheet.api.records.createMany` | `write` | Add records to a worksheet. |
| `records.insertOneOrMoreColumnHeadersWorksheet` | `zohosheet.api.records.insertOneOrMoreColumnHeadersWorksheet` | `write` | Insert one or more column with headers to a worksheet. |
| `records.list` | `zohosheet.api.records.list` | `read` | Fetch records of a worksheet based on some criteria. |
| `records.updateMany` | `zohosheet.api.records.updateMany` | `write` | Update records in a worksheet based on some criteria or based on row index. |
| `replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn` | `zohosheet.api.replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn` | `destructive` | Search for a string and replace it with another string in a workbook, worksheet, row, or column. |
| `rows.content.set` | `zohosheet.api.rows.content.set` | `write` | Set content to a row. |
| `rows.delete` | `zohosheet.api.rows.delete` | `destructive` | API to delete a single row of a worksheet. |
| `rows.insert` | `zohosheet.api.rows.insert` | `write` | API to insert a new row into a specified worksheet. |
| `tables.columns.deleteMany` | `zohosheet.api.tables.columns.deleteMany` | `destructive` | Delete columns from a table. |
| `tables.create` | `zohosheet.api.tables.create` | `write` | Create a new table in the workbook. |
| `tables.insertNewColumns` | `zohosheet.api.tables.insertNewColumns` | `write` | Insert new columns to a table. |
| `tables.list` | `zohosheet.api.tables.list` | `read` | List all tables in the workbook. |
| `tables.records.add` | `zohosheet.api.tables.records.add` | `write` | Add new records to a table. |
| `tables.records.deleteMany` | `zohosheet.api.tables.records.deleteMany` | `destructive` | Delete records from a table based on some criteria. |
| `tables.records.fetch` | `zohosheet.api.tables.records.fetch` | `read` | Fetch records of a table after filtering the records based on some criteria. |
| `tables.records.update` | `zohosheet.api.tables.records.update` | `write` | Update records in a table based on some criteria. |
| `tables.removeFromWorkbook` | `zohosheet.api.tables.removeFromWorkbook` | `destructive` | Remove a table from the workbook. |
| `tables.renameHeaders` | `zohosheet.api.tables.renameHeaders` | `write` | Rename the headers of a table. |
| `templates.list` | `zohosheet.api.templates.list` | `read` | List templates. |
| `unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks` | `zohosheet.api.unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks` | `destructive` | Unlock a worksheet or a selected range for shared users and external share links. |
| `workbooks.copy` | `zohosheet.api.workbooks.copy` | `write` | Make a copy of a workbook. |
| `workbooks.create` | `zohosheet.api.workbooks.create` | `write` | Create a new workbook. |
| `workbooks.createFromTemplate` | `zohosheet.api.workbooks.createFromTemplate` | `write` | Create a new workbook from a template. |
| `workbooks.deleteMany` | `zohosheet.api.workbooks.deleteMany` | `destructive` | Permanently delete workbooks from trash. |
| `workbooks.download` | `zohosheet.api.workbooks.download` | `read` | Download a workbook. |
| `workbooks.getDetailsMergeJob` | `zohosheet.api.workbooks.getDetailsMergeJob` | `read` | Get details of a merge job. |
| `workbooks.images.insert` | `zohosheet.api.workbooks.images.insert` | `write` | Insert images into a workbook. |
| `workbooks.list` | `zohosheet.api.workbooks.list` | `read` | List workbooks. |
| `workbooks.mergeFields.list` | `zohosheet.api.workbooks.mergeFields.list` | `read` | List merge fields of a merge template. |
| `workbooks.mergeJobs.list` | `zohosheet.api.workbooks.mergeJobs.list` | `read` | List merge jobs of a merge template. |
| `workbooks.publish` | `zohosheet.api.workbooks.publish` | `destructive` | Publish a workbook, worksheet, or a range of a worksheet. |
| `workbooks.removePublishFromWorksheetOrRangeWorksheet` | `zohosheet.api.workbooks.removePublishFromWorksheetOrRangeWorksheet` | `destructive` | Remove publish from a workbook, worksheet, or a range of a worksheet. |
| `workbooks.restore` | `zohosheet.api.workbooks.restore` | `write` | Restore workbooks from trash. |
| `workbooks.share` | `zohosheet.api.workbooks.share` | `destructive` | Share a workbook with a user. |
| `workbooks.trash` | `zohosheet.api.workbooks.trash` | `write` | Trash workbooks. |
| `workbooks.upload` | `zohosheet.api.workbooks.upload` | `write` | Upload a workbook. |
| `workbooks.versions.create` | `zohosheet.api.workbooks.versions.create` | `write` | Create a new version of the workbook. |
| `workbooks.versions.list` | `zohosheet.api.workbooks.versions.list` | `read` | List all versions of a workbook. |
| `workbooks.versions.revert` | `zohosheet.api.workbooks.versions.revert` | `write` | Revert to an older version of the workbook. |
| `worksheets.apiSetHeightMultipleDiscontinuousRows` | `zohosheet.api.worksheets.apiSetHeightMultipleDiscontinuousRows` | `write` | API to set the height of multiple discontinuous rows. |
| `worksheets.apiSetWidthMultipleDiscontinuousColumns` | `zohosheet.api.worksheets.apiSetWidthMultipleDiscontinuousColumns` | `write` | API to set the width of multiple discontinuous columns. |
| `worksheets.appendsCsvDataAsNewRows` | `zohosheet.api.worksheets.appendsCsvDataAsNewRows` | `write` | Appends CSV data as new rows to a worksheet. |
| `worksheets.appendsJsonDataAsNewRows` | `zohosheet.api.worksheets.appendsJsonDataAsNewRows` | `write` | Appends JSON data as new rows to a worksheet. |
| `worksheets.conditionalFormats.clear` | `zohosheet.api.worksheets.conditionalFormats.clear` | `write` | Clear Conditional Format from range. |
| `worksheets.conditionalFormats.get` | `zohosheet.api.worksheets.conditionalFormats.get` | `read` | List Conditional Formats. |
| `worksheets.conditionalFormats.set` | `zohosheet.api.worksheets.conditionalFormats.set` | `write` | Set Conditional Format to range. |
| `worksheets.content.get` | `zohosheet.api.worksheets.content.get` | `read` | Get content of a worksheet. |
| `worksheets.copy` | `zohosheet.api.worksheets.copy` | `write` | Copy a worksheet within same workbook. |
| `worksheets.copyAndCreateNewWorkbook` | `zohosheet.api.worksheets.copyAndCreateNewWorkbook` | `write` | Copy a worksheet and create a new workbook. |
| `worksheets.copyFromAnotherWorkbook` | `zohosheet.api.worksheets.copyFromAnotherWorkbook` | `write` | Copy a worksheet from another workbook. |
| `worksheets.create` | `zohosheet.api.worksheets.create` | `write` | Create a new worksheet. |
| `worksheets.csvdata.set` | `zohosheet.api.worksheets.csvdata.set` | `write` | Set content to a range. |
| `worksheets.dataValidation.clear` | `zohosheet.api.worksheets.dataValidation.clear` | `write` | Clear Data Validation from range. |
| `worksheets.dataValidation.get` | `zohosheet.api.worksheets.dataValidation.get` | `read` | Read Data Validation in Cell. |
| `worksheets.dataValidation.set` | `zohosheet.api.worksheets.dataValidation.set` | `write` | Set Data Validation to range. |
| `worksheets.delete` | `zohosheet.api.worksheets.delete` | `destructive` | Delete a worksheet. |
| `worksheets.deleteMany` | `zohosheet.api.worksheets.deleteMany` | `destructive` | Delete multiple worksheets. |
| `worksheets.filter.clear` | `zohosheet.api.worksheets.filter.clear` | `write` | Clears all applied filters in a worksheet. |
| `worksheets.freezePanes` | `zohosheet.api.worksheets.freezePanes` | `write` | Freeze panes. |
| `worksheets.getUsedArea` | `zohosheet.api.worksheets.getUsedArea` | `read` | Get used area of a worksheet. |
| `worksheets.insertCheckboxInto` | `zohosheet.api.worksheets.insertCheckboxInto` | `write` | Insert checkbox into a worksheet. |
| `worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData` | `zohosheet.api.worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData` | `write` | Inserts a new row at a specified index with provided JSON data. |
| `worksheets.jsondata.set` | `zohosheet.api.worksheets.jsondata.set` | `write` | Updates multiple rows in a worksheet using an array of JSON objects. |
| `worksheets.list` | `zohosheet.api.worksheets.list` | `read` | List all worksheets of a workbook. |
| `worksheets.picklists.list` | `zohosheet.api.worksheets.picklists.list` | `read` | List all picklists. |
| `worksheets.picklists.set` | `zohosheet.api.worksheets.picklists.set` | `write` | Apply picklist to range. |
| `worksheets.records.add` | `zohosheet.api.worksheets.records.add` | `write` | Add new records to a worksheet. |
| `worksheets.records.deleteMany` | `zohosheet.api.worksheets.records.deleteMany` | `destructive` | Delete records from a worksheet based on some criteria. |
| `worksheets.records.fetch` | `zohosheet.api.worksheets.records.fetch` | `read` | Fetch records from a worksheet based on criteria. |
| `worksheets.records.update` | `zohosheet.api.worksheets.records.update` | `write` | Update records in a worksheet based on some criteria. |
| `worksheets.removePicklistFromRange` | `zohosheet.api.worksheets.removePicklistFromRange` | `destructive` | Remove picklist from range. |
| `worksheets.rename` | `zohosheet.api.worksheets.rename` | `write` | Rename a worksheet. |
| `worksheets.rows.deleteMany` | `zohosheet.api.worksheets.rows.deleteMany` | `destructive` | API to delete multiple discontinuous rows of a worksheet. |
| `worksheets.sparkline.create` | `zohosheet.api.worksheets.sparkline.create` | `write` | Apply Sparkline to a Range. |
| `worksheets.sparklineFromRange.delete` | `zohosheet.api.worksheets.sparklineFromRange.delete` | `destructive` | Delete Sparkline from a Range. |
| `worksheets.zoom.set` | `zohosheet.api.worksheets.zoom.set` | `write` | Set zoom level. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohosheet

## License

Apache-2.0
