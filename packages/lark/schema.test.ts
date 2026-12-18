import { larkEndpointMeta } from './endpoints/catalog';
import {
	LarkManifestSchema,
	larkDefinitions,
	larkManifest,
	larkOperations,
} from './endpoints/manifest';
import {
	getLarkInputSchema,
	getLarkOutputSchema,
} from './endpoints/openapi-schema';
import { LARK_OPERATION_IDS } from './endpoints/operation-types';

const ids = larkOperations.map((operation) => operation.id);
const OPERATION_COUNT = 710;

describe('lark-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			LarkManifestSchema.safeParse(larkManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...LARK_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(larkOperations.map((o) => `${o.method} ${o.path}`));
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in larkDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(larkManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of larkOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' && name === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getLarkInputSchema(id);
				getLarkOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = larkOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(315);
		for (const operation of bodyless) {
			const schema = getLarkInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect([operation.id, schema.safeParse({}).success]).toEqual([
					operation.id,
					false,
				]);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = larkOperations.filter((operation) => {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (larkDefinitions[output.$ref] ?? {})
					: output;
			return (
				operation.response === 'json' &&
				resolved.type === 'object' &&
				Boolean(resolved.properties)
			);
		});
		expect(objects).toHaveLength(700);
		const failed = objects
			.filter(
				(operation) =>
					!getLarkOutputSchema(operation.id).safeParse({
						__added_later__: { nested: true },
					}).success,
			)
			.map((operation) => operation.id);
		expect(failed).toEqual([]);
	});

	it('parses every documented response example (endpoints/response-examples.json)', () => {
		const documented = require('./endpoints/response-examples.json') as {
			// `unknown` because each example is Lark's raw JSON.
			examples: Record<string, unknown>;
		};
		const examples = Object.entries(documented.examples);
		expect(examples).toHaveLength(619);
		const failed = examples
			.filter(([id, data]) => !getLarkOutputSchema(id).safeParse(data).success)
			.map(([id]) => id);
		expect(failed).toEqual([]);
		// The rest answer a file or document no example.
		expect(ids.filter((id) => !(id in documented.examples))).toHaveLength(91);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = larkOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					larkEndpointMeta[o.id as keyof typeof larkEndpointMeta].riskLevel !==
					'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	/**
	 * The ratings that matter, one by one (Y23): reads of private data stay
	 * reads; anything that hands out a working link or a standing password,
	 * changes who can see or edit something, or puts content in front of
	 * other people asks first.
	 */
	const PINNED: Record<string, 'read' | 'write' | 'destructive'> = {
		'messages.list': 'read',
		'messages.get': 'read',
		'files.download': 'read',
		'users.getMe': 'read',
		'events.list': 'read',
		'baseRecords.search': 'read',
		// A download link that works without signing in (Y54).
		'media.getDownloadUrls': 'destructive',
		'taskAttachments.get': 'destructive',
		'chats.getShareLink': 'destructive',
		'mailMessages.list': 'read',
		'mailMessages.get': 'read',
		'mailMessages.search': 'read',
		// Email that leaves the mailbox, and attachment links that work without signing in.
		'mailMessages.send': 'destructive',
		'mailDrafts.send': 'destructive',
		'mailMessages.getAttachmentUrls': 'destructive',
		'minutes.getMedia': 'destructive',
		'mailGroupManagers.deleteMany': 'destructive',
		'userMigrations.cancel': 'destructive',
		// Stream commands (start, finalize, cancel) change state: never resent as a query.
		'ai.transcribeStream': 'write',
		// A CalDAV password that works until it is revoked in the Lark client.
		'calendars.createCaldavConfig': 'destructive',
		// Who may see or edit (review 6, 2-3): sheet protection and deletes,
		// calendar visibility, tasklist members and ownership.
		'sheets.batchUpdate': 'destructive',
		'protectedRanges.create': 'destructive',
		'protectedRanges.updateMany': 'destructive',
		'protectedRanges.deleteMany': 'destructive',
		'calendars.create': 'destructive',
		'calendars.update': 'destructive',
		'tasklists.create': 'destructive',
		'tasklists.update': 'destructive',
		'tasklists.addMembers': 'destructive',
		// Shown to every member of the group (review 6, 6).
		'chatMenus.create': 'destructive',
		'chatMenus.updateItem': 'destructive',
		'chatTabs.create': 'destructive',
		'chatTabs.update': 'destructive',
		// Existing content in front of a folder's or space's members (review 6, 7).
		'files.move': 'destructive',
		'files.copy': 'destructive',
		'bases.copy': 'destructive',
		'wikiNodes.move': 'destructive',
		'wikiNodes.copy': 'destructive',
		'wikiNodes.create': 'destructive',
		// New content only: a write, and its description says why.
		'files.upload': 'write',
		'files.uploadFinish': 'write',
		'documents.create': 'write',
	};

	it.each(Object.entries(PINNED))('rates %s %s', (id, risk) => {
		expect(
			larkEndpointMeta[id as keyof typeof larkEndpointMeta].riskLevel,
		).toBe(risk);
	});

	it('says why an upload is a write while a copy asks first', () => {
		for (const id of ['files.upload', 'files.uploadFinish'] as const) {
			expect(larkEndpointMeta[id].description).toContain(
				'unlike a copy or move it exposes no existing Lark content',
			);
		}
		expect(
			larkEndpointMeta['calendars.createCaldavConfig'].description,
		).toContain(
			'until the user revokes it in the Lark client; the API has no route to revoke it',
		);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = larkOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					larkEndpointMeta[o.id as keyof typeof larkEndpointMeta].riskLevel ===
						'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'ai.detectLanguage',
			'ai.recognizeBusinessCard',
			'ai.recognizeInvoice',
			'ai.recognizeJpDrivingLicense',
			'ai.recognizeText',
			'ai.transcribeFile',
			'ai.translate',
			'approvalInstances.preview',
			'approvalInstances.search',
			'approvalInstances.searchCc',
			'approvalTasks.search',
			'apps.checkVisibility',
			'attendanceApprovals.list',
			'attendanceCorrections.list',
			'attendanceCorrections.listAllowed',
			'attendanceGroups.search',
			'attendanceRecords.list',
			'attendanceResults.list',
			'attendanceSchedules.list',
			'attendanceShifts.find',
			'attendanceStats.getView',
			'attendanceStats.listFields',
			'attendanceStats.query',
			'auditLogs.listApiCalls',
			'baseRecords.getMany',
			'baseRecords.search',
			'calendars.getPrimary',
			'calendars.search',
			'comments.getMany',
			'departments.search',
			'directoryDepartments.filter',
			'directoryDepartments.getMany',
			'directoryDepartments.search',
			'directoryEmployees.filter',
			'directoryEmployees.getMany',
			'directoryEmployees.search',
			'documents.convertToBlocks',
			'documents.search',
			'events.search',
			'externalApprovals.checkInstances',
			'files.getMetas',
			'freebusy.list',
			'mailMessages.getMany',
			'mailMessages.search',
			'mailboxes.queryAddresses',
			'mailboxes.searchRecipients',
			'roomLevels.getMany',
			'rooms.getMany',
			'rooms.search',
			'search.docs',
			'search.messages',
			'sheets.find',
			'tasklists.search',
			'tasks.search',
			'userMigrations.search',
			'users.findIds',
			'workplaceAccess.search',
			'workplaceAccess.searchBlocks',
			'workplaceAccess.searchCustom',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					larkEndpointMeta[id as keyof typeof larkEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

// `unknown` because a fixture is free-form JSON built for one output path.
type Json = unknown;

/** `{ a: { b: [ value ] } }` for the path `a.b.[]`. */
function nested(path: string, value: Json): Json {
	return path
		.split('.')
		.filter(Boolean)
		.reverse()
		.reduce<Json>(
			(inner, part) => (part === '[]' ? [inner] : { [part]: inner }),
			value,
		);
}

/** The value at `a.b.[]` (first item of each list). */
function at(value: Json, path: string): Json {
	return path
		.split('.')
		.filter(Boolean)
		.reduce<Json>((node, part) => {
			if (part === '[]') return Array.isArray(node) ? node[0] : undefined;
			return typeof node === 'object' && node !== null
				? (node as Record<string, Json>)[part]
				: undefined;
		}, value);
}

const SIGNED =
	'https://internal-api-drive-stream.larksuite.com/space/api/box/stream/download/authcode/?code=ZDQ1NjY0Yjk2Mjc2';

describe('links and secrets in outputs (Y54, Y62)', () => {
	// Every route whose answer carries a link that works without signing in,
	// a meeting password or an escrow token: the field is dropped at run time,
	// even when the route's own schema doesn't list it.
	it.each([
		['baseForms.get', 'form', 'shared_url'],
		['baseForms.update', 'form', 'shared_url'],
		['baseRecords.create', 'record', 'shared_url'],
		['baseRecords.createMany', 'records.[]', 'shared_url'],
		['baseRecords.get', 'record', 'shared_url'],
		['baseRecords.getMany', 'records.[]', 'shared_url'],
		['baseRecords.list', 'items.[]', 'shared_url'],
		['baseRecords.search', 'items.[]', 'shared_url'],
		['baseRecords.update', 'record', 'shared_url'],
		['baseRecords.updateMany', 'records.[]', 'shared_url'],
		['events.create', 'event.vchat.meeting_settings', 'password'],
		['events.get', 'event.vchat.meeting_settings', 'password'],
		['events.update', 'event.vchat.meeting_settings', 'password'],
		['externalApprovals.syncInstance', 'data', 'trusteeship_url_token'],
		['mailboxes.listSignatures', 'signatures.[].images.[]', 'download_url'],
		['okrProgress.create', 'content.blocks.[].gallery.imageList.[]', 'src'],
		['okrProgress.get', 'content.blocks.[].gallery.imageList.[]', 'src'],
		['okrProgress.update', 'content.blocks.[].gallery.imageList.[]', 'src'],
		['taskAttachments.list', 'items.[]', 'url'],
		['taskAttachments.upload', 'items.[]', 'url'],
		['tasks.addMembers', 'task.attachments.[]', 'url'],
		['tasks.addReminders', 'task.attachments.[]', 'url'],
		['tasks.addTasklist', 'task.attachments.[]', 'url'],
		['tasks.create', 'task.attachments.[]', 'url'],
		['tasks.createSubtask', 'subtask.attachments.[]', 'url'],
		['tasks.get', 'task.attachments.[]', 'url'],
		['tasks.list', 'items.[].attachments.[]', 'url'],
		['tasks.listRelated', 'items.[].attachments.[]', 'url'],
		['tasks.listRelated', 'items.[].attachment_deliveries.[]', 'url'],
		['tasks.listSubtasks', 'items.[].attachments.[]', 'url'],
		['tasks.removeMembers', 'task.attachments.[]', 'url'],
		['tasks.removeReminders', 'task.attachments.[]', 'url'],
		['tasks.removeTasklist', 'task.attachments.[]', 'url'],
		['tasks.update', 'task.attachments.[]', 'url'],
	])('%s drops %s.%s', (id, path, field) => {
		const parsed = getLarkOutputSchema(id).parse(
			nested(path, { guid: 'f860de3e-6881', [field]: SIGNED }),
		);
		const object = at(parsed, path) as Record<string, Json>;
		expect(object.guid).toBe('f860de3e-6881');
		expect(object).not.toHaveProperty(field);
		expect(JSON.stringify(parsed)).not.toContain(SIGNED);
	});

	it.each([
		['media.getDownloadUrls', 'tmp_download_urls.[]', 'tmp_download_url'],
		['taskAttachments.get', 'attachment', 'url'],
	])(
		'%s returns its link (the way to get one) and is rated destructive',
		(id, path, field) => {
			const parsed = getLarkOutputSchema(id).parse(
				nested(path, { file_token: 'boxcnTDqPaRA6Jb', [field]: SIGNED }),
			);
			expect((at(parsed, path) as Record<string, Json>)[field]).toBe(SIGNED);
			expect(
				larkEndpointMeta[id as keyof typeof larkEndpointMeta].riskLevel,
			).toBe('destructive');
		},
	);

	it('returns a share link only from chats.getShareLink, rated destructive', () => {
		expect(larkEndpointMeta['chats.getShareLink'].riskLevel).toBe(
			'destructive',
		);
	});

	/**
	 * Output fields whose name reads like a secret (the Y27 list: password,
	 * passcode, secret, credential, otp, pin, signature, and names ending in
	 * key or token, matched on whole name segments, Y78). Lark names its object
	 * ids `*_token` and `*_key`, so each is listed here with what it is.
	 */
	const SAFE: Record<string, string> = {
		app_token: 'Base id',
		avatar_key: 'image id',
		blockToken: 'Sheets block id',
		client_token: "the caller's own idempotency id, echoed",
		doc_token: 'document id',
		docs_token: 'document id',
		file_key: 'message file id',
		file_token: 'Drive file id',
		float_image_token: 'Sheets float image id',
		folder_token: 'Drive folder id',
		icon_key: 'image id',
		image_key: 'image id',
		index_key: 'question index of an event attendee form',
		key: 'a form field, mention or Jira issue key',
		license_plan_key: 'license plan id',
		next_page_token: 'page cursor',
		media_cover_image_key: 'Moments video cover image id',
		media_file_token: 'Moments media file id',
		node_key: 'approval node id',
		node_token: 'Wiki node id',
		obj_token: 'Wiki document id',
		option_key: 'question option id',
		origin_node_token: 'Wiki node id',
		page_token: 'page cursor',
		parent_node_token: 'Wiki node id',
		parent_token: 'Drive folder id',
		pin: 'a pinned message',
		api_key: 'the Lark API an audit log entry names',
		face_key: 'attendance face photo file id',
		field_key: 'custom field id',
		fileToken: 'OKR progress image id',
		i18n_key: "language code of an app's name and description",
		reply_signature_id: 'email signature id used on replies',
		require_signature: 'whether an approval asks for a handwritten signature',
		send_mail_signature_id: 'email signature id used on new mail',
		signature_device: 'whether an email signature is for PC or mobile',
		signature_type:
			"whether an email signature is the user's own or the company's",
		spreadsheetToken: 'spreadsheet id',
		spreadsheet_token: 'spreadsheet id',
		sync_token: 'calendar sync cursor',
		target_token: 'Drive shortcut target id',
		tenant_key: 'organization id',
		token: 'Drive, Docs or block object id',
		wiki_token: 'Wiki node id',
	};
	const SECRET_NAME =
		/(^|_)(password|passwd|passcode|secret|credentials?|otp|pins?|signature)(_|$)|(key|token|secret)$/i;

	function segmentsName(name: string): string {
		return name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
	}

	it('returns no secret-looking field but object ids and the CalDAV password (Y27)', () => {
		const found = new Map<string, Set<string>>();
		// `unknown` because the walk goes through raw JSON Schema.
		const visit = (node: unknown, id: string, seen: Set<string>) => {
			if (typeof node !== 'object' || node === null) return;
			const schema = node as Record<string, unknown>;
			if (typeof schema.$ref === 'string') {
				if (seen.has(schema.$ref)) return;
				visit(
					larkDefinitions[schema.$ref],
					id,
					new Set([...seen, schema.$ref]),
				);
				return;
			}
			const properties = (schema.properties ?? {}) as Record<string, unknown>;
			for (const [name, inner] of Object.entries(properties)) {
				if (SECRET_NAME.test(segmentsName(name))) {
					found.set(name, (found.get(name) ?? new Set()).add(id));
				}
				visit(inner, id, seen);
			}
			for (const key of ['items', 'additionalProperties']) {
				visit(schema[key], id, seen);
			}
			for (const key of ['allOf', 'anyOf', 'oneOf']) {
				for (const inner of (schema[key] as unknown[] | undefined) ?? []) {
					visit(inner, id, seen);
				}
			}
		};
		for (const operation of larkOperations) {
			visit(operation.output, operation.id, new Set());
		}
		const unexplained = [...found.keys()].filter(
			(name) => name !== 'password' && !Object.hasOwn(SAFE, name),
		);
		expect(unexplained).toEqual([]);
		// The CalDAV password is what calendars.createCaldavConfig is for.
		expect([...(found.get('password') ?? [])]).toEqual([
			'calendars.createCaldavConfig',
		]);
		expect(larkEndpointMeta['calendars.createCaldavConfig'].riskLevel).toBe(
			'destructive',
		);
		// Every listed name still occurs, so the list stays honest.
		expect(Object.keys(SAFE).filter((name) => !found.has(name))).toEqual([]);
	});
});

/** The input schema node at a dotted path (`members[].role`), through references. */
// `unknown` because the manifest's JSON Schema nodes are free-form.
function inputNode(id: string, path: string): Record<string, unknown> {
	const operation = larkOperations.find((o) => o.id === id);
	// `unknown` because each step is narrowed below.
	const resolve = (node: unknown): Record<string, unknown> => {
		let current = node as Record<string, unknown> | undefined;
		for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
			current = larkDefinitions[current.$ref] as Record<string, unknown>;
		}
		return current ?? {};
	};
	let node = resolve(operation?.input);
	for (const part of path.split('.')) {
		const list = part.endsWith('[]');
		const name = list ? part.slice(0, -2) : part;
		node = resolve((node.properties as Record<string, unknown>)?.[name]);
		if (list) node = resolve(node.items);
	}
	return node;
}

describe('values Lark lists only in prose are enums (Y17)', () => {
	it.each([
		[
			'sheets.batchUpdate',
			'requests[].updateSheet.properties.protect.lock',
			['LOCK', 'UNLOCK'],
		],
		['dimensions.insert', 'inheritStyle', ['BEFORE', 'AFTER']],
		['taskSections.create', 'resource_type', ['tasklist', 'my_tasks']],
		['taskSections.list', 'resource_type', ['my_tasks', 'tasklist']],
		['tasks.addMembers', 'members[].role', ['assignee', 'follower']],
		['userGroups.addMember', 'member_type', ['user']],
		[
			'approvalInstances.preview',
			'user_id_type',
			['open_id', 'union_id', 'user_id'],
		],
		['protectedRanges.create', 'user_id_type', ['open_id', 'union_id']],
	])('%s %s', (id, path, values) => {
		expect(inputNode(id, path).enum).toEqual(values);
	});

	it('un-nests the freeze counts from `hidden` (review 6, 2)', () => {
		const properties = inputNode(
			'sheets.batchUpdate',
			'requests[].updateSheet.properties',
		).properties as Record<string, Record<string, unknown>>;
		expect(properties.hidden?.type).toBe('boolean');
		expect(properties.frozenRowCount?.type).toBe('integer');
		expect(properties.frozenColCount?.type).toBe('integer');
	});
});

describe('every documented request part can be sent (Y99)', () => {
	it('has no GET route with a request body, which fetch cannot send', () => {
		expect(
			larkOperations
				.filter((o) => o.method === 'GET' && o.request !== 'none')
				.map((o) => o.id),
		).toEqual([]);
	});
});

describe('bulk writes that act on whatever a pattern matches (Y92)', () => {
	it('rates sheets.replace destructive and refuses an empty find or range', () => {
		expect(larkEndpointMeta['sheets.replace'].riskLevel).toBe('destructive');
		const schema = getLarkInputSchema('sheets.replace');
		const valid = {
			spreadsheet_token: 'shtcngNygNfuqhxTBf588jwgWbJ',
			sheet_id: '0b12a3',
			find_condition: { range: '0b12a3!A1:C5' },
			find: 'Q3',
			replacement: 'Q4',
		};
		expect(schema.safeParse(valid).success).toBe(true);
		expect(schema.safeParse({ ...valid, find: '' }).success).toBe(false);
		expect(
			schema.safeParse({ ...valid, find_condition: { range: '' } }).success,
		).toBe(false);
	});
});

describe('uploads (Y59)', () => {
	it('requires a file on every multipart route, so no empty form is sent', () => {
		const uploads = larkOperations.filter((o) => o.request === 'multipart');
		expect(uploads.map((o) => o.id).sort()).toEqual([
			'ai.recognizeBusinessCard',
			'ai.recognizeInvoice',
			'ai.recognizeJpDrivingLicense',
			'attendanceFiles.upload',
			'badges.uploadImage',
			'files.upload',
			'files.uploadPart',
			'images.upload',
			'media.upload',
			'media.uploadPart',
			'messageFiles.upload',
			'okrProgress.uploadImage',
			'taskAttachments.upload',
		]);
		for (const operation of uploads) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				{ format?: string }
			>;
			const files = Object.entries(properties)
				.filter(([, field]) => field.format === 'binary')
				.map(([name]) => name);
			expect([operation.id, files.length > 0]).toEqual([operation.id, true]);
			for (const name of files) {
				expect([operation.id, operation.input.required]).toEqual([
					operation.id,
					expect.arrayContaining([name]),
				]);
			}
			const withoutFile = getLarkInputSchema(operation.id).safeParse({});
			expect(withoutFile.success).toBe(false);
		}
	});
});

describe('populated outputs (Y74)', () => {
	/**
	 * A value for every field of a JSON Schema, lists with one item and the
	 * first allowed value of an enum, so a schema that can't take a filled-in
	 * answer fails even where Lark's example is empty or missing.
	 */
	// `unknown` because the walk builds free-form JSON from raw JSON Schema.
	function populated(node: unknown, depth: number, seen: Set<string>): unknown {
		if (typeof node !== 'object' || node === null || depth > 12) return null;
		const schema = node as Record<string, unknown>;
		if (typeof schema.$ref === 'string') {
			if (seen.has(schema.$ref)) return null;
			return populated(
				larkDefinitions[schema.$ref],
				depth,
				new Set([...seen, schema.$ref]),
			);
		}
		if (Array.isArray(schema.enum) && schema.enum.length > 0) {
			return schema.enum[0];
		}
		for (const key of ['anyOf', 'oneOf']) {
			const options = schema[key] as unknown[] | undefined;
			if (options?.[0]) return populated(options[0], depth, seen);
		}
		switch (schema.type) {
			case 'object': {
				const properties = (schema.properties ?? {}) as Record<string, unknown>;
				return Object.fromEntries(
					Object.entries(properties).map(([name, inner]) => [
						name,
						populated(inner, depth + 1, seen),
					]),
				);
			}
			case 'array':
				return [populated(schema.items, depth + 1, seen)].filter(
					(item) => item !== null,
				);
			case 'integer':
			case 'number':
				return 2;
			case 'boolean':
				return true;
			case 'string':
				return 'lark-sample';
			default:
				return null;
		}
	}

	it('parses a filled-in answer for every JSON operation', () => {
		const json = larkOperations.filter((o) => o.response === 'json');
		expect(json.length).toBeGreaterThan(400);
		const failed: string[] = [];
		for (const operation of json) {
			const sample = populated(operation.output, 0, new Set());
			const parsed = getLarkOutputSchema(operation.id).safeParse(sample);
			if (!parsed.success) {
				failed.push(
					`${operation.id}: ${parsed.error.issues[0]?.path.join('.')} ${parsed.error.issues[0]?.message}`,
				);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('docx File Block', () => {
	it('is an object in documentBlocks.createDescendants, not a file upload', () => {
		const parsed = getLarkInputSchema(
			'documentBlocks.createDescendants',
		).safeParse({
			document_id: 'doxcnePuYufKa49ISjhD8Ih0ikh',
			block_id: 'doxcnePuYufKa49ISjhD8Ih0ikh',
			children_id: ['tmp_file_1'],
			descendants: [
				{
					block_id: 'tmp_file_1',
					block_type: 23,
					// The request takes only the view; Lark adds the token once a
					// file is uploaded into the block (media.upload, parent_type docx_file).
					file: { view_type: 1 },
				},
			],
		});
		expect(parsed.error?.issues ?? []).toEqual([]);
	});
});
