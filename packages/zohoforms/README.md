# @corsair-dev/zohoforms

Zoho Forms v1 forms, submissions, reports, and file attachments.

## Install

```bash
pnpm add @corsair-dev/zohoforms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.download` | `zohoforms.api.files.download` | `read` | Downloads a file attached to a form record. The response is the file content. This API uses the download server of your data center, not the API domain. To get a file's path, use the value of the record's File Upload, Image Upload or Media Upload field in Get a record or List records . |
| `files.upload` | `zohoforms.api.files.upload` | `write` | Uploads a file attachment to a specific form field. The uploaded file path returned in the response can be referenced when creating a record through the Create Record API. |
| `forms.get` | `zohoforms.api.forms.get` | `read` | Retrieves the metadata and field details of a specific form using its form ID. |
| `forms.list` | `zohoforms.api.forms.list` | `read` | Retrieves the list of forms you own. |
| `records.create` | `zohoforms.api.records.create` | `destructive` | Adds a new record (entry) to a form. Note: Send the field values in data , keyed by the field API names from Get form details . Include every mandatory field. The following fields are not supported: Geo Complete, Zoho Sign, Payment, Zoho CRM and Zoho Vertical Solutions. For Upload fields, upload the file using the Upload a file API, then use the returned file path in the Add a Record request. Values by field type Field type Value Example Single Line, Multi Line, Email, Website Text "Email": "jane@example.com" Number, Rating, Slider Whole number "Number": 25 Decimal, Currency Text with "." as decimal point "Currency": "1250.75" Date yyyy-MM-dd "Date": "2026-11-02" Time HH:mm (24-hour) "Time": "14:30" Date-Time UTC, ending with Z "DateTime": "2026-10-15T19:20:46Z" Dropdown, Radio One choice "Dropdown": "Second Choice" Checkbox, Multiple Choice List of choices "Checkbox": ["Email", "SMS"] Decision Box, Yes or No true or false "DecisionBox": true Name, Address Object, one key per part "Name": {"Name_First": "Jane", "Name_Last": "Doe"} Subform List of rows "SubForm": [{"SingleLine1": "Row 1"}] File Upload, Image Upload List of uploaded file paths "FileUpload": [{"path": "..."}] A phone number with a country code, or a choice from a grouped dropdown, also needs the key {api_name}_det . See the examples. |
| `records.get` | `zohoforms.api.records.get` | `read` | Returns a specific record of a form by its record ID. |
| `records.list` | `zohoforms.api.records.list` | `read` | Retrieves the records available in a specific form Note: You can retrieve up to 100,000 records in total across paginated requests. For File Upload and Image Upload fields, the response has the path of the uploaded file. To download the file, use the path in Download a file . |
| `records.search` | `zohoforms.api.records.search` | `read` | Retrieves the records that match your conditions. Operators by field type Field type Operators Value Single Line, Multi Line, Email, Website, Regular Expression, Terms and Conditions, Dropdown, Radio, Unique ID (text) equals, not_equals, contains, not_contains, starts_with, ends_with, is_empty, is_not_empty Text Number, Decimal, Currency, Rating, Formula, Unique ID (numeric), Date, Month-Year, Date-Time, ADDED_TIME, MODIFIED_TIME equals, not_equals, less_than, greater_than, less_equal, greater_equal, is_empty, is_not_empty Number: 10.5 Date: yyyy-MM-dd Month-Year: yyyy-MM Date-Time: yyyy-MM-ddTHH:mm:ssZ Slider equals, not_equals, less_than, greater_than, less_equal, greater_equal Number Time, Phone, Name, Address equals, not_equals, is_empty, is_not_empty Text Time: HH:mm , 24-hour Name, Address: also send input_api_name Checkbox, Multiple Choice, Image Choice, File Upload, Image Upload, Media Upload contains, not_contains, is_empty, is_not_empty Text Random ID equals, is_empty, is_not_empty Text Yes or No is_empty, is_not_empty None Signature is_empty, is_not_empty None |
| `reports.list` | `zohoforms.api.reports.list` | `read` | Returns the reports created for a form, newest first. |
| `reports.listRecords` | `zohoforms.api.reports.listRecords` | `read` | Returns the records in a report. The report's filter is applied and only its columns are returned. |
| `reports.searchRecords` | `zohoforms.api.reports.searchRecords` | `read` | Searches the records from a report and returns the ones that match your conditions. You can combine up to 5 conditions in a single search. The report’s filter is always applied, in addition to your conditions. This API uses POST, but it doesn’t change any data. If you send an empty body, it returns the first 50 records of the report. Operators by field type Field type Operators Value Single Line, Multi Line, Email, Website, Regular Expression, Terms and Conditions, Dropdown, Radio, Unique ID (text) equals, not_equals, contains, not_contains, starts_with, ends_with, is_empty, is_not_empty Text Number, Decimal, Currency, Rating, Formula, Unique ID (numeric), Date, Month-Year, Date-Time, ADDED_TIME, MODIFIED_TIME equals, not_equals, less_than, greater_than, less_equal, greater_equal, is_empty, is_not_empty Number: 10.5 Date: yyyy-MM-dd Month-Year: yyyy-MM Date-Time: yyyy-MM-ddTHH:mm:ssZ Slider equals, not_equals, less_than, greater_than, less_equal, greater_equal Number Time, Phone, Name, Address equals, not_equals, is_empty, is_not_empty Text Time: HH:mm , 24-hour Name, Address: also send input_api_name Checkbox, Multiple Choice, Image Choice, File Upload, Image Upload, Media Upload contains, not_contains, is_empty, is_not_empty Text Random ID equals, is_empty, is_not_empty Text Yes or No is_empty, is_not_empty None Signature is_empty, is_not_empty None |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohoforms

## License

Apache-2.0
