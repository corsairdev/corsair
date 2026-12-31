type FormValue = string | string[] | FormFields;
type FormFields = { [name: string]: FormValue };

/** `data[merges][FNAME]` is data > merges > FNAME, and `tags[]` a list. Any other name is one field. */
const NESTED_NAME = /^([^[\]]+)((?:\[[^[\]]+\])*)(\[\])?$/;

function addField(fields: FormFields, name: string, value: string) {
	const [, first = name, groups = '', list] = NESTED_NAME.exec(name) ?? [];
	const path = groups ? [first, ...groups.slice(1, -1).split('][')] : [first];
	// Assigning it would change the object's prototype instead of adding a field.
	if (path.includes('__proto__')) return;

	const key = path.pop()!;
	let group = fields;
	for (const part of path) {
		if (!Object.hasOwn(group, part)) group[part] = {};
		const next = group[part]!;
		// The name is already a plain value, so it can't hold fields too.
		if (typeof next === 'string' || Array.isArray(next)) return;
		group = next;
	}

	const earlier = Object.hasOwn(group, key) ? group[key] : undefined;
	if (earlier === undefined) group[key] = list ? [value] : value;
	else if (typeof earlier === 'string') group[key] = [earlier, value];
	else if (Array.isArray(earlier)) earlier.push(value);
}

function readForm(text: string): Record<string, unknown> {
	const fields: FormFields = {};
	for (const [name, value] of new URLSearchParams(text)) {
		addField(fields, name, value);
	}
	// GitHub and Slack post JSON as a form with one field, `payload`.
	if (Object.keys(fields).length === 1 && typeof fields.payload === 'string') {
		try {
			// unknown: whatever the sender put there; only a plain object is used.
			const payload: unknown = JSON.parse(fields.payload);
			if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
				return payload as Record<string, unknown>;
			}
		} catch {
			// Not JSON: an ordinary field that happens to be called `payload`.
		}
	}
	return fields;
}

/**
 * The body of a delivery that arrived as text: JSON parsed, a form decoded into
 * its fields. Text that is neither (XML, broken JSON) comes back as it is, for
 * the plugin to read or refuse.
 */
// unknown: every provider sends its own fields, and the plugin that takes the
// delivery checks them.
export function readWebhookBody(
	text: string,
	contentType: string | undefined,
): Record<string, unknown> | string {
	// Google channel pushes carry their data in x-goog-* headers and arrive with an empty body.
	if (!text.trim()) return {};
	try {
		return JSON.parse(text);
	} catch {
		const mediaType = contentType?.split(';')[0]?.trim().toLowerCase();
		return mediaType === 'application/x-www-form-urlencoded'
			? readForm(text)
			: text;
	}
}
