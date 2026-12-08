// Generated with endpoints/operation-types.ts from Odoo's API documentation:
// one entry per operation in odoo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { odooSchemaEntry } from './openapi-schema';
import { createOdooOperation as op } from './operations';

export const odooEndpointsNested = {
	activities: {
		count: op('activities.count'),
		createMany: op('activities.createMany'),
		deleteMany: op('activities.deleteMany'),
		getMany: op('activities.getMany'),
		list: op('activities.list'),
		updateMany: op('activities.updateMany'),
	},
	calendarEvents: {
		count: op('calendarEvents.count'),
		createMany: op('calendarEvents.createMany'),
		deleteMany: op('calendarEvents.deleteMany'),
		getMany: op('calendarEvents.getMany'),
		list: op('calendarEvents.list'),
		updateMany: op('calendarEvents.updateMany'),
	},
	contacts: {
		count: op('contacts.count'),
		createMany: op('contacts.createMany'),
		deleteMany: op('contacts.deleteMany'),
		getMany: op('contacts.getMany'),
		list: op('contacts.list'),
		updateMany: op('contacts.updateMany'),
	},
	employees: {
		count: op('employees.count'),
		createMany: op('employees.createMany'),
		deleteMany: op('employees.deleteMany'),
		getMany: op('employees.getMany'),
		list: op('employees.list'),
		updateMany: op('employees.updateMany'),
	},
	invoices: {
		count: op('invoices.count'),
		createMany: op('invoices.createMany'),
		deleteMany: op('invoices.deleteMany'),
		getMany: op('invoices.getMany'),
		list: op('invoices.list'),
		updateMany: op('invoices.updateMany'),
	},
	leads: {
		count: op('leads.count'),
		createMany: op('leads.createMany'),
		deleteMany: op('leads.deleteMany'),
		getMany: op('leads.getMany'),
		list: op('leads.list'),
		updateMany: op('leads.updateMany'),
	},
	models: {
		getFields: op('models.getFields'),
		list: op('models.list'),
	},
	products: {
		count: op('products.count'),
		createMany: op('products.createMany'),
		deleteMany: op('products.deleteMany'),
		getMany: op('products.getMany'),
		list: op('products.list'),
		updateMany: op('products.updateMany'),
	},
	projects: {
		count: op('projects.count'),
		createMany: op('projects.createMany'),
		deleteMany: op('projects.deleteMany'),
		getMany: op('projects.getMany'),
		list: op('projects.list'),
		updateMany: op('projects.updateMany'),
	},
	purchaseOrders: {
		cancelMany: op('purchaseOrders.cancelMany'),
		count: op('purchaseOrders.count'),
		createMany: op('purchaseOrders.createMany'),
		deleteMany: op('purchaseOrders.deleteMany'),
		getMany: op('purchaseOrders.getMany'),
		list: op('purchaseOrders.list'),
		updateMany: op('purchaseOrders.updateMany'),
	},
	records: {
		count: op('records.count'),
		createMany: op('records.createMany'),
		deleteMany: op('records.deleteMany'),
		getMany: op('records.getMany'),
		list: op('records.list'),
		search: op('records.search'),
		updateMany: op('records.updateMany'),
	},
	saleOrders: {
		count: op('saleOrders.count'),
		createMany: op('saleOrders.createMany'),
		deleteMany: op('saleOrders.deleteMany'),
		getMany: op('saleOrders.getMany'),
		list: op('saleOrders.list'),
		updateMany: op('saleOrders.updateMany'),
	},
	tasks: {
		count: op('tasks.count'),
		createMany: op('tasks.createMany'),
		deleteMany: op('tasks.deleteMany'),
		getMany: op('tasks.getMany'),
		list: op('tasks.list'),
		updateMany: op('tasks.updateMany'),
	},
	users: {
		count: op('users.count'),
		getMany: op('users.getMany'),
		list: op('users.list'),
	},
} as const;

export const odooEndpointSchemas = {
	'activities.count': odooSchemaEntry('activities.count'),
	'activities.createMany': odooSchemaEntry('activities.createMany'),
	'activities.deleteMany': odooSchemaEntry('activities.deleteMany'),
	'activities.getMany': odooSchemaEntry('activities.getMany'),
	'activities.list': odooSchemaEntry('activities.list'),
	'activities.updateMany': odooSchemaEntry('activities.updateMany'),
	'calendarEvents.count': odooSchemaEntry('calendarEvents.count'),
	'calendarEvents.createMany': odooSchemaEntry('calendarEvents.createMany'),
	'calendarEvents.deleteMany': odooSchemaEntry('calendarEvents.deleteMany'),
	'calendarEvents.getMany': odooSchemaEntry('calendarEvents.getMany'),
	'calendarEvents.list': odooSchemaEntry('calendarEvents.list'),
	'calendarEvents.updateMany': odooSchemaEntry('calendarEvents.updateMany'),
	'contacts.count': odooSchemaEntry('contacts.count'),
	'contacts.createMany': odooSchemaEntry('contacts.createMany'),
	'contacts.deleteMany': odooSchemaEntry('contacts.deleteMany'),
	'contacts.getMany': odooSchemaEntry('contacts.getMany'),
	'contacts.list': odooSchemaEntry('contacts.list'),
	'contacts.updateMany': odooSchemaEntry('contacts.updateMany'),
	'employees.count': odooSchemaEntry('employees.count'),
	'employees.createMany': odooSchemaEntry('employees.createMany'),
	'employees.deleteMany': odooSchemaEntry('employees.deleteMany'),
	'employees.getMany': odooSchemaEntry('employees.getMany'),
	'employees.list': odooSchemaEntry('employees.list'),
	'employees.updateMany': odooSchemaEntry('employees.updateMany'),
	'invoices.count': odooSchemaEntry('invoices.count'),
	'invoices.createMany': odooSchemaEntry('invoices.createMany'),
	'invoices.deleteMany': odooSchemaEntry('invoices.deleteMany'),
	'invoices.getMany': odooSchemaEntry('invoices.getMany'),
	'invoices.list': odooSchemaEntry('invoices.list'),
	'invoices.updateMany': odooSchemaEntry('invoices.updateMany'),
	'leads.count': odooSchemaEntry('leads.count'),
	'leads.createMany': odooSchemaEntry('leads.createMany'),
	'leads.deleteMany': odooSchemaEntry('leads.deleteMany'),
	'leads.getMany': odooSchemaEntry('leads.getMany'),
	'leads.list': odooSchemaEntry('leads.list'),
	'leads.updateMany': odooSchemaEntry('leads.updateMany'),
	'models.getFields': odooSchemaEntry('models.getFields'),
	'models.list': odooSchemaEntry('models.list'),
	'products.count': odooSchemaEntry('products.count'),
	'products.createMany': odooSchemaEntry('products.createMany'),
	'products.deleteMany': odooSchemaEntry('products.deleteMany'),
	'products.getMany': odooSchemaEntry('products.getMany'),
	'products.list': odooSchemaEntry('products.list'),
	'products.updateMany': odooSchemaEntry('products.updateMany'),
	'projects.count': odooSchemaEntry('projects.count'),
	'projects.createMany': odooSchemaEntry('projects.createMany'),
	'projects.deleteMany': odooSchemaEntry('projects.deleteMany'),
	'projects.getMany': odooSchemaEntry('projects.getMany'),
	'projects.list': odooSchemaEntry('projects.list'),
	'projects.updateMany': odooSchemaEntry('projects.updateMany'),
	'purchaseOrders.cancelMany': odooSchemaEntry('purchaseOrders.cancelMany'),
	'purchaseOrders.count': odooSchemaEntry('purchaseOrders.count'),
	'purchaseOrders.createMany': odooSchemaEntry('purchaseOrders.createMany'),
	'purchaseOrders.deleteMany': odooSchemaEntry('purchaseOrders.deleteMany'),
	'purchaseOrders.getMany': odooSchemaEntry('purchaseOrders.getMany'),
	'purchaseOrders.list': odooSchemaEntry('purchaseOrders.list'),
	'purchaseOrders.updateMany': odooSchemaEntry('purchaseOrders.updateMany'),
	'records.count': odooSchemaEntry('records.count'),
	'records.createMany': odooSchemaEntry('records.createMany'),
	'records.deleteMany': odooSchemaEntry('records.deleteMany'),
	'records.getMany': odooSchemaEntry('records.getMany'),
	'records.list': odooSchemaEntry('records.list'),
	'records.search': odooSchemaEntry('records.search'),
	'records.updateMany': odooSchemaEntry('records.updateMany'),
	'saleOrders.count': odooSchemaEntry('saleOrders.count'),
	'saleOrders.createMany': odooSchemaEntry('saleOrders.createMany'),
	'saleOrders.deleteMany': odooSchemaEntry('saleOrders.deleteMany'),
	'saleOrders.getMany': odooSchemaEntry('saleOrders.getMany'),
	'saleOrders.list': odooSchemaEntry('saleOrders.list'),
	'saleOrders.updateMany': odooSchemaEntry('saleOrders.updateMany'),
	'tasks.count': odooSchemaEntry('tasks.count'),
	'tasks.createMany': odooSchemaEntry('tasks.createMany'),
	'tasks.deleteMany': odooSchemaEntry('tasks.deleteMany'),
	'tasks.getMany': odooSchemaEntry('tasks.getMany'),
	'tasks.list': odooSchemaEntry('tasks.list'),
	'tasks.updateMany': odooSchemaEntry('tasks.updateMany'),
	'users.count': odooSchemaEntry('users.count'),
	'users.getMany': odooSchemaEntry('users.getMany'),
	'users.list': odooSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof odooEndpointsNested>;

export const odooEndpointMeta = {
	'activities.count': {
		riskLevel: 'read',
		description:
			'Returns the number of scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'activities.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Odoo notifies the assigned user (`user_id`) by email or in Odoo (seen live).",
	},
	'activities.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'activities.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'Searches the scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'activities.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given scheduled activities (to-dos, calls, meetings) on any record (`mail.activity`) with the same `vals` (`write`). Returns true. Odoo notifies the assigned user (`user_id`) by email or in Odoo (seen live).',
	},
	'calendarEvents.count': {
		riskLevel: 'read',
		description:
			'Returns the number of calendar events (`calendar.event`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'calendarEvents.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new calendar events (`calendar.event`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Adding attendees (`partner_ids`) makes Odoo send each one an invitation (seen live).",
	},
	'calendarEvents.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given calendar events (`calendar.event`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'calendarEvents.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given calendar events (`calendar.event`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'calendarEvents.list': {
		riskLevel: 'read',
		description:
			'Searches the calendar events (`calendar.event`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'calendarEvents.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given calendar events (`calendar.event`) with the same `vals` (`write`). Returns true. Adding attendees (`partner_ids`) makes Odoo send each one an invitation (seen live).',
	},
	'contacts.count': {
		riskLevel: 'read',
		description:
			'Returns the number of contacts (companies and individuals) (`res.partner`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'contacts.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new contacts (companies and individuals) (`res.partner`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).",
	},
	'contacts.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given contacts (companies and individuals) (`res.partner`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'contacts.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given contacts (companies and individuals) (`res.partner`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Searches the contacts (companies and individuals) (`res.partner`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'contacts.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given contacts (companies and individuals) (`res.partner`) with the same `vals` (`write`). Returns true. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).',
	},
	'employees.count': {
		riskLevel: 'read',
		description:
			'Returns the number of employees (`hr.employee`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'employees.createMany': {
		riskLevel: 'write',
		description:
			"Creates new employees (`hr.employee`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Odoo also creates a work contact (`res.partner`, the employee's `work_contact_id`) for each new employee (seen live).",
	},
	'employees.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given employees (`hr.employee`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`. The work contact Odoo made for each employee (`work_contact_id`, a `res.partner`) stays after the employee is deleted (seen live); delete it with contacts.deleteMany if it is not needed.',
	},
	'employees.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given employees (`hr.employee`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Searches the employees (`hr.employee`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'employees.updateMany': {
		riskLevel: 'write',
		description:
			'Updates all the given employees (`hr.employee`) with the same `vals` (`write`). Returns true.',
	},
	'invoices.count': {
		riskLevel: 'read',
		description:
			'Returns the number of journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'invoices.createMany': {
		riskLevel: 'write',
		description:
			'Creates new journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) from `vals_list`, one object per record; fields left out take Odoo\'s defaults (`create`). Returns the new ids in order. Set `move_type` (`out_invoice`, `in_invoice`, `out_refund`, `in_refund` or `entry`); a new invoice stays a draft. Odoo refuses `state: "posted"` here (seen live: 422 "You cannot create a move already in the posted state. Please create a draft move and post it after."). Setting `invoice_user_id` (the salesperson) logged a tracking note and notified no one (seen live).',
	},
	'invoices.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`. Odoo refuses to delete a posted entry (seen live: 422 "You can\'t delete a posted journal item... reset the journal entry to draft before deleting it.").',
	},
	'invoices.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Searches the journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'invoices.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given journal entries: customer invoices, vendor bills, credit notes and miscellaneous entries (`account.move`) with the same `vals` (`write`). Returns true. Needs approval: writing `state: "posted"` posts a draft entry (seen live: it got its sequence number, as with the Post button), and Odoo refuses to delete a posted entry until it is reset to draft. Setting `invoice_user_id` notified no one (seen live).',
	},
	'leads.count': {
		riskLevel: 'read',
		description:
			'Returns the number of CRM leads and opportunities (`crm.lead`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'leads.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new CRM leads and opportunities (`crm.lead`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).",
	},
	'leads.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given CRM leads and opportunities (`crm.lead`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'leads.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given CRM leads and opportunities (`crm.lead`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'leads.list': {
		riskLevel: 'read',
		description:
			'Searches the CRM leads and opportunities (`crm.lead`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'leads.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given CRM leads and opportunities (`crm.lead`) with the same `vals` (`write`). Returns true. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).',
	},
	'models.getFields': {
		riskLevel: 'read',
		description:
			'Returns the definition of each field of `model`, keyed by field name (`fields_get`): its `type`, label (`string`), `help`, `required`, `readonly`, `selection` keys and the `relation` model of relational fields. Use `attributes` to keep the answer small.',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'Lists the models of this database (`ir.model`, read with `search_read`): technical name (`model`), label (`name`) and the apps that define them (`modules`). The models and fields depend on the apps installed.',
	},
	'products.count': {
		riskLevel: 'read',
		description:
			'Returns the number of products (`product.template`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'products.createMany': {
		riskLevel: 'write',
		description:
			"Creates new products (`product.template`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order.",
	},
	'products.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given products (`product.template`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'products.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given products (`product.template`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Searches the products (`product.template`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'products.updateMany': {
		riskLevel: 'write',
		description:
			'Updates all the given products (`product.template`) with the same `vals` (`write`). Returns true.',
	},
	'projects.count': {
		riskLevel: 'read',
		description:
			'Returns the number of projects (`project.project`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'projects.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new projects (`project.project`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Setting `user_id` (the project manager) to another user makes Odoo notify that user by email or in Odoo (seen live). Odoo keeps the end date (`date`) only with a start date (`date_start`): written alone it stays empty (seen live), so set both.",
	},
	'projects.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given projects (`project.project`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'projects.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given projects (`project.project`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Searches the projects (`project.project`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'projects.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given projects (`project.project`) with the same `vals` (`write`). Returns true. Setting `user_id` (the project manager) to another user makes Odoo notify that user by email or in Odoo (seen live). Odoo keeps the end date (`date`) only with a start date (`date_start`): written alone it stays empty (seen live), so set both.',
	},
	'purchaseOrders.cancelMany': {
		riskLevel: 'destructive',
		description:
			'Cancels the given requests for quotation or purchase orders (`button_cancel`, the Cancel button). Odoo deletes a purchase order only once it is cancelled (seen live: deleting a draft answered 422 "In order to delete a purchase order, you must cancel it first."). Odoo answers null.',
	},
	'purchaseOrders.count': {
		riskLevel: 'read',
		description:
			'Returns the number of requests for quotation and purchase orders (`purchase.order`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'purchaseOrders.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new requests for quotation and purchase orders (`purchase.order`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Setting `user_id` (the buyer) to another user makes Odoo notify that user by email or in Odoo (seen live).",
	},
	'purchaseOrders.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given requests for quotation and purchase orders (`purchase.order`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`. Cancel the order first with purchaseOrders.cancelMany (seen live: 422 "In order to delete a purchase order, you must cancel it first.").',
	},
	'purchaseOrders.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given requests for quotation and purchase orders (`purchase.order`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'purchaseOrders.list': {
		riskLevel: 'read',
		description:
			'Searches the requests for quotation and purchase orders (`purchase.order`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'purchaseOrders.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given requests for quotation and purchase orders (`purchase.order`) with the same `vals` (`write`). Returns true. Setting `user_id` (the buyer) to another user makes Odoo notify that user by email or in Odoo (seen live).',
	},
	'records.count': {
		riskLevel: 'destructive',
		description:
			'Returns the number of records of `model` matching `domain` (`search_count`); an empty list counts every record. Needs approval: the domain can name any field of any model, so repeated counts can read a stored credential one character at a time.',
	},
	'records.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new records of `model` from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids. Needs approval: a create on some models sends email, adds users or changes settings.",
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given records of `model` (`unlink`). Returns true. This cannot be undone.',
	},
	'records.getMany': {
		riskLevel: 'destructive',
		description:
			"Reads the requested `fields` of the given records of `model` (`read`), one object per record. An id that doesn't exist is left out (seen live). Works on any model and field the user can read, including stored credentials, which is why it needs approval.",
	},
	'records.list': {
		riskLevel: 'destructive',
		description:
			'Searches the records of `model` that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Works on any model the user can read, including settings and stored credentials, which is why it needs approval; the typed operations (contacts.list and the like) do not.',
	},
	'records.search': {
		riskLevel: 'destructive',
		description:
			'Returns the ids of the records of `model` that satisfy `domain`, at most `limit` (`search`). Needs approval: the domain can name any field of any model, so repeated searches can read a stored credential one character at a time.',
	},
	'records.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given records of `model` with the same `vals` (`write`). Returns true. Needs approval: a write on some models sends email, grants access or changes settings.',
	},
	'saleOrders.count': {
		riskLevel: 'read',
		description:
			'Returns the number of quotations and sales orders (`sale.order`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'saleOrders.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new quotations and sales orders (`sale.order`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).",
	},
	'saleOrders.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given quotations and sales orders (`sale.order`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`. Odoo deletes quotations; a sent quotation or confirmed order must be cancelled in Odoo first.',
	},
	'saleOrders.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given quotations and sales orders (`sale.order`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'saleOrders.list': {
		riskLevel: 'read',
		description:
			'Searches the quotations and sales orders (`sale.order`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'saleOrders.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given quotations and sales orders (`sale.order`) with the same `vals` (`write`). Returns true. Setting `user_id` (the salesperson) to another user makes Odoo notify that user by email or in Odoo (seen live).',
	},
	'tasks.count': {
		riskLevel: 'read',
		description:
			'Returns the number of project tasks (`project.task`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'tasks.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates new project tasks (`project.task`) from `vals_list`, one object per record; fields left out take Odoo's defaults (`create`). Returns the new ids in order. Assigning `user_ids` makes Odoo notify each assignee by email or in Odoo (seen live).",
	},
	'tasks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the given project tasks (`project.task`) (`unlink`). Returns true. This cannot be undone; archiving (`updateMany` with `{"active": false}`) keeps the record where the model has `active`.',
	},
	'tasks.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given project tasks (`project.task`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Searches the project tasks (`project.task`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'tasks.updateMany': {
		riskLevel: 'destructive',
		description:
			'Updates all the given project tasks (`project.task`) with the same `vals` (`write`). Returns true. Assigning `user_ids` makes Odoo notify each assignee by email or in Odoo (seen live).',
	},
	'users.count': {
		riskLevel: 'read',
		description:
			'Returns the number of users (`res.users`) matching `domain` (`search_count`); an empty list counts every record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
	'users.getMany': {
		riskLevel: 'read',
		description:
			"Reads the requested `fields` of the given users (`res.users`) and returns their values, one object per record (`read`). An id that doesn't exist is left out of the result (seen live: Odoo answers `[]` for a missing id).",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Searches the users (`res.users`) that match `domain` and reads the requested `fields` of each, in one transaction (`search_read`). Returns one object per record. A `domain` or `order` that names a credential, government id or share-link field is refused: on this model, and on any linked model through dotted paths or `any` (records.list and records.count read them with approval).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof odooEndpointsNested>;
