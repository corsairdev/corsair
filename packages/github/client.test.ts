import { request } from 'corsair/http';
import { GithubAPIError, makeGithubRequest } from './client';

jest.mock('corsair/http', () => ({ request: jest.fn() }));

const mockRequest = request as unknown as jest.Mock;

// ENG-34: GitHub's REST API returns snake_case, but the plugin's response
// types and DB schemas are camelCase. Without conversion, camelCase field
// access (issue.htmlUrl, pr.createdAt) is undefined at runtime.
describe('makeGithubRequest response casing (ENG-34)', () => {
	beforeEach(() => mockRequest.mockReset());

	it('converts snake_case REST fields to camelCase, including nested objects', async () => {
		mockRequest.mockResolvedValueOnce({
			id: 1,
			node_id: 'I_abc',
			html_url: 'https://github.com/o/r/issues/1',
			created_at: '2026-01-01T00:00:00Z',
			user: { id: 2, login: 'octocat', avatar_url: 'https://a/2' },
		});

		const result = await makeGithubRequest<Record<string, unknown>>(
			'/repos/o/r/issues/1',
			'token',
		);

		expect(result.htmlUrl).toBe('https://github.com/o/r/issues/1');
		expect(result.nodeId).toBe('I_abc');
		expect(result.createdAt).toBe('2026-01-01T00:00:00Z');
		expect((result.user as Record<string, unknown>).avatarUrl).toBe(
			'https://a/2',
		);
		expect(result.html_url).toBeUndefined();
	});

	it('converts snake_case fields inside array (list) responses', async () => {
		mockRequest.mockResolvedValueOnce([
			{ id: 1, full_name: 'o/r', html_url: 'https://github.com/o/r' },
		]);

		const result = await makeGithubRequest<Record<string, unknown>[]>(
			'/user/repos',
			'token',
		);

		expect(result[0]!.fullName).toBe('o/r');
		expect(result[0]!.htmlUrl).toBe('https://github.com/o/r');
	});

	it('converts camelCase query params to snake_case for GitHub REST', async () => {
		mockRequest.mockResolvedValueOnce([]);

		await makeGithubRequest<unknown[]>('/repos/o/r/issues/comments', 'token', {
			query: { perPage: 100, page: 2, state: 'all' },
		});

		expect(mockRequest.mock.calls[0]?.[1]?.query).toEqual({
			per_page: 100,
			page: 2,
			state: 'all',
		});
	});

	it('camelCases search envelope fields and the nested pull_request marker', async () => {
		mockRequest.mockResolvedValueOnce({
			total_count: 1,
			incomplete_results: false,
			items: [
				{
					id: 10,
					html_url: 'https://github.com/o/r/issues/10',
					pull_request: {
						html_url: 'https://github.com/o/r/pull/10',
						merged_at: null,
					},
				},
			],
		});

		const result = await makeGithubRequest<Record<string, unknown>>(
			'/search/issues',
			'token',
		);

		expect(result.totalCount).toBe(1);
		expect(result.incompleteResults).toBe(false);
		const items = result.items as Record<string, unknown>[];
		const marker = items[0]!.pullRequest as Record<string, unknown>;
		expect(marker.htmlUrl).toBe('https://github.com/o/r/pull/10');
	});
});

describe('makeGithubRequest request body casing', () => {
	beforeEach(() => {
		mockRequest.mockReset();
		mockRequest.mockResolvedValue({});
	});

	it('converts release options while preserving existing snake_case keys', async () => {
		await makeGithubRequest('/repos/o/r/releases', 'token', {
			method: 'POST',
			body: {
				tag_name: 'v1.0.0',
				target_commitish: 'main',
				generateReleaseNotes: true,
				draft: false,
			},
		});

		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				method: 'POST',
				body: {
					tag_name: 'v1.0.0',
					target_commitish: 'main',
					generate_release_notes: true,
					draft: false,
				},
			}),
		);
	});

	it('converts review options and nested multiline comments without mutating input', async () => {
		const body = {
			commitId: 'abc123',
			event: 'COMMENT',
			comments: [
				{
					path: 'src/index.ts',
					body: 'Please check this range.',
					line: 12,
					side: 'RIGHT',
					startLine: 10,
					startSide: 'RIGHT',
				},
			],
		};
		const original = structuredClone(body);

		await makeGithubRequest('/repos/o/r/pulls/1/reviews', 'token', {
			method: 'POST',
			body,
		});

		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				body: {
					commit_id: 'abc123',
					event: 'COMMENT',
					comments: [
						{
							path: 'src/index.ts',
							body: 'Please check this range.',
							line: 12,
							side: 'RIGHT',
							start_line: 10,
							start_side: 'RIGHT',
						},
					],
				},
			}),
		);
		expect(body).toEqual(original);
	});

	it.each(['POST', 'PUT', 'PATCH'] as const)(
		'converts %s bodies and preserves false, zero, null, and arrays',
		async (method) => {
			await makeGithubRequest('/test', 'token', {
				method,
				body: {
					isEnabled: false,
					itemCount: 0,
					optionalValue: null,
					nestedItems: [{ displayName: 'KeepThisValue' }],
				},
			});

			expect(mockRequest).toHaveBeenCalledWith(
				expect.anything(),
				expect.objectContaining({
					method,
					body: {
						is_enabled: false,
						item_count: 0,
						optional_value: null,
						nested_items: [{ display_name: 'KeepThisValue' }],
					},
				}),
			);
		},
	);

	it('keeps an omitted write body undefined', async () => {
		await makeGithubRequest('/test', 'token', { method: 'POST' });

		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ body: undefined }),
		);
	});
});

// GitHub's reason for a refusal is in the body; the status text alone
// ("Forbidden") leaves the agent nothing to tell the person.
describe('makeGithubRequest error messages', () => {
	beforeEach(() => mockRequest.mockReset());

	/** What corsair/http's ApiError carries for a failed call. */
	function apiError(status: number, statusText: string, body: unknown) {
		return Object.assign(new Error(statusText), { status, statusText, body });
	}

	it("keeps GitHub's message and explains an app that can't reach the repository", async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(403, 'Forbidden', {
				message: 'Resource not accessible by integration',
				documentation_url:
					'https://docs.github.com/rest/issues/issues#create-an-issue',
				status: '403',
			}),
		);

		const error = await makeGithubRequest('/repos/o/r/issues', 'token', {
			method: 'POST',
			body: { title: 'Bug' },
		}).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(GithubAPIError);
		const githubError = error as GithubAPIError;
		expect(githubError.code).toBe(403);
		expect(githubError.message).toMatch(
			/^GitHub 403 Forbidden: Resource not accessible by integration\. /,
		);
		expect(githubError.message).toContain("isn't installed on the account");
		expect(githubError.documentationUrl).toBe(
			'https://docs.github.com/rest/issues/issues#create-an-issue',
		);
		// The fields a host reads to tell a provider's refusal from its own
		// failure, as on corsair/http's ApiError.
		expect(githubError.status).toBe(403);
		expect(githubError.statusText).toBe('Forbidden');
		expect(githubError.body).toMatchObject({
			message: 'Resource not accessible by integration',
		});
	});

	it('leaves status off an error that never reached GitHub', async () => {
		mockRequest.mockRejectedValueOnce(new Error('fetch failed'));

		const error = await makeGithubRequest('/user', 'token').catch(
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(GithubAPIError);
		expect('status' in (error as object)).toBe(false);
		expect((error as Error).message).toBe('fetch failed');
	});

	it('points a token without access at the token, not an app install', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(403, 'Forbidden', {
				message: 'Resource not accessible by personal access token',
			}),
		);

		const error = (await makeGithubRequest('/repos/o/r/issues', 'token', {
			method: 'POST',
		}).catch((caught: unknown) => caught)) as GithubAPIError;

		expect(error.message).toMatch(
			/^GitHub 403 Forbidden: Resource not accessible by personal access token\. The access token /,
		);
		expect(error.message).not.toContain('Installed GitHub Apps');
	});

	it('keeps the echoed input of a validation error out of the body', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(422, 'Unprocessable Entity', {
				message: 'Validation Failed',
				errors: [
					{
						resource: 'User',
						field: 'email',
						code: 'invalid',
						value: 'someone@example.com',
					},
				],
			}),
		);

		const error = (await makeGithubRequest('/user', 'token', {
			method: 'PATCH',
		}).catch((caught: unknown) => caught)) as GithubAPIError;

		expect(error.body).toEqual({
			message: 'Validation Failed',
			errors: [{ resource: 'User', field: 'email', code: 'invalid' }],
		});
		expect(JSON.stringify(error)).not.toContain('someone@example.com');
		expect(error.message).not.toContain('someone@example.com');
	});

	it('lists the field errors of a 422', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(422, 'Unprocessable Entity', {
				message: 'Validation Failed',
				errors: [
					{ resource: 'Issue', field: 'title', code: 'missing_field' },
					{ message: 'Label does not exist' },
				],
			}),
		);

		await expect(
			makeGithubRequest('/repos/o/r/issues', 'token', { method: 'POST' }),
		).rejects.toThrow(
			'GitHub 422 Unprocessable Entity: Validation Failed (title missing_field; Label does not exist)',
		);
	});

	it('adds no hint to an ordinary 403 such as a rate limit, and keeps Retry-After', async () => {
		mockRequest.mockRejectedValueOnce(
			Object.assign(
				apiError(403, 'Forbidden', { message: 'API rate limit exceeded' }),
				{ retryAfter: 60 },
			),
		);

		const error = (await makeGithubRequest('/user', 'token').catch(
			(caught: unknown) => caught,
		)) as GithubAPIError;

		expect(error.message).toBe('GitHub 403 Forbidden: API rate limit exceeded');
		expect(error.retryAfter).toBe(60);
	});

	it('falls back to the status text when the body says nothing', async () => {
		mockRequest.mockRejectedValueOnce(apiError(404, 'Not Found', undefined));

		await expect(makeGithubRequest('/user', 'token')).rejects.toThrow(
			/^GitHub 404 Not Found$/,
		);
	});

	it('explains a 404 on a repository the connection may not see', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(404, 'Not Found', { message: 'Not Found' }),
		);

		const error = (await makeGithubRequest('/repos/o/private-repo', 'token', {
			method: 'POST',
		}).catch((caught: unknown) => caught)) as GithubAPIError;

		expect(error.message).toMatch(
			/^GitHub 404 Not Found: Not Found\. GitHub answers 404 both when this doesn't exist and when it sits in a private repository/,
		);
		expect(error.status).toBe(404);
	});

	it('keeps input that GitHub quotes in its message out of the error', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(422, 'Unprocessable Entity', {
				message:
					'Invalid request.\n\nFor \'properties/milestone\', "someone@example.com" is not an integer.',
				errors: [
					"For 'properties/assignee', someone@example.com is not a string.",
				],
			}),
		);

		const error = (await makeGithubRequest('/repos/o/r/issues', 'token', {
			method: 'POST',
		}).catch((caught: unknown) => caught)) as GithubAPIError;

		expect(error.message).toContain(
			"For 'properties/milestone', <value> is not an integer.",
		);
		expect(error.message).toContain(
			"For 'properties/assignee', <value> is not a string.",
		);
		expect(JSON.stringify(error)).not.toContain('someone@example.com');
		expect(error.message).not.toContain('someone@example.com');
	});
});
