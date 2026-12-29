import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubOutput } from './client';
import { jiradatacenterEndpoints } from './endpoints';
import type {
	JiraDatacenterContext,
	JiraDatacenterPluginOptions,
	jiradatacenterAuthConfig,
	jiradatacenterEndpointSchemas,
} from './index';
import { jiradatacenter } from './index';

const instance = 'https://jira.example.net/jira';
const pat = 'mock-jira-token';
const issue = {
	id: '10055',
	key: 'DEMO-15',
	fields: { summary: 'Example issue' },
};
const project = { id: '10000', key: 'DEMO', name: 'Sample' };
const user = { name: 'example-user', active: true };
const info = { version: '11.0.3', baseUrl: instance };
const comment = { id: '10100', body: 'Sample update' };
const worklog = { id: '10200', timeSpentSeconds: 1800 };
const list = { startAt: 0, maxResults: 1, total: 2 };
const issueArg = { issue: issue.key };
const commentArg = { ...issueArg, commentId: comment.id };
const worklogArg = { ...issueArg, worklogId: worklog.id };
const named = [{ id: '10001', name: 'Example' }];
function api(key = pat, baseUrl = instance) {
	return createCorsair({ plugins: [jiradatacenter({ key, baseUrl })] })
		.jiradatacenter.api;
}
type Api = ReturnType<typeof api>;
type Case = [
	keyof typeof jiradatacenterEndpointSchemas,
	(a: Api) => Promise<unknown>,
	string,
	string,
	unknown?,
	unknown?,
];
const cases: Case[] = [
	[
		'instance.getServerInfo',
		(a) => a.instance.getServerInfo({}),
		'GET',
		'/serverInfo',
		info,
	],
	[
		'instance.getCurrentUser',
		(a) => a.instance.getCurrentUser({}),
		'GET',
		'/myself',
		user,
	],
	[
		'projects.list',
		(a) => a.projects.list({ includeArchived: false }),
		'GET',
		'/project?includeArchived=false',
		[project],
	],
	[
		'projects.get',
		(a) => a.projects.get({ project: 'DEMO' }),
		'GET',
		'/project/DEMO',
		project,
	],
	[
		'projects.listComponents',
		(a) => a.projects.listComponents({ project: 'DEMO' }),
		'GET',
		'/project/DEMO/components',
		named,
	],
	[
		'projects.listVersions',
		(a) => a.projects.listVersions({ project: 'DEMO' }),
		'GET',
		'/project/DEMO/versions',
		named,
	],
	[
		'projects.listStatuses',
		(a) => a.projects.listStatuses({ project: 'DEMO' }),
		'GET',
		'/project/DEMO/statuses',
		[{ id: '10001', statuses: named }],
	],
	[
		'issues.get',
		(a) => a.issues.get({ ...issueArg, fields: ['summary', 'status'] }),
		'GET',
		'/issue/DEMO-15?fields=summary%2Cstatus',
		issue,
	],
	[
		'issues.search',
		(a) =>
			a.issues.search({ jql: 'project = DEMO', startAt: 0, maxResults: 1 }),
		'POST',
		'/search',
		{ ...list, issues: [issue] },
		{ jql: 'project = DEMO', startAt: 0, maxResults: 1 },
	],
	[
		'issues.getEditMetadata',
		(a) => a.issues.getEditMetadata(issueArg),
		'GET',
		'/issue/DEMO-15/editmeta',
		{ fields: {} },
	],
	[
		'issues.create',
		(a) =>
			a.issues.create({
				fields: {
					project: { key: 'DEMO' },
					issuetype: { id: '10001' },
					summary: 'Example issue',
					description: 'Wiki markup',
				},
			}),
		'POST',
		'/issue',
		issue,
		{
			fields: {
				project: { key: 'DEMO' },
				issuetype: { id: '10001' },
				summary: 'Example issue',
				description: 'Wiki markup',
			},
		},
	],
	[
		'issues.update',
		(a) =>
			a.issues.update({
				...issueArg,
				changes: { fields: { summary: 'Updated' } },
				notifyUsers: false,
			}),
		'PUT',
		'/issue/DEMO-15?notifyUsers=false',
		undefined,
		{ fields: { summary: 'Updated' } },
	],
	[
		'issues.delete',
		(a) => a.issues.delete({ ...issueArg, deleteSubtasks: false }),
		'DELETE',
		'/issue/DEMO-15?deleteSubtasks=false',
	],
	[
		'issues.assign',
		(a) => a.issues.assign({ ...issueArg, name: null }),
		'PUT',
		'/issue/DEMO-15/assignee',
		undefined,
		{ name: null },
	],
	[
		'issues.listTransitions',
		(a) =>
			a.issues.listTransitions({ ...issueArg, expand: 'transitions.fields' }),
		'GET',
		'/issue/DEMO-15/transitions?expand=transitions.fields',
		{ transitions: named },
	],
	[
		'issues.transition',
		(a) => a.issues.transition({ ...issueArg, transitionId: '31' }),
		'POST',
		'/issue/DEMO-15/transitions',
		undefined,
		{ transition: { id: '31' } },
	],
	[
		'comments.list',
		(a) => a.comments.list({ ...issueArg, startAt: 1 }),
		'GET',
		'/issue/DEMO-15/comment?startAt=1',
		{ ...list, startAt: 1, comments: [comment] },
	],
	[
		'comments.get',
		(a) => a.comments.get(commentArg),
		'GET',
		'/issue/DEMO-15/comment/10100',
		comment,
	],
	[
		'comments.create',
		(a) => a.comments.create({ ...issueArg, body: 'Sample update' }),
		'POST',
		'/issue/DEMO-15/comment',
		comment,
		{ body: 'Sample update' },
	],
	[
		'comments.update',
		(a) =>
			a.comments.update({
				...commentArg,
				body: 'Sample update',
				visibility: { type: 'role', value: 'Developers' },
			}),
		'PUT',
		'/issue/DEMO-15/comment/10100',
		comment,
		{
			body: 'Sample update',
			visibility: { type: 'role', value: 'Developers' },
		},
	],
	[
		'comments.delete',
		(a) => a.comments.delete(commentArg),
		'DELETE',
		'/issue/DEMO-15/comment/10100',
	],
	[
		'worklogs.list',
		(a) => a.worklogs.list(issueArg),
		'GET',
		'/issue/DEMO-15/worklog',
		{ ...list, worklogs: [worklog] },
	],
	[
		'worklogs.get',
		(a) => a.worklogs.get(worklogArg),
		'GET',
		'/issue/DEMO-15/worklog/10200',
		worklog,
	],
	[
		'worklogs.create',
		(a) =>
			a.worklogs.create({
				...issueArg,
				timeSpentSeconds: 1800,
				adjustEstimate: 'leave',
			}),
		'POST',
		'/issue/DEMO-15/worklog?adjustEstimate=leave',
		worklog,
		{ timeSpentSeconds: 1800 },
	],
	[
		'worklogs.delete',
		(a) => a.worklogs.delete(worklogArg),
		'DELETE',
		'/issue/DEMO-15/worklog/10200?adjustEstimate=leave',
	],
	[
		'metadata.listFields',
		(a) => a.metadata.listFields({}),
		'GET',
		'/field',
		named,
	],
	[
		'metadata.listIssueTypes',
		(a) => a.metadata.listIssueTypes({}),
		'GET',
		'/issuetype',
		named,
	],
	[
		'metadata.listPriorities',
		(a) => a.metadata.listPriorities({}),
		'GET',
		'/priority',
		named,
	],
	[
		'metadata.listStatuses',
		(a) => a.metadata.listStatuses({}),
		'GET',
		'/status',
		named,
	],
	[
		'metadata.listLinkTypes',
		(a) => a.metadata.listLinkTypes({}),
		'GET',
		'/issueLinkType',
		{ issueLinkTypes: named },
	],
	[
		'links.get',
		(a) => a.links.get({ linkId: '10003' }),
		'GET',
		'/issueLink/10003',
		{ id: '10003', type: { name: 'Blocks' } },
	],
	[
		'links.create',
		(a) =>
			a.links.create({
				inwardKey: 'DEMO-15',
				outwardKey: 'DEMO-16',
				type: 'Blocks',
			}),
		'POST',
		'/issueLink',
		undefined,
		{
			inwardIssue: { key: 'DEMO-15' },
			outwardIssue: { key: 'DEMO-16' },
			type: { name: 'Blocks' },
		},
	],
	[
		'links.delete',
		(a) => a.links.delete({ linkId: '10003' }),
		'DELETE',
		'/issueLink/10003',
	],
];

describe('Jira Data Center REST v2', () => {
	it.each(
		cases.map(([name, call, method, path, response, body]) => ({
			name,
			call,
			method,
			path,
			response,
			body,
		})),
	)(
		'$name reaches the documented wire contract',
		async ({ call, method, path, response, body }) => {
			const reply =
				response === undefined
					? new Response(null, { status: 204 })
					: Response.json(response);
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(reply);
			await expect(call(api())).resolves.toEqual(
				response ?? { ok: true, status: 204 },
			);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, options] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(instance + '/rest/api/2' + path);
			expect(options).toMatchObject({
				method,
				credentials: 'omit',
				redirect: 'error',
			});
			expect(new Headers(options?.headers).get('Authorization')).toBe(
				'Bearer ' + pat,
			);
			expect(
				options?.body === undefined
					? undefined
					: JSON.parse(String(options.body)),
			).toEqual(body);
		},
	);

	it.each([
		[
			'named',
			'tenant-pat',
			'https://secondary.example.net/jira/',
			'tenant-pat',
			'https://secondary.example.net/jira',
		],
		[
			'default',
			'stored-pat',
			'https://stored.example.net/jira',
			'stored-pat',
			'https://stored.example.net/jira',
		],
		['default', 'stored-pat', '', 'stored-pat', instance],
		['default', '', '', pat, instance],
	])(
		'resolves PAT and instance independently for %s (%s, %s)',
		async (tenantId, storedPat, storedUrl, expectedPat, expectedUrl) => {
			const plugin = jiradatacenter({ key: pat, baseUrl: instance });
			const ctx = {
				tenantId,
				options: plugin.options,
				keys: {
					get_api_key: async () => storedPat,
					get_base_url: async () => storedUrl,
				},
			} as unknown as JiraDatacenterContext;
			type KeyContext = KeyBuilderContext<
				JiraDatacenterPluginOptions,
				typeof jiradatacenterAuthConfig
			>;
			const build = plugin.keyBuilder as
				| ((context: KeyContext, source: 'endpoint') => Promise<string>)
				| undefined;
			const key = await build?.(ctx as unknown as KeyContext, 'endpoint');
			if (!key) throw new Error('Expected a PAT');
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(info));
			await expect(
				jiradatacenterEndpoints.instance.getServerInfo({ ...ctx, key }, {}),
			).resolves.toEqual(info);
			expect(String(fetcher.mock.calls[0]?.[0])).toBe(
				expectedUrl + '/rest/api/2/serverInfo',
			);
			expect(
				new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('Authorization'),
			).toBe('Bearer ' + expectedPat);
		},
	);

	it('keeps a named tenant without a URL away from the default instance', async () => {
		const ctx = {
			key: 'tenant-pat',
			tenantId: 'named',
			options: { baseUrl: instance },
			keys: { get_base_url: async () => '' },
		} as unknown as JiraDatacenterContext;
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(
			jiradatacenterEndpoints.instance.getServerInfo(ctx, {}),
		).rejects.toThrow('Configure the HTTPS base URL');
		expect(fetcher).not.toHaveBeenCalled();
	});

	it.each([
		'http://jira.example.net',
		'https://name:pass@jira.example.net',
		'garbage',
		'https://jira.example.net/?secret=sample',
	])('rejects an unsafe URL before fetch', async (url) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(api(pat, url).instance.getCurrentUser({})).rejects.toThrow(
			'HTTPS',
		);
		expect(fetcher).not.toHaveBeenCalled();
	});

	it.each(['...', '10200'])(
		'redacts a punctuation-only or numeric PAT and blank body echoes',
		async (key) => {
			const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						errorMessages: ['Rejected ' + key + ' for https://atlassian.com'],
					},
					{ status: 401 },
				),
			);
			await expect(
				api(key).issues.update({
					...issueArg,
					changes: { fields: { description: '' } },
				}),
			).rejects.toThrow(/Rejected \[REDACTED\]/);
			expect(fetcher).toHaveBeenCalledTimes(1);
		},
	);

	it('redacts numeric credentials in output while preserving unrelated numeric IDs', () => {
		expect(
			scrubOutput({ issueId: 70001, credentialEcho: 10200 }, ['10200']),
		).toEqual({ issueId: 70001, credentialEcho: '[REDACTED]' });
	});

	it('acknowledges an accepted write with an unexpected body without retrying', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('Accepted', { status: 202 }));
		await expect(
			api().comments.create({ ...issueArg, body: 'Sample update' }),
		).resolves.toMatchObject({
			ok: true,
			status: 202,
			responseVerified: false,
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

	it('rejects malformed successful reads with a safe message', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('Unreadable secret echo', { status: 200 }),
			);
		await expect(api().issues.get(issueArg)).rejects.toThrow(
			'documented schema',
		);
	});
});
