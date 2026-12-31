import fs from 'node:fs';
import path from 'node:path';

// `fetch` refuses a GET or HEAD that has a body, so an operation marked that
// way can never work. A test with a fake fetch does not notice.

/**
 * The operations that may be marked that way, as `<plugin>/<operation id>`,
 * each with its reason. Add one only when the vendor documents it.
 */
export const GET_WITH_BODY: Record<string, string> = {
	'anydb/files.upload':
		'the GET asks for an upload address without a body; the file goes there in a PUT',
	'bamboohr/benefits.listEmployeePlans':
		'BambooHR reads the filters from a JSON body; sent by get-with-body.ts',
	'mongodbatlas/invoices.searchInvoiceLineItems':
		'Atlas requires a JSON body, at least an empty one; sent by get-with-body.ts',
	'salesmsg/conversations.getFindByContacts':
		'Salesmsg reads the contacts from a JSON body; sent by get-with-body.ts',
	'shopline/store.getActiveStorePlans':
		'SHOPLINE reads include_trial from a JSON body; sent by get-with-body.ts',
};

export const GET_WITH_BODY_FIX =
	'Set "request" to "none" and send the fields in the query. If the vendor documents a JSON body on this GET, send it as packages/bamboohr/get-with-body.ts does and add the operation to GET_WITH_BODY in scripts/get-with-body.ts';

/** Every GET or HEAD that a plugin's manifests mark with a body, except those in `allowed`. */
export function getWithBodyProblemsIn(
	pluginPath: string,
	allowed: Record<string, string> = GET_WITH_BODY,
): string[] {
	const plugin = path.basename(pluginPath);
	return fs
		.readdirSync(pluginPath)
		.filter((file) => /manifest.*\.json$/.test(file))
		.flatMap((file) => {
			// The generators write this list; a manifest of another shape has none.
			const { operations } = JSON.parse(
				fs.readFileSync(path.join(pluginPath, file), 'utf8'),
			) as {
				operations?: Array<{ id: string; method?: string; request?: string }>;
			};
			if (!Array.isArray(operations)) return [];
			return operations
				.filter(
					({ id, method, request }) =>
						/^(GET|HEAD)$/i.test(method ?? '') &&
						(request ?? 'none') !== 'none' &&
						!Object.hasOwn(allowed, `${plugin}/${id}`),
				)
				.map(
					({ id, method, request }) =>
						`${file}: ${id} is a ${method} with "request": "${request}", and fetch refuses to send a ${method} that has a body`,
				);
		});
}
