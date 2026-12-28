/** How an argument that names a record goes out: `agentId: 7` becomes `agent: { id: 7, type: 'users' }`. */
export type Link = {
	field: string;
	type?: string;
	/** What names the record, when it is not its id. */
	key?: 'email';
	/** Takes the record away from the list. Records that are not named stay in it. */
	remove?: boolean;
	/** Goes out as plain numbers under the other name. */
	number?: boolean;
};

// The values come from many operations, each checked by its own schema. The link alone says how one is written.
const point = (value: unknown, { type, key, remove, number }: Link) =>
	number
		? Number(value)
		: {
				...(key ? { [key]: value } : { id: Number(value) }),
				...(type && { type }),
				...(remove && { delete: true }),
			};

/**
 * The body Desk takes. Vendor code sends each record under its name, such as
 * `{ ticket: { ... } }`, also where the reference prints only the fields.
 */
// The arguments have passed the input schema of the operation.
export function shape(
	{
		wrap,
		links = {},
	}: { wrap?: string; links?: Readonly<Record<string, Link>> },
	values: Record<string, unknown>,
) {
	const body: Record<string, unknown> = {};
	for (const [name, value] of Object.entries(values)) {
		const link = links[name];
		if (!link) body[name] = value;
		else if (Array.isArray(value)) {
			// Two arguments can fill one list: tags to add and tags to remove.
			const before = body[link.field];
			body[link.field] = [
				...(Array.isArray(before) ? before : []),
				...value.map((item) => point(item, link)),
			];
		} else body[link.field] = point(value, link);
	}
	return wrap ? { [wrap]: body } : body;
}
