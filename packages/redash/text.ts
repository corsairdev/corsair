import type { Raw } from './transport';

// A parameter as Redash keeps it. It has passed no schema yet.
type Loose = Record<string, Raw>;

const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
const DAY =
	/^\d{4}-\d\d-\d\d(?:[ T]\d\d:\d\d(?::\d\d(?:\.\d{1,9})?)?)?(?:Z|[+-]\d\d:?\d\d)?$/;

const day = (value: Raw) => typeof value === 'string' && DAY.test(value);
const days = (value: Raw) => day(Object(value).start) && day(Object(value).end);
const among = (value: Raw, options: readonly Raw[], several: boolean) =>
	Array.isArray(value)
		? several && value.every((one) => options.includes(String(one)))
		: options.includes(String(value));

/**
 * Whether a value fits its parameter. Redash checks this for a saved query, but not for a text that
 * comes with the call. Undefined for a kind only Redash can check.
 */
export function fits(
	{ type, multiValuesOptions }: Loose,
	value: Raw,
	options: readonly Raw[],
): boolean | undefined {
	switch (type) {
		case 'text':
			return typeof value === 'string';
		case 'number':
			return (
				typeof value === 'number' ||
				(typeof value === 'string' && NUMBER.test(value.trim()))
			);
		case 'enum':
		case 'query':
			return among(
				value,
				options,
				Object(multiValuesOptions) === multiValuesOptions,
			);
		case 'date':
		case 'datetime-local':
		case 'datetime-with-seconds':
			return day(value);
		case 'date-range':
		case 'datetime-range':
		case 'datetime-range-with-seconds':
			return days(value);
		default:
			return undefined;
	}
}

/** Several values as they stand in the text, such as 'a','b'. */
export function joined({ multiValuesOptions }: Loose, value: Raw): Raw {
	if (!Array.isArray(value)) return value;
	const {
		prefix = '',
		suffix = '',
		separator = ',',
	} = Object(multiValuesOptions);
	return value.map((one) => `${prefix}${one}${suffix}`).join(String(separator));
}

/** The text with its values, as Redash runs it. Undefined where that cannot be told from here. */
export function filled(text: string, values: Loose): string | undefined {
	if (/\{\{\s{0,20}[#^/>!=]/.test(text)) return undefined;
	let known = true;
	const whole = text.replace(
		/\{\{\{?&?([^{}]{1,300})\}?\}\}/g,
		(_, found: string) => {
			const name = found.trim();
			const dot = name.lastIndexOf('.');
			const value = Object.hasOwn(values, name)
				? values[name]
				: Object(values[name.slice(0, dot)])[name.slice(dot + 1)];
			const shown = String(value);
			// Python writes such a number in another way.
			if (
				!['string', 'number'].includes(typeof value) ||
				(typeof value === 'number' && shown.includes('e'))
			)
				known = false;
			return shown;
		},
	);
	return known ? whole : undefined;
}

/** A statement without a comment at its end. */
function shorter(statement: string): string {
	if (statement.endsWith('*/')) {
		const start = statement.lastIndexOf('/*');
		return start < 0 ? statement : statement.slice(0, start).trimEnd();
	}
	const line = statement.lastIndexOf('\n') + 1;
	const start = statement.slice(line).search(/--|#/);
	return start < 0 ? statement : statement.slice(0, line + start).trimEnd();
}

/** Whether a statement that ran is the one that was sent, maybe without the comments at its end. */
function isFrom(ran: string, sent: string): boolean {
	for (let now = sent; ; ) {
		if (now === ran) return true;
		const next = shorter(now);
		if (next === now) return false;
		now = next;
	}
}

const statements = (text: string) =>
	text
		.split(';')
		.map((one) => one.trim())
		.filter((one) => !isFrom('', one));

/** What Redash adds to a statement so that it gives no more than 1,000 rows. */
const LIMITS = [' LIMIT 1000', ' FETCH NEXT 1000 ROWS ONLY'];

/**
 * Whether the text of a result is the one that was sent. Redash trims each statement, takes the
 * comments at its end away and may add a limit to the last one.
 */
export function isSame(ran: string, sent: string, limited: boolean): boolean {
	if (ran === sent) return true;
	const [found, wanted] = [statements(ran), statements(sent)];
	if (found.length !== wanted.length) return false;
	return found.every((one, i) => {
		const other = wanted[i] ?? '';
		if (isFrom(one, other)) return true;
		if (!limited || i < found.length - 1) return false;
		const limit = LIMITS.find((words) => one.endsWith(words));
		return isFrom(
			limit ? one.slice(0, -limit.length) : one.replace(' TOP 1000', ''),
			other,
		);
	});
}
