// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, unknown>;
export const record = (value: unknown): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const list = (value: unknown) =>
	Array.isArray(value) ? value.map(record) : [];

/** Names and signs of a currency repeat beside its code, and the rest is for the pages of Firefly III. */
const LEFT_OUT =
	/^(links|user|user_group|native|default|object_has_currency_setting|import_hash_v2|original_source|longitude|latitude|zoom_level|local_icon|secret|download_url|upload_url|difference_float|value_parsed|yAxisID)$|^(foreign_|primary_|auto_budget_|from_|to_)?currency_(name|symbol|decimal_places|id)$|_dirty$/;
const AMOUNT =
	/amount|balance|spent|earned|difference|left_to_save|save_per_month|^(sum|debt_amount|monetary_value)$/;

/** 12.500000000000 is 12.50. */
const short = (value: string) =>
	/^-?\d+\.\d{3,}$/.test(value)
		? value.replace(/(\.\d\d\d*?)0+$/, '$1')
		: value;

/** Shows only the server of an address: a path or a query can be a password. */
export function origin(value: unknown) {
	try {
		return new URL(String(value)).origin;
	} catch {
		return '[hidden]';
	}
}
const masked = (text: string) =>
	text.replace(/https?:\/\/[^\s"'<>]+/gi, (found) => origin(found));

function tidy(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	const { currency_code, primary_currency_code } = record(value);
	const same =
		primary_currency_code === undefined ||
		currency_code === primary_currency_code;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name, item]) =>
					item !== null &&
					item !== '' &&
					!LEFT_OUT.test(name) &&
					// The same amounts in the primary currency say nothing new here.
					!(same && /^pc_|^primary_currency_code$/.test(name)),
			)
			.map(([name, item]) => [
				name,
				typeof item === 'string' && AMOUNT.test(name)
					? short(item)
					: tidy(item),
			]),
	);
}

/** A record is an id with its attributes. */
function flat(value: unknown): unknown {
	const { id, attributes, ...rest } = record(value);
	return tidy(attributes === undefined ? value : { id, ...record(attributes) });
}

function hook(value: unknown) {
	const { url, responses, deliveries, ...rest } = record(flat(value));
	return {
		...rest,
		...(Array.isArray(responses) && { response: responses[0] }),
		...(typeof url === 'string' && { url: origin(url) }),
	};
}

/** The text of a message holds the address of its webhook. */
function message(value: unknown) {
	const { message: text, ...rest } = record(flat(value));
	let content: unknown;
	try {
		content = record(JSON.parse(String(text)));
	} catch {}
	const { trigger, response } = record(content);
	return { ...rest, trigger, response, content: tidy(record(content).content) };
}

function attempt(value: unknown) {
	const { logs, response, ...rest } = record(flat(value));
	return {
		...rest,
		// After the first line comes a trace of the server's own code.
		...(typeof logs === 'string' && {
			logs: masked(logs.replace(/\n[^]*$/, '')),
		}),
		...(typeof response === 'string' && {
			response: masked(response).slice(0, 2000),
		}),
	};
}

/** Gives a reply the form an agent can use. */
export function shape(id: string, reply: unknown): unknown {
	if (id === 'summary.get')
		return { data: Object.values(record(reply)).map(tidy) };
	if (!reply || typeof reply !== 'object') return reply;
	if (Array.isArray(reply)) return { data: reply.map(tidy) };
	const { data, meta, ...rest } = record(reply);
	if (data === undefined) return tidy(rest);
	const cut =
		id === 'webhooks.listMessages'
			? message
			: id === 'webhooks.listAttempts'
				? attempt
				: id.startsWith('webhooks.')
					? hook
					: flat;
	// What is no record goes on as it is, and the output schema refuses it.
	const one = (item: unknown) =>
		item && typeof item === 'object' && !Array.isArray(item) ? cut(item) : item;
	if (!Array.isArray(data)) return one(data);
	const { total, per_page, current_page, total_pages } = record(
		record(meta).pagination,
	);
	return {
		data: data.map(one),
		...(total !== undefined && { total, per_page, current_page, total_pages }),
	};
}
