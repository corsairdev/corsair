import type { McpCaller } from 'corsair/http';
import type { StandInAnswer, StandInCall } from 'corsair/tests';
import { createMcpStandIn } from 'corsair/tests';
import {
	googleDriveEndpointMeta,
	googledrive,
	googledriveEndpointSchemas,
} from '../index';
import { remoteTools } from './coverage';
import { googledrivemcp } from './index';
import * as ops from './operations';
import { toolOrder, toolQuery } from './query';
import { tools } from './stand-in-tools';

const realFetch = globalThis.fetch;
afterEach(() => {
	globalThis.fetch = realFetch;
});

/** Google's Drive server; what a tool isn't given an answer for fails the test. */
function google(answers: Record<string, (call: StandInCall) => StandInAnswer>) {
	const server = createMcpStandIn(tools, (call) => {
		const answer = answers[call.tool];
		if (!answer) throw new Error(`Nothing prepared for ${call.tool}`);
		return answer(call);
	});
	globalThis.fetch = server.fetch;
	return server;
}
const ctx: McpCaller = { key: 'good-token' };
const failure = (p: Promise<unknown>) =>
	p.then(
		() => undefined,
		(e) => e,
	);
// Not UTF-8, so it can only come back as bytes.
const PDF = Buffer.from([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe]).toString(
	'base64',
);
const DOC = 'application/vnd.google-apps.document';
const SHEET = 'application/vnd.google-apps.spreadsheet';
const FILE = {
	id: 'f1',
	title: 'Q3 plan',
	mimeType: 'application/pdf',
	parentId: 'p1',
	fileSize: '1200',
	viewUrl: 'https://drive.google.com/f1',
	owner: 'ada@example.com',
	ownerName: 'Ada',
	appProperties: [
		{ name: 'status', value: 'ok', isPublic: true },
		{ name: 'mine', value: '1' },
	],
};

describe('googledrivemcp mirrors googledrive', () => {
	it('says for every operation what it becomes, and offers the ones Google has a tool for', () => {
		const plugin = googledrivemcp();
		expect(Object.keys(remoteTools.operations).sort()).toEqual(
			Object.keys(googleDriveEndpointMeta).sort(),
		);
		const covered = Object.keys(remoteTools.operations)
			.filter((op) => remoteTools.operations[op]?.tool)
			.sort();
		const offered = Object.entries(plugin.endpoints ?? {})
			.flatMap(([group, node]) =>
				Object.keys(node as object).map((op) => `${group}.${op}`),
			)
			.sort();
		expect(offered).toEqual(covered);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(covered);
		for (const op of covered as (keyof typeof googleDriveEndpointMeta)[]) {
			const meta: Record<string, { riskLevel?: string } | undefined> =
				plugin.endpointMeta ?? {};
			expect(meta[op]?.riskLevel).toBe(googleDriveEndpointMeta[op].riskLevel);
			expect(plugin.endpointSchemas?.[op]).toBe(googledriveEndpointSchemas[op]);
			for (const name of remoteTools.operations[op]?.tool?.split(', ') ?? [])
				expect(Object.keys(tools)).toContain(name);
		}
		expect(plugin.oauthConfig?.scopes).toEqual(
			googledrive().oauthConfig?.scopes,
		);
	});
});

describe('toolQuery', () => {
	it.each([
		["name contains 'budget'", "title contains 'budget'"],
		["name='x' and trashed=false", "title = 'x' and trashed = false"],
		[
			"'p1' in parents and not starred",
			"parentId = 'p1' and not starred = true",
		],
		[
			"('me' in owners or 'a@b.c' in writers)",
			"(owner = 'me' or 'a@b.c' in writers)",
		],
		[
			"sharedWithMe and name != 'O\\'Neil'",
			"sharedWithMe = true and title != 'O\\'Neil'",
		],
		// The words inside quotes are the person's, not terms.
		[
			"fullText contains 'name in parents'",
			"fullText contains 'name in parents'",
		],
		[
			"modifiedTime > '2026-01-01T00:00:00'",
			"modifiedTime > '2026-01-01T00:00:00'",
		],
		[
			"properties has { key='a' and value='}' }",
			"properties has { key='a' and value='}' }",
		],
	])('turns %s into %s', (q, expected) => {
		expect(toolQuery(q)).toBe(expected);
	});

	it.each([
		"shortcutDetails.targetId = 'x'",
		"'p1' in collections",
		"name contains 'open",
		'name contains budget',
		"trashed = 'false'",
	])('has no answer for %s', (q) => {
		expect(toolQuery(q)).toBeNull();
	});

	it('reads a long query without going back over it', () => {
		const q = Array.from({ length: 20_000 }, () => "name = 'a'").join(' or ');
		const started = Date.now();
		expect(toolQuery(`${q} or '`)).toBeNull();
		expect(toolQuery(` ${q}${' '.repeat(80_000)}`)).toHaveLength(
			q.length + 20_000,
		);
		expect(Date.now() - started).toBeLessThan(1000);
	});

	it('sorts the way the caller meant: upwards unless told otherwise', () => {
		expect(toolOrder('modifiedTime')).toBe('modifiedTime asc');
		expect(toolOrder('viewedByMeTime desc')).toBe('viewedByMeTime desc');
		expect(toolOrder('name')).toBeNull();
		expect(toolOrder('modifiedTime desc,name')).toBeNull();
	});
});

describe('finding', () => {
	it('returns the fields asked for, under the Drive API’s names', async () => {
		const server = google({
			search_files: () => ({ result: { files: [FILE], nextPageToken: 'g2' } }),
		});
		await expect(
			ops.filesList(ctx, {
				q: "name contains 'plan'",
				orderBy: 'modifiedTime desc',
				pageSize: 1000,
				pageToken: 'mcp.g1',
				fields:
					'nextPageToken,files(id,name,size,parents,owners(emailAddress),webViewLink,properties,appProperties)',
			}),
		).resolves.toEqual({
			files: [
				{
					id: 'f1',
					name: 'Q3 plan',
					size: '1200',
					parents: ['p1'],
					owners: [{ displayName: 'Ada', emailAddress: 'ada@example.com' }],
					webViewLink: 'https://drive.google.com/f1',
					properties: { status: 'ok' },
					appProperties: { mine: '1' },
				},
			],
			nextPageToken: 'mcp.g2',
		});
		expect(server.calls[0]?.args).toEqual({
			query: "title contains 'plan'",
			orderBy: 'modifiedTime desc',
			pageSize: 100,
			pageToken: 'g1',
			excludeContentSnippets: true,
			includeRichMetadata: true,
		});
	});

	it('returns what the Drive API returns when no fields are named', async () => {
		google({ search_files: () => ({ result: { files: [FILE] } }) });
		await expect(ops.searchFilesAndFolders(ctx, { q: '' })).resolves.toEqual({
			files: [
				{
					kind: 'drive#file',
					id: 'f1',
					name: 'Q3 plan',
					mimeType: 'application/pdf',
				},
			],
		});
	});

	it('leaves shared drives out unless they are asked for', async () => {
		const files = [FILE, { ...FILE, id: 'f2', sharedDriveId: 'd1' }];
		const server = google({ search_files: () => ({ result: { files } }) });
		const ids = async (input: Parameters<typeof ops.filesList>[1]) =>
			(await ops.filesList(ctx, input)).files?.map((f) => f.id);
		expect(await ids({})).toEqual(['f1']);
		expect(await ids({ includeItemsFromAllDrives: true })).toEqual([
			'f1',
			'f2',
		]);
		expect(await ids({ driveId: 'd1', q: 'starred or trashed' })).toContain(
			'f2',
		);
		expect(server.calls.at(-1)?.args.query).toBe(
			"(starred = true or trashed = true) and 'd1' in ancestors",
		);
	});

	it('lists folders only', async () => {
		const server = google({ search_files: () => ({ result: {} }) });
		await ops.foldersList(ctx, { q: "name = 'a' or name = 'b'" });
		expect(server.calls[0]?.args.query).toBe(
			"mimeType = 'application/vnd.google-apps.folder' and (title = 'a' or title = 'b')",
		);
	});

	it('reads who has access with a second call, only when asked', async () => {
		const server = google({
			get_file_metadata: () => ({ result: FILE }),
			get_file_permissions: () => ({
				result: { permissions: [{ id: '1', type: 'user', role: 'owner' }] },
			}),
		});
		await ops.filesGet(ctx, { fileId: 'f1' });
		expect(server.calls).toHaveLength(1);
		await expect(
			ops.filesGet(ctx, { fileId: 'f1', fields: 'id,permissions(role,type)' }),
		).resolves.toEqual({
			id: 'f1',
			permissions: [{ id: '1', type: 'user', role: 'owner' }],
		});
	});
});

describe('creating and changing', () => {
	it('keeps text as it is unless a Google type is asked for', async () => {
		const server = google({ create_file: () => ({ result: FILE }) });
		await ops.filesCreateFromText(ctx, {
			name: 'a.csv',
			content: 'a,b',
			mimeType: 'text/csv',
			parents: ['p1'],
		});
		await ops.filesCreateFromText(ctx, {
			name: 'A',
			content: 'a,b',
			mimeType: SHEET,
		});
		expect(server.calls.map((c) => c.args)).toEqual([
			{
				title: 'a.csv',
				parentId: 'p1',
				textContent: 'a,b',
				contentMimeType: 'text/csv',
				disableConversionToGoogleType: true,
			},
			{
				title: 'A',
				textContent: 'a,b',
				contentMimeType: 'text/csv',
				disableConversionToGoogleType: false,
			},
		]);
	});

	it('uploads a file’s bytes', async () => {
		const server = google({ create_file: () => ({ result: FILE }) });
		const base64 = Buffer.from([0, 255, 128]).toString('base64');
		await ops.filesUpload(ctx, {
			file: { base64, filename: 'x.bin', contentType: 'application/x-bin' },
		});
		expect(server.calls[0]?.args).toMatchObject({
			title: 'x.bin',
			base64Content: base64,
			contentMimeType: 'application/x-bin',
			disableConversionToGoogleType: true,
		});
	});

	it('turns a file into the Google type that fits it, and into no other', async () => {
		const server = google({ create_file: () => ({ result: FILE }) });
		const upload = (contentType: string, mimeType: string) =>
			ops.filesUpload(ctx, {
				mimeType,
				file: { base64: 'eA==', filename: 'x', contentType },
			});
		await upload('text/csv', SHEET);
		expect(server.calls[0]?.args).toMatchObject({
			contentMimeType: 'text/csv',
			disableConversionToGoogleType: false,
		});
		await expect(failure(upload('text/csv', DOC))).resolves.toMatchObject({
			name: 'NotCoveredError',
		});
		expect(server.calls).toHaveLength(1);
	});

	it('changes details, content and trash each with its own tool', async () => {
		const server = google({
			get_file_metadata: () => ({
				result: { ...FILE, mimeType: 'text/markdown' },
			}),
			update_file: () => ({ result: FILE }),
			upload_file_revision: () => ({ result: {} }),
			trash_file: () => ({ result: {} }),
		});
		await ops.filesUpdate(ctx, {
			fileId: 'f1',
			name: 'New',
			addParents: 'p2',
			properties: { a: '1' },
		});
		await ops.filesUpdate(ctx, { fileId: 'f1', content: '# Hi' });
		await expect(
			ops.filesUpdate(ctx, { fileId: 'f1', trashed: true }),
		).resolves.toEqual({ id: 'f1' });
		expect(server.calls).toEqual([
			{
				tool: 'update_file',
				args: {
					fileId: 'f1',
					title: 'New',
					parentId: 'p2',
					upsertAppProperties: [{ name: 'a', value: '1', isPublic: true }],
				},
			},
			expect.objectContaining({ tool: 'get_file_metadata' }),
			{
				tool: 'upload_file_revision',
				args: {
					fileId: 'f1',
					textContent: '# Hi',
					contentMimeType: 'text/markdown',
				},
			},
			{ tool: 'trash_file', args: { fileId: 'f1' } },
		]);
	});

	it('refuses new content for a Google Doc before it writes', async () => {
		const server = google({
			get_file_metadata: () => ({ result: { ...FILE, mimeType: DOC } }),
		});
		await expect(
			failure(ops.filesUpdate(ctx, { fileId: 'f1', content: 'x' })),
		).resolves.toMatchObject({ name: 'NotCoveredError' });
		expect(server.calls).toHaveLength(1);
	});
});

describe('content', () => {
	it('downloads a file as the normal plugin does, and refuses a Google file with the same advice', async () => {
		google({
			get_file_metadata: (c) => ({
				result: c.args.fileId === 'doc' ? { ...FILE, mimeType: DOC } : FILE,
			}),
			download_file_content: () => ({
				result: {
					mimeType: 'application/pdf',
					content: PDF,
				},
			}),
		});
		await expect(
			ops.filesDownload(ctx, { fileId: 'f1' }),
		).resolves.toMatchObject({
			filename: 'Q3 plan',
			contentType: 'application/pdf',
			contentBase64: PDF,
		});
		await expect(ops.filesDownload(ctx, { fileId: 'doc' })).rejects.toThrow(
			/Use files\.export/,
		);
	});

	it('finishes when Google asks about both of its calls', async () => {
		const ask = { message: '', question: 'Allow?' };
		const server = google({
			get_file_metadata: () => ({
				ask,
				result: { ...FILE, mimeType: 'text/plain' },
			}),
			download_file_content: () => ({
				ask,
				result: { content: Buffer.from('hello').toString('base64') },
			}),
		});
		const approvalAnswers: NonNullable<McpCaller['approvalAnswers']> = [];
		const download = () =>
			ops.filesDownload({ ...ctx, approvalAnswers }, { fileId: 'f1' });
		for (let i = 0; i < 2; i++) {
			const { request } = await failure(download());
			approvalAnswers.push({ choice: 'ALLOW_ONCE', resume: request.resume });
		}
		await expect(download()).resolves.toMatchObject({ text: 'hello' });
		expect(server.calls.map((c) => c.tool)).toEqual([
			'get_file_metadata',
			'get_file_metadata',
			'download_file_content',
			'get_file_metadata',
			'download_file_content',
		]);
	});

	it('exports a Doc as Markdown and names the file so', async () => {
		const server = google({
			get_file_metadata: () => ({ result: { ...FILE, mimeType: DOC } }),
			download_file_content: () => ({
				result: { content: Buffer.from('# Plan').toString('base64') },
			}),
		});
		await expect(ops.filesExport(ctx, { fileId: 'f1' })).resolves.toMatchObject(
			{
				filename: 'Q3 plan.md',
				text: '# Plan',
			},
		);
		expect(server.calls[1]?.args.exportMimeType).toBe('text/markdown');
	});

	it('reads a Doc’s text', async () => {
		google({
			get_file_metadata: () => ({ result: { ...FILE, mimeType: DOC } }),
			read_file_content: () => ({ result: { fileContent: 'Plan' } }),
		});
		await expect(ops.filesExportText(ctx, { fileId: 'f1' })).resolves.toEqual({
			id: 'f1',
			name: 'Q3 plan',
			mimeType: DOC,
			webViewLink: 'https://drive.google.com/f1',
			text: 'Plan',
		});
	});
});

describe('sharing', () => {
	it('waits for the person, then returns the permission it made', async () => {
		const server = google({
			share_file: () => ({
				ask: { message: 'Share', question: 'Allow?' },
				result: {},
			}),
			get_file_permissions: () => ({
				result: {
					permissions: [
						{
							id: '1',
							type: 'user',
							role: 'owner',
							emailAddress: 'ada@example.com',
						},
						{
							id: '2',
							type: 'user',
							role: 'reader',
							emailAddress: 'dana@example.com',
						},
					],
				},
			}),
		});
		const input = {
			fileId: 'f1',
			type: 'user' as const,
			role: 'reader' as const,
			emailAddress: 'Dana@example.com',
		};
		const held = await failure(ops.filesShare(ctx, input));
		expect(held.name).toBe('ProviderApprovalRequiredError');
		await expect(
			ops.filesShare(
				{
					...ctx,
					approvalAnswers: [
						{ choice: 'ALLOW_ONCE', resume: held.request.resume },
					],
				},
				input,
			),
		).resolves.toMatchObject({ id: '2', role: 'reader' });
		expect(server.calls.filter((c) => c.choice)).toHaveLength(1);
	});

	it.each([
		['fails', () => ({ http: { status: 429 } })],
		[
			'waits for the person',
			() => ({ ask: { message: '', question: '?' }, result: {} }),
		],
	])(
		'has shared even when the look at who has access %s',
		async (_how, look) => {
			const server = google({
				share_file: () => ({ result: {} }),
				get_file_permissions: look,
			});
			await expect(
				ops.filesShare(ctx, {
					fileId: 'f1',
					type: 'user',
					role: 'reader',
					emailAddress: 'dana@example.com',
				}),
			).resolves.toEqual({
				type: 'user',
				role: 'reader',
				emailAddress: 'dana@example.com',
			});
			expect(server.calls.map((c) => c.tool)).toEqual([
				'share_file',
				'get_file_permissions',
			]);
		},
	);

	it('shares by link', async () => {
		const server = google({
			share_file: () => ({ result: { shareableLink: 'https://x' } }),
			get_file_permissions: () => ({ result: {} }),
		});
		await expect(
			ops.foldersShare(ctx, { folderId: 'p1', type: 'anyone', role: 'reader' }),
		).resolves.toEqual({
			type: 'anyone',
			role: 'reader',
			id: 'anyoneWithLink',
		});
		expect(server.calls[0]?.args).toEqual({
			fileId: 'p1',
			role: 'reader',
			permissionId: 'anyoneWithLink',
		});
	});
});

it('lists shared drives', async () => {
	google({
		list_shared_drives: () => ({
			result: {
				sharedDrives: [
					{ id: 'd1', name: 'Team', createTime: '2026-01-01T00:00:00Z' },
				],
			},
		}),
	});
	await expect(
		ops.sharedDrivesList(ctx, { q: "name contains 'Te'" }),
	).resolves.toEqual({
		drives: [{ id: 'd1', name: 'Team', createdTime: '2026-01-01T00:00:00Z' }],
	});
});

describe('covers', () => {
	it.each([
		['files.delete', { fileId: 'f1' }],
		['storage.getQuota', {}],
		['files.list', { fields: 'files(id,md5Checksum)' }],
		['files.list', { fields: 'files(id,permissions)' }],
		['files.list', { fields: 'files(owners(photoLink))' }],
		['files.list', { fields: '*' }],
		['files.list', { fields: 'files' }],
		['files.list', { fields: 'files(id' }],
		['files.list', { orderBy: 'name' }],
		['files.list', { spaces: 'appDataFolder' }],
		['files.list', { pageToken: '~!!~' }],
		['files.get', { fileId: 'f1', fields: 'id,thumbnailLink' }],
		['files.createFromText', { name: 'a', content: 'x', description: 'd' }],
		[
			'files.createFromText',
			{ name: 'a', content: 'a,b', mimeType: DOC, contentType: 'text/csv' },
		],
		['files.update', { fileId: 'f1', name: 'a', content: 'x' }],
		['files.update', { fileId: 'f1', trashed: false }],
		['files.move', { fileId: 'f1', removeParents: 'p1' }],
		['files.move', { fileId: 'f1', addParents: 'p1,p2' }],
		['files.share', { fileId: 'f1', type: 'domain', role: 'reader' }],
		[
			'files.share',
			{ fileId: 'f1', type: 'user', role: 'owner', emailAddress: 'a@b.c' },
		],
		[
			'files.share',
			{
				fileId: 'f1',
				role: 'reader',
				emailAddress: 'a@b.c',
				sendNotificationEmail: false,
			},
		],
		['sharedDrives.list', { q: 'hidden = true' }],
		['sharedDrives.list', { q: "name contains 'a' and hidden = true" }],
		['files.list', { fields: 'incompleteSearch,files(id)' }],
		['files.get', { fileId: 'f1', fields: 'permissions(domain)' }],
	])('leaves %s %j to the normal plugin', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toEqual(expect.any(String));
	});

	it.each([
		[
			'files.list',
			{ q: "name = 'x'", fields: 'nextPageToken, files(id, name)' },
		],
		['files.list', { fields: 'files/id,files/owners/emailAddress' }],
		['files.get', { fileId: 'f1', fields: 'id,permissions(role)' }],
		['sharedDrives.list', { q: "name='Team' or not (name contains 'x')" }],
		[
			'files.share',
			{
				fileId: 'f1',
				type: 'anyone',
				role: 'reader',
				sendNotificationEmail: false,
			},
		],
		[
			'files.createFromText',
			{
				name: 'a',
				content: '# x',
				mimeType: DOC,
				contentType: 'text/markdown',
			},
		],
		['files.move', { fileId: 'f1', addParents: 'p2', removeParents: 'p1' }],
		['files.share', { fileId: 'f1', type: 'anyone', role: 'reader' }],
	])('takes %s %j', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toBeNull();
	});
});
