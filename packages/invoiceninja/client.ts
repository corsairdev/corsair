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

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem & { status?: number } {
	const { message, errors } = Object(body);
	const known = SAYS.find(([text]) => text === message);
	// The server answers 401 for a user who may not do something, never for a token.
	if (status === 401 && typeof message === 'string')
		return { status: 403, text: 'the user of this API token may not do this' };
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
				const found = problem(code, body);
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
	if (id.startsWith('webhooks.')) refuseHidden(args);
	const route: Route = routes[id];
	const read = async (include?: string) => {
		const reply = await call(
			{
				method: 'GET',
				path: route.path,
				query: ['include'],
				riskLevel: 'read',
				description: '',
			},
			{ id: args.id, include },
		);
		const { data } = Object(reply);
		if (!data?.id) throw unreadable(id);
		return Object(data);
	};

	if (/^(invoices|quotes|credits|purchaseOrders)\.update$/.test(id)) {
		const { status_id } = await read();
		if (String(status_id) !== '1')
			throw new Error(
				`Invoice Ninja ${id}: this one was already sent, so nothing was changed. ${id}Sent changes it, and the other side sees that.`,
			);
	}
	const action = actions[id];
	if (action) return act(id, action, args, (values) => call(route, values));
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
	const reply = await call(route, await prepare(id, args, route, read));
	return finish(id, reply, args);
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

/** Fields the server resets when a change leaves them out, read first and sent back. */
async function kept(
	id: string,
	args: Loose,
	read: (include?: string) => Promise<Loose>,
): Promise<Loose> {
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
			// A client without a currency gets that of the company otherwise.
			const given = Object(args.settings);
			if (given.currency_id) return {};
			const now = await read('group_settings');
			const currency =
				whole(id, now.settings).currency_id ||
				Object(Object(now.group_settings).settings).currency_id;
			return currency
				? { settings: { ...given, currency_id: String(currency) } }
				: {};
		}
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
	read: (include?: string) => Promise<Loose>,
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
) {
	const ids = [...new Set(args.ids as string[])];
	// The reply lists the records page by page, 20 on each without a number.
	let values: Loose = { ...args, ids, action, per_page: ids.length };
	if (id === 'recurringInvoices.setAutoBill')
		values = {
			ids,
			action,
			per_page: ids.length,
			column: 'auto_bill',
			new_value: args.auto_bill,
		};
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
		return reply;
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
			.filter(
				(record) => goal && !reached(goal, record, { ...args, ...values }),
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

const CONTACT_LOGIN = ['password', 'contact_key', 'link'];
/** Makes times readable, and leaves out what signs a contact in to the client portal. */
function clean(value: unknown, place = ''): unknown {
	if (Array.isArray(value)) return value.map((item) => clean(item, place));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => place !== 'contacts' || !CONTACT_LOGIN.includes(name))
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

/** Gives a reply the shape its schema checks next. */
function finish(id: string, reply: unknown, args: Loose): unknown {
	const [group] = id.split('.');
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
					const list = Object.values(Object(Object(reply)[name]));
					return [
						name,
						list.filter((item) =>
							[
								Object(item).name,
								Object(item).code,
								Object(item).iso_3166_2,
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
