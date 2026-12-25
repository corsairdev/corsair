import { ApiError } from 'corsair/http';
import type { Goal } from './actions';
import { actions, events } from './actions';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or /api/v1. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	// The web app of the hosted service has its own address.
	if (url.hostname === 'app.invoicing.co') return HOSTED;
	return (
		url.origin + url.pathname.replace(/\/+$/, '').replace(/\/api(\/v1)?$/, '')
	);
}
const HOSTED = 'https://invoicing.co';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
// https://github.com/invoiceninja/invoiceninja/blob/v5-stable/app/Http/Middleware/TokenAuth.php
const SAYS: readonly [text: string, status: number, meaning: string][] = [
	['Invalid token', 401, 'the API token was not accepted'],
	['User inactive', 403, 'the user of this API token is inactive'],
	['User access locked', 403, 'the user of this API token is locked'],
	[
		'Feature not available with free / unpaid account.',
		403,
		'the plan of this account does not include the API',
	],
	[
		'Please verify your account to send emails.',
		400,
		'verify the account in Invoice Ninja before it can send emails',
	],
	['Still working.....', 409, 'the report is still being made, try again soon'],
];

/** What happened when a refund through the payment provider did not go well. */
const REFUND = {
	declined:
		'the payment provider refused the refund, but Invoice Ninja recorded it all the same. Check the payment with payments.get, and its refunded amount, before doing anything else',
	unclear:
		'the refund did not go through as asked, and part of it may be recorded already. Check the payment with payments.get before retrying',
};

// Arguments and the body of a failed reply can be anything.
function problem(
	status: number,
	body: unknown,
	id: string,
	args: Loose,
): Problem & { status?: number } {
	const { message, errors } = Object(body);
	const known = SAYS.find(([text]) => text === message);
	// The server answers 401 for a user who may not do something, never for a token.
	if (status === 401 && message === 'This action is unauthorized.')
		return { status: 403, text: 'the user of this API token may not do this' };
	// It records a refund first, and then asks the payment provider.
	if (id === 'payments.refund' && args.gateway_refund && !known) {
		if (status === 401) return { status: 409, text: REFUND.declined };
		if (status === 400) return { text: REFUND.unclear };
	}
	if (status === 401 && typeof message === 'string')
		return {
			status: 403,
			text: 'the server refused this. The user of this API token may lack a permission, or the record is locked',
		};
	return {
		status: known?.[1],
		text:
			known?.[2] ??
			(status === 400
				? 'there is no such record, or it is deleted or in a state that does not allow this'
				: status === 429
					? 'too many requests, or the same request twice within a second'
					: undefined),
		fields: Object.keys(Object(errors)),
	};
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: server(baseUrl || HOSTED),
		headers: { 'X-API-TOKEN': key, 'X-Requested-With': 'XMLHttpRequest' },
		secrets: [key],
	};
	const call = async (route: Route, values: Loose) => {
		let status: number | undefined;
		try {
			return await run(id, route, target, values, (code, body) => {
				// Reading the payment first records nothing yet.
				const sent = route.riskLevel === 'read' ? '' : id;
				const found = problem(code, body, sent, args);
				status = found.status;
				return found;
			});
		} catch (error) {
			if (!(error instanceof ApiError) || !status || status === error.status)
				throw error;
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				error.message.replace(`(${error.status})`, `(${status})`),
			);
		}
	};
	if (id.startsWith('webhooks.')) refuseHidden(args.target_url, args.headers);
	const route: Route = routes[id];
	const read: Read = async (more = {}, path = route.path, one = args.id) => {
		const reply = await call(
			{
				method: 'GET',
				path,
				query: Object.keys(more),
				riskLevel: 'read',
				description: '',
			},
			{ id: one, ...more },
		);
		const { data } = Object(reply);
		if (!data?.id) throw unreadable(id);
		return Object(data);
	};

	await guard(id, args, read);
	const action = actions[id];
	if (action) {
		const waiting =
			id === 'recurringInvoices.sendNow'
				? await drafts(args.ids as string[], read)
				: undefined;
		return act(id, action, args, (values) => call(route, values), waiting);
	}
	if (id === 'documents.upload')
		return clean(
			await call(
				{ ...route, files: ['documents'] },
				{
					entity: args.entity,
					id: args.id,
					documents: [args.file],
					// The route only takes PUT, which cannot carry a file in PHP.
					_method: 'PUT',
					// Without this, a setting of the company can show the file to clients.
					is_public: '0',
				},
			),
		);
	if (id === 'documents.delete') return remove(args.document, call, route);
	const reply = await call(route, await prepare(id, args, route, read));
	// A provider that breaks off gives a sentence with a good status.
	if (id === 'payments.refund' && !Object(Object(reply).data).id)
		throw new Error(`Invoice Ninja ${id}: ${REFUND.unclear}.`);
	return finish(id, reply, args);
}

/** Gives a record as the server sent it; no schema has checked it. */
// So its values are unknown, and so are the query values.
type Read = (more?: Loose, path?: string, one?: unknown) => Promise<Loose>;
const refusal = (id: string, why: string) =>
	new Error(`Invoice Ninja ${id}: ${why} Nothing was changed.`);

/** The recurring invoices that are still a draft, each with the time it last sent an invoice. */
async function drafts(ids: readonly string[], read: Read) {
	const waiting = new Map<unknown, unknown>();
	for (const one of new Set(ids)) {
		const now = await read({}, '/api/v1/recurring_invoices/{id}', one).catch(
			(error) => {
				// The answer to the action itself names the ones that do not exist.
				if (error instanceof ApiError && error.status < 429) return undefined;
				throw error;
			},
		);
		if (String(now?.status_id) === '1') waiting.set(one, now?.last_sent_date);
	}
	return waiting;
}

/** Reads the record first where the server would do more than it was asked to. */
async function guard(id: string, args: Loose, read: Read) {
	switch (id) {
		case 'invoices.update':
		case 'quotes.update':
		case 'credits.update':
		case 'purchaseOrders.update':
			if (String((await read()).status_id) !== '1')
				throw refusal(
					id,
					`this one was already sent. ${id}Sent changes it, and the other side sees that.`,
				);
			return;
		// The server marks a payment as completed and entered by hand on each change.
		// https://github.com/invoiceninja/invoiceninja/blob/v5-stable/app/Repositories/PaymentRepository.php
		case 'payments.update':
		case 'payments.apply': {
			const { status_id, company_gateway_id, is_manual } = await read();
			if (String(status_id) !== '4')
				throw refusal(
					id,
					'only a completed payment can be changed here, because Invoice Ninja would mark this one as completed. activities.addNote puts a note on it.',
				);
			if (id === 'payments.update' && company_gateway_id && is_manual !== true)
				throw refusal(
					id,
					'this payment came through a payment provider. Invoice Ninja would count it as entered by hand after a change, and miss later news from the provider. activities.addNote puts a note on it.',
				);
			return;
		}
		// Without a provider, the server records the refund and sends no money.
		case 'payments.refund':
			if (
				args.gateway_refund &&
				!(await read({}, '/api/v1/payments/{id}')).company_gateway_id
			)
				throw refusal(
					id,
					'this payment did not come through a payment provider, so none can send the money back. Without gateway_refund, the refund is just recorded.',
				);
			return;
		case 'invoices.createPaymentSchedule': {
			const { schedule } = await read(
				{ show_schedule: true },
				'/api/v1/invoices/{id}',
				args.invoice,
			);
			if (!Array.isArray(schedule)) throw unreadable(id);
			if (schedule.length)
				throw refusal(
					id,
					'this invoice has installments already, and Invoice Ninja would bill both.',
				);
			return;
		}
		// The server adds the balance of a restored credit note to the client,
		// also when archiving never took it off.
		case 'credits.restore':
			for (const one of new Set(args.ids as string[])) {
				const { archived_at, is_deleted, balance } = await read(
					{},
					'/api/v1/credits/{id}',
					one,
				);
				if (balance === undefined || is_deleted === undefined)
					throw unreadable(id);
				if (Number(archived_at) > 0 && !is_deleted && Number(balance) !== 0)
					throw refusal(
						id,
						`${one} was archived with an open balance, and Invoice Ninja would give the client that balance a second time.`,
					);
			}
			return;
	}
}

/** The endpoint for one file wants the password of the person; this one does not. */
async function remove(
	document: unknown,
	call: (route: Route, values: Loose) => Promise<unknown>,
	route: Route,
) {
	const { data } = Object(
		await call(route, { ids: [document], action: 'delete' }),
	);
	if (!Array.isArray(data))
		throw new Error(
			'Invoice Ninja documents.delete: the answer does not say what happened. Check the outcome before retrying.',
		);
	// What the user may not delete is skipped without a word, and still listed.
	if (data.some((file) => Object(file).id === document))
		throw new ApiError(
			{ method: route.method, url: 'documents.delete' },
			{
				url: 'documents.delete',
				ok: false,
				status: 403,
				statusText: 'Request failed',
				body: undefined,
			},
			'Invoice Ninja documents.delete failed (403): the file is still there. The user of this API token may not change the record it is on.',
		);
	return { id: document, deleted: true };
}

const unreadable = (id: string) =>
	new Error(
		`Invoice Ninja ${id}: the record could not be read, so nothing was changed.`,
	);
/** An object that is sent back whole. PHP writes an empty one as a list. */
function whole(id: string, value: unknown): Loose {
	if (
		!value ||
		typeof value !== 'object' ||
		(Array.isArray(value) && value.length)
	)
		throw unreadable(id);
	return { ...value };
}
/** What was given: undefined is the same as left out. */
function stated(value: unknown): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(([, item]) => item !== undefined),
	);
}

// What the server switches off, or on, when a contact leaves it out.
const CONTACT_FLAGS = ['is_primary', 'send_email', 'cc_only'];
function people(id: string, args: Loose, now: Loose) {
	const list = args.contacts as Loose[];
	if (!Array.isArray(now.contacts)) throw unreadable(id);
	const known = new Map(
		now.contacts.map((contact) => [Object(contact).id, Object(contact)]),
	);
	const chosen = list.some(({ is_primary }) => is_primary);
	return list.map((contact) => {
		if (contact.id === undefined) return contact;
		const was = known.get(contact.id);
		if (!was)
			throw refusal(
				id,
				`${contact.id} is not a contact of this record. Leave the id out to add someone.`,
			);
		return {
			...Object.fromEntries(
				CONTACT_FLAGS.filter(
					(name) =>
						typeof was[name] === 'boolean' &&
						!(name === 'is_primary' && chosen),
				).map((name) => [name, was[name]]),
			),
			...stated(contact),
		};
	});
}

/** Fields the server resets when a change leaves them out, read first and sent back. */
async function kept(id: string, args: Loose, read: Read): Promise<Loose> {
	const back = async (...names: string[]) => {
		if (names.every((name) => args[name] !== undefined)) return {};
		const now = await read();
		if (names.some((name) => now[name] === undefined)) throw unreadable(id);
		return Object.fromEntries(
			names
				.filter((name) => args[name] === undefined && (now[name] ?? '') !== '')
				.map((name) => [name, now[name]]),
		);
	};
	switch (id) {
		case 'clients.update':
		case 'clients.setContacts': {
			// The server replaces all settings of the client, also when none are given.
			const now = await read({ include: 'group_settings' });
			const settings: Loose = {
				...whole(id, now.settings),
				...stated(args.settings),
			};
			// A client without a currency gets that of the company otherwise.
			const currency =
				settings.currency_id ||
				Object(Object(now.group_settings).settings).currency_id;
			if (currency) settings.currency_id = String(currency);
			return {
				settings,
				...(args.contacts ? { contacts: people(id, args, now) } : {}),
			};
		}
		case 'vendors.setContacts':
			return { contacts: people(id, args, await read()) };
		case 'recurringInvoices.setAutoBill':
		case 'recurringInvoices.update':
			return back('exchange_rate', 'next_send_date');
		case 'products.update':
		case 'products.setStock':
			return back('quantity');
		case 'expenses.update':
		case 'recurringExpenses.update':
			return back('currency_id');
		case 'bankTransactions.update':
			return back('amount', 'date', 'bank_integration_id');
		case 'bankTransactionRules.update':
			return back('name');
		case 'locations.update':
			return back('client_id', 'vendor_id');
		case 'subscriptions.update':
			return back(
				'steps',
				...(args.recurring_product_ids ? ['frequency_id'] : []),
			);
		case 'schedules.update':
			return back('template', 'next_run', 'parameters');
		case 'webhooks.update':
			return back('target_url', 'event_id', 'rest_method');
		case 'groupSettings.update':
			return {
				settings: {
					...whole(id, (await read()).settings),
					...stated(args.settings),
				},
			};
		case 'designs.update':
			return {
				design: {
					...whole(id, (await read()).design),
					...stated(args.design),
				},
			};
		case 'tasks.update':
			// The server drops every recorded time of a task otherwise.
			// It also gives the task a new number.
			return back('number', ...(args.time_log ? [] : ['time_log']));
		case 'tasks.addTime': {
			const { time_log, number } = await read();
			if (typeof time_log !== 'string' || number === undefined)
				throw unreadable(id);
			return {
				number: number || undefined,
				time_log: JSON.stringify([...times(time_log), entry(args)]),
			};
		}
	}
	return {};
}

async function prepare(
	id: string,
	given: Loose,
	route: Route,
	read: Read,
): Promise<Loose> {
	const { event, ...rest } = given;
	const args: Loose = event
		? { ...rest, event_id: events[String(event)] }
		: rest;
	const values = { ...args, ...(await kept(id, args, read)) };
	if (Array.isArray(args.time_log))
		values.time_log = JSON.stringify(args.time_log.map(entry));
	// Lists hold archived and deleted records too, unless asked otherwise.
	if (route.query?.includes('status') && !args.status)
		values.status = ['active'];
	switch (id) {
		case 'tasks.addTime':
			return {
				id: args.id,
				number: values.number,
				time_log: values.time_log,
			};
		// Without these, the client gets an email.
		case 'payments.create':
			return { ...values, email_receipt: args.email_receipt ?? false };
		case 'payments.refund':
			return {
				...values,
				gateway_refund: args.gateway_refund ?? false,
				email_receipt: args.email_receipt ?? false,
			};
		case 'webhooks.create':
			return { rest_method: 'post', ...values };
		case 'invoices.createPaymentSchedule': {
			const { auto_bill, ...schedule } = values;
			return { ...schedule, parameters: { auto_bill: auto_bill ?? false } };
		}
		case 'reports.start': {
			const { output, ...report } = values;
			return {
				date_range: 'all_time',
				report_keys: [],
				include_deleted: false,
				...(args.report === 'profitloss' && {
					is_income_billed: true,
					is_expense_billed: true,
					include_tax: false,
				}),
				...report,
				...(output === 'rows' && { output: 'json' }),
				// Otherwise the report is emailed and there is nothing to read.
				send_email: false,
			};
		}
		case 'statics.get':
			return {};
	}
	return values;
}

// Times are kept as text: [[start, end, "description", billable], ...].
function times(log: unknown): unknown[][] {
	if (!log) return [];
	const list = JSON.parse(String(log));
	if (!Array.isArray(list)) throw new Error('Unknown time log');
	return list;
}
const entry = (time: Loose) => [
	time.start,
	time.end ?? 0,
	time.description ?? '',
	time.billable ?? true,
];
/** The log comes from a reply, so it can be anything; undefined when it is no time log. */
function readable(log: unknown) {
	try {
		return times(log).map(([start, end, description, billable]) => ({
			start,
			end,
			description: description ?? '',
			billable: billable ?? true,
		}));
	} catch {
		return undefined;
	}
}

// The columns of setField that hold yes or no.
const FLAGS = ['should_be_invoiced', 'uses_inclusive_taxes'];
const same = (a: unknown, b: unknown) =>
	(typeof a === 'boolean' ? (a ? '1' : '0') : String(a ?? '')) ===
	String(b ?? '');

/** A reply is checked by the schema of its operation, after this. */
async function act(
	id: string,
	[action, goal]: readonly [string, Goal?],
	args: Loose,
	// Its reply passes the schema of the operation later.
	call: (values: Loose) => Promise<unknown>,
	// What was still a draft before sending now, and when it last sent. No schema checked that time.
	waiting?: ReadonlyMap<unknown, unknown>,
) {
	const ids = [...new Set(args.ids as string[])];
	// The reply lists the records page by page, 20 on each without a number.
	const values: Loose = { ...args, ids, action, per_page: ids.length };
	if (FLAGS.includes(String(args.column))) {
		const flag = { true: '1', false: '0' }[String(args.new_value)];
		if (!flag)
			throw new Error(
				`Invalid Invoice Ninja ${id} input at new_value: true or false expected`,
			);
		values.new_value = flag;
	}
	const reply = await call(values);
	if (id.endsWith('.getPdf')) {
		if (Object(reply).contentType === 'application/json')
			throw new Error(`Invoice Ninja ${id}: there are no such records.`);
		return finish(id, reply, args);
	}
	const { data, message } = Object(reply);
	// Prices change in the background, and a drafted invoice is one record.
	if (/Prices$|draftInvoice$/.test(id)) return clean(reply);
	// With no record to act on, the server answers with a sentence.
	const found: Loose[] = data ?? (message ? [] : undefined);
	if (!Array.isArray(found)) return reply;
	return {
		data: Object(finish(id, { data: found }, args)).data,
		notFound: ids.filter((one) => !found.some((record) => record.id === one)),
		// The server skips, without a word, what the user may not change.
		unchanged: found
			.filter((record) =>
				waiting
					? !waiting.has(record.id) ||
						same(record.last_sent_date, waiting.get(record.id))
					: goal && !reached(goal, record, { ...args, ...values }),
			)
			.map((record) => record.id),
	};
}

function reached(goal: Goal, record: Loose, values: Loose): boolean {
	if (goal === 'running' || goal === 'stopped') {
		// Without a time log that can be read, the timer may still run.
		const log =
			typeof record.time_log === 'string' && readable(record.time_log);
		if (!log) return false;
		return (log.at(-1)?.end === 0) === (goal === 'running');
	}
	if (goal === 'archived') return Number(record.archived_at) > 0;
	if (goal === 'deleted') return Boolean(record.is_deleted);
	if (goal === 'active')
		return !Number(record.archived_at) && !record.is_deleted;
	if (goal === 'expense' || goal === 'project')
		return Boolean(record[`${goal}_id`]);
	if (goal === 'column')
		return same(record[String(values.column)], values.new_value);
	if (Array.isArray(goal))
		return goal.slice(1).includes(String(record[goal[0]]));
	return Object.entries(goal).every(([field, name]) =>
		same(record[field], values[name]),
	);
}

const HIDDEN: Record<string, readonly string[]> = {
	// These sign a contact in to the client portal.
	contacts: ['password', 'contact_key', 'link'],
	// Clients and groups can have an email service of their own.
	settings: [
		'brevo_secret',
		'mailgun_secret',
		'postmark_secret',
		'ses_access_key',
		'ses_secret_key',
	],
};
/** Makes times readable, and leaves out logins and keys. */
function clean(value: unknown, place = ''): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(item, place));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !HIDDEN[place]?.includes(name))
			.map(([name, item]) => [
				name,
				name === 'time_log' && typeof item === 'string'
					? (readable(item) ?? item)
					: clean(item, name),
			]),
	);
}

const COMPANY =
	/^(name|address[12]|city|state|postal_code|country_id|phone|email|website|vat_number|id_number|currency_id|language_id|timezone_id|date_format_id|payment_terms|valid_until|default_task_rate|lock_invoices|auto_bill|inclusive_taxes|tax_(name|rate)[123])$/;

/** Changes each record of a reply, which its schema checks later. */
const only = (value: unknown, change: (record: Loose) => Loose) => {
	const { data } = Object(value);
	return {
		...Object(value),
		data: Array.isArray(data) ? data.map(change) : change(Object(data)),
	};
};

// The server names the type of every file it makes. Anything else is a page from elsewhere.
const PDF = ['application/pdf'];
const FILES: Record<string, readonly string[]> = {
	getPdf: PDF,
	getDeliveryNote: PDF,
	getStatement: PDF,
	getDocument: PDF,
	getFile: [
		...PDF,
		'text/csv',
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	],
};

/** Gives a reply the shape its schema checks next. */
function finish(id: string, reply: unknown, args: Loose): unknown {
	const [group, verb = ''] = id.split('.');
	const types = FILES[verb];
	if (types) {
		if (!types.includes(String(Object(reply).contentType).toLowerCase()))
			throw new Error(
				`Invoice Ninja ${id}: the answer is not the kind of file this operation gives. Check the server address.`,
			);
		return reply;
	}
	switch (id) {
		case 'companies.getCurrent':
			// The settings hold keys of email and payment services.
			return only(reply, ({ id: company, settings, ...rest }) => ({
				id: company,
				name: Object(settings).name,
				custom_fields: rest.custom_fields,
				enabled_modules: rest.enabled_modules,
				settings: Object.fromEntries(
					Object.entries(Object(settings)).filter(([name]) =>
						COMPANY.test(name),
					),
				),
			}));
		case 'statics.get': {
			const text = String(args.search ?? '').toLowerCase();
			return Object.fromEntries(
				(args.sections as string[]).map((name) => {
					const found = Object(reply)[name];
					if (!found || typeof found !== 'object')
						throw new Error(
							`Invoice Ninja statics.get: the answer has no list of ${name}.`,
						);
					const list = Object.values(found);
					return [
						name,
						list.filter((item) =>
							[
								Object(item).name,
								Object(item).code,
								Object(item).iso_3166_2,
								Object(item).format,
							].some((word) =>
								String(word ?? '')
									.toLowerCase()
									.includes(text),
							),
						),
					];
				}),
			);
		}
		case 'reports.start': {
			const { message } = Object(reply);
			if (!/^[0-9a-f-]{36}$/.test(String(message)))
				throw new Error(
					'Invoice Ninja reports.start: the server did not start the report. The user of this API token may lack the permission for reports.',
				);
			return { id: message };
		}
		case 'reports.getRows': {
			const { columns, ...rows } = Object(reply);
			return { columns, rows: Object.values(rows) };
		}
	}
	if (group === 'companyGateways')
		return only(reply, ({ config: _, ...rest }) => rest);
	if (group === 'webhooks')
		return only(reply, (hook) => ({
			...hook,
			target_url: hidden(hook.target_url),
			event: Object.keys(events).find((name) => events[name] === hook.event_id),
			// They usually hold a secret.
			headers: Object.fromEntries(
				Object.keys(Object(hook.headers)).map((name) => [name, '[set]']),
			),
		}));
	if (group === 'subscriptions' && Object(reply).data)
		return only(reply, ({ webhook_configuration: _, ...rest }) => rest);
	return clean(reply);
}
