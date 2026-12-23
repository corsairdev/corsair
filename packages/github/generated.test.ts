import {
	githubGeneratedEndpointsNested as api,
	githubGeneratedEndpointMeta,
	githubGeneratedEndpointSchemas,
} from './endpoints/generated/catalog';
import type { GithubOperation } from './endpoints/manifest';
import {
	definition,
	githubOperation,
	githubOperationIds,
} from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import { encodeGithubPathValue } from './endpoints/operations';
import type { GithubContext } from './index';
import { github } from './index';

const ctx = { key: 'fixture-token', db: {} } as GithubContext;

type Call = { url: string; init: RequestInit };
let calls: Call[] = [];
let replies: Response[] = [];

function reply(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	const text =
		body === undefined
			? null
			: typeof body === 'string'
				? body
				: JSON.stringify(body);
	const type =
		typeof body === 'string' ? 'text/plain' : 'application/json; charset=utf-8';
	replies.push(
		new Response(text, {
			status,
			headers:
				body === undefined ? headers : { 'content-type': type, ...headers },
		}),
	);
}

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
		calls.push({ url: String(input), init: init ?? {} });
		const next = replies.shift();
		if (!next) throw new Error('No reply queued');
		return next;
	});
});

afterEach(() => jest.restoreAllMocks());

function header(call: Call | undefined, name: string): string | null {
	return new Headers(call?.init.headers).get(name);
}

describe('generated manifest', () => {
	it('has one entry per generated endpoint, with schemas and meta', () => {
		const nested = Object.entries(api).flatMap(([group, ops]) =>
			Object.keys(ops).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual([...githubOperationIds].sort());
		expect(Object.keys(githubGeneratedEndpointSchemas).sort()).toEqual(
			[...githubOperationIds].sort(),
		);
		expect(Object.keys(githubGeneratedEndpointMeta).sort()).toEqual(
			[...githubOperationIds].sort(),
		);
		expect(githubOperationIds.length).toBeGreaterThan(1100);
	});

	it('maps every path segment to a path field, and every field once', () => {
		for (const id of githubOperationIds) {
			const operation: GithubOperation = githubOperation(id);
			const segments = [...operation.path.matchAll(/{([^}]+)}/g)].map(
				(m) => m[1],
			);
			const pathFields = operation.fields
				.filter(([, location]) => location === 'path')
				.map(([, , wire]) => wire);
			expect(pathFields.sort()).toEqual(segments.sort());
			const inputs = operation.fields.map(([field]) => field);
			expect(new Set(inputs).size).toBe(inputs.length);
			expect(Object.keys(operation.input.properties ?? {}).sort()).toEqual(
				[...inputs].sort(),
			);
		}
	});

	it('builds every input and output schema and resolves every reference', () => {
		for (const id of githubOperationIds) {
			expect(() => inputSchema(id)).not.toThrow();
			expect(() => outputSchema(id)).not.toThrow();
		}
		expect(() => definition('pull-request')).not.toThrow();
		expect(() => githubOperation('nope.nope')).toThrow(
			'Unknown GitHub operation',
		);
	});

	it('marks deletes and merges destructive, gets read', () => {
		const meta = githubGeneratedEndpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta['pullRequests.merge']?.riskLevel).toBe('destructive');
		expect(meta['repositories.delete']?.riskLevel).toBe('destructive');
		expect(meta['pullRequests.listFiles']?.riskLevel).toBe('read');
		expect(meta['markdown.render']?.riskLevel).toBe('read');
		expect(meta['issues.addLabels']?.riskLevel).toBe('write');
	});

	it('keeps the hand-written operations next to the generated ones', () => {
		const plugin = github({ authType: 'api_key' });
		const endpoints = plugin.endpoints as unknown as Record<
			string,
			Record<string, unknown>
		>;
		expect(typeof endpoints.issues?.create).toBe('function');
		expect(typeof endpoints.issues?.addLabels).toBe('function');
		expect(typeof endpoints.pullRequests?.createReview).toBe('function');
		expect(typeof endpoints.pullRequests?.merge).toBe('function');
		expect(typeof endpoints.repositories?.getContent).toBe('function');
		expect(typeof endpoints.releases?.list).toBe('function');
		expect(typeof endpoints.actions?.reRunWorkflow).toBe('function');
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		expect(meta['issues.create']?.riskLevel).toBe('write');
		expect(meta['pullRequests.merge']?.riskLevel).toBe('destructive');
	});
});

describe('generated requests', () => {
	it('sends GitHub’s field names, the API version and the token', async () => {
		reply(200, { merged: true, sha: 'abc', message: 'Merged' });
		const result = await api.pullRequests.merge(ctx, {
			owner: 'acme',
			repo: 'app',
			pull_number: '42',
			merge_method: 'squash',
			commit_title: 'Ship it',
		});
		expect(result.merged).toBe(true);
		const [call] = calls;
		expect(call?.url).toBe(
			'https://api.github.com/repos/acme/app/pulls/42/merge',
		);
		expect(call?.init.method).toBe('PUT');
		expect(JSON.parse(String(call?.init.body))).toEqual({
			merge_method: 'squash',
			commit_title: 'Ship it',
		});
		expect(header(call, 'x-github-api-version')).toBe('2022-11-28');
		expect(header(call, 'accept')).toBe('application/vnd.github+json');
		expect(header(call, 'authorization')).toBe('Bearer fixture-token');
	});

	it('keeps slashes in refs and paths and encodes the rest', async () => {
		reply(200, { ref: 'refs/heads/feature/x', object: { sha: 'a' } });
		await api.git.getRef(ctx, {
			owner: 'acme',
			repo: 'app',
			ref: 'heads/feature/x#1',
		});
		expect(calls[0]?.url).toBe(
			'https://api.github.com/repos/acme/app/git/ref/heads/feature/x%231',
		);
		expect(encodeGithubPathValue('repo', 'a/b')).toBe('a%2Fb');
		expect(() => encodeGithubPathValue('path', 'docs/../../user')).toThrow(
			'Invalid GitHub path value',
		);
		expect(() => encodeGithubPathValue('owner', '')).toThrow('Empty');
	});

	it('sends query fields on reads', async () => {
		reply(200, []);
		await api.pullRequests.listFiles(ctx, {
			owner: 'acme',
			repo: 'app',
			pull_number: 7,
			per_page: 100,
			page: 2,
		});
		expect(calls[0]?.url).toBe(
			'https://api.github.com/repos/acme/app/pulls/7/files?per_page=100&page=2',
		);
		expect(calls[0]?.init.body).toBeUndefined();
	});

	it('sends a renamed body field under GitHub’s name', async () => {
		reply(204);
		await api.actions.updateRepoVariable(ctx, {
			owner: 'acme',
			repo: 'app',
			name: 'OLD',
			new_name: 'NEW',
			value: '1',
		});
		expect(calls[0]?.url).toBe(
			'https://api.github.com/repos/acme/app/actions/variables/OLD',
		);
		expect(JSON.parse(String(calls[0]?.init.body))).toEqual({
			name: 'NEW',
			value: '1',
		});
	});

	it('sends raw Markdown as text and returns the HTML as text', async () => {
		reply(200, '<h1>Hi</h1>');
		const result = await api.markdown.renderRaw(ctx, { text: '# Hi' });
		expect(result).toEqual({ text: '<h1>Hi</h1>' });
		expect(calls[0]?.init.body).toBe('# Hi');
		expect(header(calls[0], 'content-type')).toBe('text/plain');
	});

	it('uploads a release asset to the uploads host as raw bytes', async () => {
		reply(201, { id: 1, name: 'a.txt', state: 'uploaded' });
		await api.repositories.uploadReleaseAsset(ctx, {
			owner: 'acme',
			repo: 'app',
			release_id: 9,
			name: 'a.txt',
			file: { base64: 'aGk=', filename: 'a.txt', contentType: 'text/plain' },
		});
		expect(calls[0]?.url).toBe(
			'https://uploads.github.com/repos/acme/app/releases/9/assets?name=a.txt',
		);
		const body = calls[0]?.init.body as Blob;
		expect(await body.text()).toBe('hi');
		expect(header(calls[0], 'content-type')).toBe('text/plain');
	});

	it('answers a 204/404 check with true or false and passes other errors', async () => {
		reply(204);
		reply(404, { message: 'Not Found' });
		reply(500, { message: 'Boom' });
		const input = { owner: 'acme', repo: 'app', pull_number: 1 };
		expect(await api.pullRequests.checkIfMerged(ctx, input)).toEqual({
			result: true,
		});
		expect(await api.pullRequests.checkIfMerged(ctx, input)).toEqual({
			result: false,
		});
		await expect(api.pullRequests.checkIfMerged(ctx, input)).rejects.toThrow(
			'GitHub 500',
		);
	});

	it('returns a download as a file', async () => {
		replies.push(
			new Response(new Uint8Array([1, 2, 3]), {
				status: 200,
				headers: { 'content-type': 'application/zip' },
			}),
		);
		const file = await api.actions.downloadArtifact(ctx, {
			owner: 'acme',
			repo: 'app',
			artifact_id: 3,
			archive_format: 'zip',
		});
		expect(file.byteLength).toBe(3);
		expect(file.contentType).toBe('application/zip');
	});

	it('returns nothing for a 204', async () => {
		reply(204);
		const result = await api.issues.removeAllLabels(ctx, {
			owner: 'acme',
			repo: 'app',
			issue_number: 1,
		});
		expect(result).toBeUndefined();
	});

	it('keeps GitHub’s reason in the error and drops echoed values', async () => {
		reply(422, {
			message: 'Validation Failed',
			errors: [
				{
					resource: 'Label',
					code: 'invalid',
					field: 'name',
					value: 'secret@example.com',
				},
			],
		});
		const failure = api.issues.createLabel(ctx, {
			owner: 'acme',
			repo: 'app',
			name: 'secret@example.com',
		});
		await expect(failure).rejects.toThrow('GitHub 422');
		await failure.catch(
			(error: Error & { status?: number; body?: unknown }) => {
				expect(error.status).toBe(422);
				expect(error.message).toContain('Validation Failed');
				expect(JSON.stringify(error.body)).not.toContain('secret@example.com');
			},
		);
	});

	it('refreshes the token once after a 401', async () => {
		reply(401, { message: 'Bad credentials' });
		reply(200, { id: 1, name: 'bug' });
		const refresh = jest.fn(async () => 'fresh-token');
		const refreshing = { ...ctx, _refreshAuth: refresh } as GithubContext;
		await api.issues.getLabel(refreshing, {
			owner: 'acme',
			repo: 'app',
			name: 'bug',
		});
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(header(calls[1], 'authorization')).toBe('Bearer fresh-token');
	});

	it('refuses unknown fields and missing alternatives before sending', async () => {
		await expect(
			api.pullRequests.merge(ctx, {
				owner: 'acme',
				repo: 'app',
				pull_number: 1,
				pullNumber: 1,
			} as never),
		).rejects.toThrow('unknown field');
		await expect(
			api.pullRequests.requestReviewers(ctx, {
				owner: 'acme',
				repo: 'app',
				pull_number: 1,
			}),
		).rejects.toThrow('Give reviewers or team_reviewers');
		expect(calls).toHaveLength(0);
	});
});

describe('nested unknown fields', () => {
	it('counts them without naming the caller’s keys', async () => {
		const { describeIssues: describegithub } = await import(
			'./endpoints/operations'
		);
		const message = describegithub('x.y', [
			{
				code: 'unrecognized_keys',
				path: ['output'],
				keys: ['jane@example.com', 'other'],
				message: 'Unrecognized keys: "jane@example.com", "other"',
			},
		]);
		expect(message).toBe('output: 2 unknown fields');
	});
});
