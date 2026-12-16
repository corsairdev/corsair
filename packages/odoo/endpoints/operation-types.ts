// Generated from Odoo's API documentation (https://www.odoo.com/documentation/19.0/developer/reference/external_api.html,
// fetched 2026-12-08); odoo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type OdooJsonValue =
	| null
	| boolean
	| number
	| string
	| OdooJsonValue[]
	| { [key: string]: OdooJsonValue | undefined };

export const ODOO_OPERATION_IDS = [
	'activities.count',
	'activities.createMany',
	'activities.deleteMany',
	'activities.getMany',
	'activities.list',
	'activities.updateMany',
	'calendarEvents.count',
	'calendarEvents.createMany',
	'calendarEvents.deleteMany',
	'calendarEvents.getMany',
	'calendarEvents.list',
	'calendarEvents.updateMany',
	'contacts.count',
	'contacts.createMany',
	'contacts.deleteMany',
	'contacts.getMany',
	'contacts.list',
	'contacts.updateMany',
	'employees.count',
	'employees.createMany',
	'employees.deleteMany',
	'employees.getMany',
	'employees.list',
	'employees.updateMany',
	'invoices.count',
	'invoices.createMany',
	'invoices.deleteMany',
	'invoices.getMany',
	'invoices.list',
	'invoices.updateMany',
	'leads.count',
	'leads.createMany',
	'leads.deleteMany',
	'leads.getMany',
	'leads.list',
	'leads.updateMany',
	'models.getFields',
	'models.list',
	'products.count',
	'products.createMany',
	'products.deleteMany',
	'products.getMany',
	'products.list',
	'products.updateMany',
	'projects.count',
	'projects.createMany',
	'projects.deleteMany',
	'projects.getMany',
	'projects.list',
	'projects.updateMany',
	'purchaseOrders.cancelMany',
	'purchaseOrders.count',
	'purchaseOrders.createMany',
	'purchaseOrders.deleteMany',
	'purchaseOrders.getMany',
	'purchaseOrders.list',
	'purchaseOrders.updateMany',
	'records.count',
	'records.createMany',
	'records.deleteMany',
	'records.getMany',
	'records.list',
	'records.search',
	'records.updateMany',
	'saleOrders.count',
	'saleOrders.createMany',
	'saleOrders.deleteMany',
	'saleOrders.getMany',
	'saleOrders.list',
	'saleOrders.updateMany',
	'tasks.count',
	'tasks.createMany',
	'tasks.deleteMany',
	'tasks.getMany',
	'tasks.list',
	'tasks.updateMany',
	'users.count',
	'users.getMany',
	'users.list',
] as const;

export type OdooOperationId = (typeof ODOO_OPERATION_IDS)[number];

/** Values for the call's context, such as `{"lang": "fr_FR"}`, `{"tz": "Europe/Brussels"}` or `{"active_test": false}` to include archived records. */
export type OdooContextInput = Record<string, OdooJsonValue>;

/** A search domain (Odoo ORM docs, "Search domains"): a list of conditions `[field, operator, value]`, joined by "and" unless a prefix operator `&` (and), `|` (or) or `!` (not) comes first. Operators: `=`, `!=`, `>`, `>=`, `<`, `<=`, `=?`, `=like`, `like`, `not like`, `ilike`, `not ilike`,… */
export type OdooDomainInput = Array<'&' | '|' | '!' | Array<OdooJsonValue>>;

export type OdooValuesInput = Record<string, OdooJsonValue>;

/** One record: its `id` and the fields read. Empty values come back as `false`; a many2one as `[id, "display name"]`. */
export type OdooRecord = {
	id?: number | null;
	/** Any other field the call returned. */
	[field: string]: OdooJsonValue | undefined;
};

export type OdooOperationInputs = {
	'activities.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'activities.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'activities.deleteMany': {
		/** The ids of the scheduled activities (to-dos, calls, meetings) on any record. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'activities.getMany': {
		/** The ids of the scheduled activities (to-dos, calls, meetings) on any record. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'activities.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'activities.updateMany': {
		/** The ids of the scheduled activities (to-dos, calls, meetings) on any record. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'calendarEvents.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'calendarEvents.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'calendarEvents.deleteMany': {
		/** The ids of the calendar events. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'calendarEvents.getMany': {
		/** The ids of the calendar events. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'calendarEvents.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'calendarEvents.updateMany': {
		/** The ids of the calendar events. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'contacts.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'contacts.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'contacts.deleteMany': {
		/** The ids of the contacts (companies and individuals). */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'contacts.getMany': {
		/** The ids of the contacts (companies and individuals). */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`ocn_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'contacts.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`ocn_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'contacts.updateMany': {
		/** The ids of the contacts (companies and individuals). */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'employees.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'employees.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'employees.deleteMany': {
		/** The ids of the employees. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'employees.getMany': {
		/** The ids of the employees. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`pin`, `barcode`, `employee_token`, `hash_token`, `ocn_token`,… */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'employees.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`pin`, `barcode`, `employee_token`, `hash_token`, `ocn_token`,… */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'employees.updateMany': {
		/** The ids of the employees. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'invoices.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'invoices.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'invoices.deleteMany': {
		/** The ids of the journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'invoices.getMany': {
		/** The ids of the journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'invoices.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'invoices.updateMany': {
		/** The ids of the journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'leads.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'leads.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'leads.deleteMany': {
		/** The ids of the CRM leads and opportunities. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'leads.getMany': {
		/** The ids of the CRM leads and opportunities. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'leads.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'leads.updateMany': {
		/** The ids of the CRM leads and opportunities. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'models.getFields': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		/** Only these fields (default: all). */
		allfields?: Array<string>;
		/** Only these attributes of each field, such as `string`, `type`, `required`, `relation`, `selection`. */
		attributes?: Array<string>;
		context?: OdooContextInput;
	};
	'models.list': {
		domain?: OdooDomainInput;
		/** The field names to return, such as `model`, `name`, `modules`, `transient`. */
		fields?: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'products.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'products.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'products.deleteMany': {
		/** The ids of the products. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'products.getMany': {
		/** The ids of the products. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'products.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'products.updateMany': {
		/** The ids of the products. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'projects.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'projects.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'projects.deleteMany': {
		/** The ids of the projects. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'projects.getMany': {
		/** The ids of the projects. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'projects.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'projects.updateMany': {
		/** The ids of the projects. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'purchaseOrders.cancelMany': {
		/** The ids of the purchase orders. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'purchaseOrders.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'purchaseOrders.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'purchaseOrders.deleteMany': {
		/** The ids of the requests for quotation and purchase orders. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'purchaseOrders.getMany': {
		/** The ids of the requests for quotation and purchase orders. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'purchaseOrders.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'purchaseOrders.updateMany': {
		/** The ids of the requests for quotation and purchase orders. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'records.count': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'records.createMany': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'records.deleteMany': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		/** The ids of the records. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'records.getMany': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		/** The ids of the records. */
		ids: Array<number>;
		/** The field names to return; without them Odoo returns every field the user can read. */
		fields?: Array<string>;
		context?: OdooContextInput;
	};
	'records.list': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		domain?: OdooDomainInput;
		/** The field names to return; without them Odoo returns every field the user can read. */
		fields?: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'records.search': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		domain: OdooDomainInput;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'records.updateMany': {
		/** The technical model name, such as `res.partner`, `sale.order` or a custom `x_vendor_ledger` (models.list lists them). */
		model: string;
		/** The ids of the records. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'saleOrders.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'saleOrders.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'saleOrders.deleteMany': {
		/** The ids of the quotations and sales orders. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'saleOrders.getMany': {
		/** The ids of the quotations and sales orders. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'saleOrders.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'saleOrders.updateMany': {
		/** The ids of the quotations and sales orders. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'tasks.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'tasks.createMany': {
		/** One object per record to create, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and… */
		vals_list: Array<OdooValuesInput>;
		context?: OdooContextInput;
	};
	'tasks.deleteMany': {
		/** The ids of the project tasks. */
		ids: Array<number>;
		context?: OdooContextInput;
	};
	'tasks.getMany': {
		/** The ids of the project tasks. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'tasks.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`access_token`) are refused here; records.getMany reads them with approval. */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
	'tasks.updateMany': {
		/** The ids of the project tasks. */
		ids: Array<number>;
		/** The fields to change, mapping field names to values (Odoo ORM docs, `write()`): a many2one takes the linked record's id, a one2many or many2many takes a list of commands (such as `[[6, 0, [7, 9]]]` to set the linked ids, `[[4, 7]]` to add one), a selection takes one of its keys, and dates and… */
		vals: OdooValuesInput;
		context?: OdooContextInput;
	};
	'users.count': {
		domain: OdooDomainInput;
		/** Stop counting at this many records. */
		limit?: number;
		context?: OdooContextInput;
	};
	'users.getMany': {
		/** The ids of the users. */
		ids: Array<number>;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`pin`, `barcode`, `employee_token`, `hash_token`, `ocn_token`,… */
		fields: Array<string>;
		context?: OdooContextInput;
	};
	'users.list': {
		domain?: OdooDomainInput;
		/** The field names to return. Without them Odoo returns every field the user can read (over 300 per record on employees and users, images included), so this plugin asks for them. Credential, government-id and share-link fields (`pin`, `barcode`, `employee_token`, `hash_token`, `ocn_token`,… */
		fields: Array<string>;
		/** Maximum number of records to return (Odoo's default: all). */
		limit?: number;
		/** Number of records to skip. */
		offset?: number;
		/** Sort string, such as `name asc, id desc`. */
		order?: string;
		context?: OdooContextInput;
	};
};

export type OdooOperationOutputs = {
	'activities.count': number;
	'activities.createMany': Array<number>;
	'activities.deleteMany': boolean;
	'activities.getMany': Array<OdooRecord>;
	'activities.list': Array<OdooRecord>;
	'activities.updateMany': boolean;
	'calendarEvents.count': number;
	'calendarEvents.createMany': Array<number>;
	'calendarEvents.deleteMany': boolean;
	'calendarEvents.getMany': Array<OdooRecord>;
	'calendarEvents.list': Array<OdooRecord>;
	'calendarEvents.updateMany': boolean;
	'contacts.count': number;
	'contacts.createMany': Array<number>;
	'contacts.deleteMany': boolean;
	'contacts.getMany': Array<OdooRecord>;
	'contacts.list': Array<OdooRecord>;
	'contacts.updateMany': boolean;
	'employees.count': number;
	'employees.createMany': Array<number>;
	'employees.deleteMany': boolean;
	'employees.getMany': Array<OdooRecord>;
	'employees.list': Array<OdooRecord>;
	'employees.updateMany': boolean;
	'invoices.count': number;
	'invoices.createMany': Array<number>;
	'invoices.deleteMany': boolean;
	'invoices.getMany': Array<OdooRecord>;
	'invoices.list': Array<OdooRecord>;
	'invoices.updateMany': boolean;
	'leads.count': number;
	'leads.createMany': Array<number>;
	'leads.deleteMany': boolean;
	'leads.getMany': Array<OdooRecord>;
	'leads.list': Array<OdooRecord>;
	'leads.updateMany': boolean;
	'models.getFields': Record<string, Record<string, OdooJsonValue>>;
	'models.list': Array<OdooRecord>;
	'products.count': number;
	'products.createMany': Array<number>;
	'products.deleteMany': boolean;
	'products.getMany': Array<OdooRecord>;
	'products.list': Array<OdooRecord>;
	'products.updateMany': boolean;
	'projects.count': number;
	'projects.createMany': Array<number>;
	'projects.deleteMany': boolean;
	'projects.getMany': Array<OdooRecord>;
	'projects.list': Array<OdooRecord>;
	'projects.updateMany': boolean;
	'purchaseOrders.cancelMany': null;
	'purchaseOrders.count': number;
	'purchaseOrders.createMany': Array<number>;
	'purchaseOrders.deleteMany': boolean;
	'purchaseOrders.getMany': Array<OdooRecord>;
	'purchaseOrders.list': Array<OdooRecord>;
	'purchaseOrders.updateMany': boolean;
	'records.count': number;
	'records.createMany': Array<number>;
	'records.deleteMany': boolean;
	'records.getMany': Array<OdooRecord>;
	'records.list': Array<OdooRecord>;
	'records.search': Array<number>;
	'records.updateMany': boolean;
	'saleOrders.count': number;
	'saleOrders.createMany': Array<number>;
	'saleOrders.deleteMany': boolean;
	'saleOrders.getMany': Array<OdooRecord>;
	'saleOrders.list': Array<OdooRecord>;
	'saleOrders.updateMany': boolean;
	'tasks.count': number;
	'tasks.createMany': Array<number>;
	'tasks.deleteMany': boolean;
	'tasks.getMany': Array<OdooRecord>;
	'tasks.list': Array<OdooRecord>;
	'tasks.updateMany': boolean;
	'users.count': number;
	'users.getMany': Array<OdooRecord>;
	'users.list': Array<OdooRecord>;
};
