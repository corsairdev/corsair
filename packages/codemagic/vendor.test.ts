import { resolveCodemagicTarget } from './auth';
import manifest from './codemagic-manifest.json';
import { codemagicEndpointMeta } from './endpoints/catalog';
import {
	getCodemagicInputSchema,
	getCodemagicOutputSchema,
} from './endpoints/openapi-schema';
import { withoutArtifactUrls } from './endpoints/operations';
import type { CodemagicContext } from './index';
import { createCodemagicOperation } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from
// Codemagic's API docs (https://codemagic.io/api/v3/schema and
// https://docs.codemagic.io/rest-api/) and the 12-08 live check on a free
// personal account (ids replaced).

const KEY = 'Qm9ndXMtY29kZW1hZ2ljLXRva2VuLWZvci10ZXN0czE';
const V3 = 'https://codemagic.io/api/v3';
const LEGACY = 'https://api.codemagic.io';
const TEAM = '5f8a1c2e9b4d3a0012c7e5f1';
const APP = '6172cc7d57278d06d4e915f1';
const GROUP = '6581f4a2c7e3d90012b5a8e4';

const ctx = () =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as CodemagicContext;

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

/** The web app page codemagic.io answers for an API path it does not serve (live 12-08). */
const WEB_APP_PAGE =
	'<!doctype html>\n<html>\n    <head lang="en">\n        <meta charset="UTF-8" />\n        <title>Codemagic - CI/CD for Android, iOS, Flutter and React Native projects</title>';

afterEach(() => {
	jest.restoreAllMocks();
});

describe('authentication and hosts', () => {
	it('sends the token as x-auth-token, with no Authorization header, to the v3 API', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				data: {
					id: '5e9b2c7d4a1f3e0012d8c6b4',
					email: 'corsair-tests@inkboxmail.com',
					name: 'Corsair Plugin Test',
					avatar_url: null,
				},
			}),
		);
		const result = await createCodemagicOperation('user.get')(ctx(), {});
		expect(result).toEqual({
			data: {
				id: '5e9b2c7d4a1f3e0012d8c6b4',
				email: 'corsair-tests@inkboxmail.com',
				name: 'Corsair Plugin Test',
				avatar_url: null,
			},
		});
		expect(String(fetch.mock.calls[0]?.[0])).toBe(`${V3}/user`);
		const headers = headersOf(fetch.mock.calls[0]);
		expect(headers.get('x-auth-token')).toBe(KEY);
		expect(headers.get('authorization')).toBeNull();
	});

	it('sends the legacy app routes to api.codemagic.io with the same token', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ _id: APP, appName: 'corsair-plugin-test' }),
			);
		const result = await createCodemagicOperation('apps.add')(ctx(), {
			repositoryUrl: 'https://github.com/acme/corsair-plugin-test.git',
			teamId: TEAM,
		});
		expect(result).toEqual({ _id: APP, appName: 'corsair-plugin-test' });
		expect(String(fetch.mock.calls[0]?.[0])).toBe(`${LEGACY}/apps`);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			repositoryUrl: 'https://github.com/acme/corsair-plugin-test.git',
			teamId: TEAM,
		});
		expect(headersOf(fetch.mock.calls[0]).get('x-auth-token')).toBe(KEY);
	});

	it('refuses a host other than the two Codemagic API hosts', async () => {
		await expect(
			resolveCodemagicTarget({ key: KEY, options: {} }, 'example.com'),
		).rejects.toThrow('Codemagic: unknown API host example.com');
		await expect(
			resolveCodemagicTarget({ key: KEY, options: {} }, 'api.codemagic.io'),
		).resolves.toMatchObject({ base: LEGACY });
		await expect(
			resolveCodemagicTarget({ key: KEY, options: {} }),
		).resolves.toMatchObject({ base: 'https://codemagic.io' });
	});
});

describe('paging', () => {
	it("pages a team's builds with cursor and page_size, a list filter repeating its key", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ data: [], page_size: 25, cursor: null }),
			);
		const result = await createCodemagicOperation('builds.list')(ctx(), {
			team_id: TEAM,
			status: 'failed',
			branch: 'main',
			label: ['nightly', 'release'],
			cursor: '6575b2d1e4f9a80012d3c6a7',
			page_size: 25,
		});
		expect(result).toEqual({ data: [], page_size: 25, cursor: null });
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${V3}/teams/${TEAM}/builds?status=failed&branch=main&label=nightly&label=release&cursor=6575b2d1e4f9a80012d3c6a7&page_size=25`,
		);
	});

	it("follows a team's builds to the next page with the cursor from the last answer", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					data: [],
					page_size: 1,
					cursor: '6575b2d1e4f9a80012d3c6a7',
				}),
			)
			.mockResolvedValueOnce(
				Response.json({ data: [], page_size: 1, cursor: null }),
			);
		const first = (await createCodemagicOperation('builds.list')(ctx(), {
			team_id: TEAM,
			page_size: 1,
		})) as { cursor: string | null };
		const second = (await createCodemagicOperation('builds.list')(ctx(), {
			team_id: TEAM,
			page_size: 1,
			cursor: first.cursor ?? undefined,
		})) as { cursor: string | null };
		expect(second.cursor).toBeNull();
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${V3}/teams/${TEAM}/builds?page_size=1`,
		);
		expect(String(fetch.mock.calls[1]?.[0])).toBe(
			`${V3}/teams/${TEAM}/builds?cursor=6575b2d1e4f9a80012d3c6a7&page_size=1`,
		);
	});

	it("pages a team's members with page and page_size", async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				data: [],
				page_size: 10,
				current_page: 2,
				total_pages: 2,
			}),
		);
		await createCodemagicOperation('members.list')(ctx(), {
			team_id: TEAM,
			page: 2,
			page_size: 10,
		});
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${V3}/teams/${TEAM}/members?page_size=10&page=2`,
		);
	});
});

describe('writes and deletes', () => {
	it('starts a build of a branch with the documented JSON body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json(
					{ data: { id: '6575b2d1e4f9a80012d3c6a7' } },
					{ status: 201 },
				),
			);
		await createCodemagicOperation('builds.start')(ctx(), {
			app_id: APP,
			workflow_id: 'release',
			branch: 'main',
		});
		expect(String(fetch.mock.calls[0]?.[0])).toBe(`${V3}/apps/${APP}/builds`);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			workflow_id: 'release',
			branch: 'main',
		});
	});

	it('deletes a variable group: 204 is a success with no body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(null, { status: 204 }));
		const result = await createCodemagicOperation('variableGroups.delete')(
			ctx(),
			{ variable_group_id: GROUP },
		);
		expect(result).toEqual({ success: true });
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${V3}/variable-groups/${GROUP}`,
		);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	});

	it('refuses the web app page a delete of an unknown id answers, and says why', async () => {
		// Live 12-08: DELETE /api/v3/variable-groups/<unknown> answered 200 text/html.
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(WEB_APP_PAGE, {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		await expect(
			createCodemagicOperation('variableGroups.delete')(ctx(), {
				variable_group_id: GROUP,
			}),
		).rejects.toThrow(
			'Codemagic variableGroups.delete answered with an HTML page, not JSON: Codemagic answers its web app page for an API path it does not serve, most often because an id in the path does not exist',
		);
	});

	it('refuses the web app page on a JSON route the same way', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(WEB_APP_PAGE, {
				status: 200,
				headers: { 'content-type': 'text/html' },
			}),
		);
		await expect(
			createCodemagicOperation('teams.get')(ctx(), { team_id: TEAM }),
		).rejects.toThrow(
			'Codemagic teams.get answered with an HTML page, not JSON: Codemagic answers its web app page',
		);
	});

	it('deletes every cache of an app on the legacy host (202, deletion runs later)', async () => {
		const answer = {
			caches: ['620f9f218ab90da6b1b22e0e', '620f9e948ab90da6b1b2217d'],
			message:
				'Cache deletion was started asynchronously, it will be completed in a moment',
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(answer, { status: 202 }));
		const result = await createCodemagicOperation('caches.deleteAll')(ctx(), {
			app_id: APP,
		});
		expect(result).toEqual(answer);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${LEGACY}/apps/${APP}/caches`,
		);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	});
});

describe('downloads', () => {
	it('downloads a build artifact from the legacy host as a file', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(new Uint8Array([80, 75, 3, 4]), {
				status: 200,
				headers: { 'content-type': 'application/octet-stream' },
			}),
		);
		const result = (await createCodemagicOperation('artifacts.download')(
			ctx(),
			{
				artifact_group: 'ef45fb91-4c89-4395-8f7d-9368b97490de',
				artifact_id: '2dd0b3d6-ae58-4894-b470-8bc2b24e259a',
				file_name: 'app-release.apk',
			},
		)) as { byteLength?: number; contentType?: string };
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${LEGACY}/artifacts/ef45fb91-4c89-4395-8f7d-9368b97490de/2dd0b3d6-ae58-4894-b470-8bc2b24e259a/app-release.apk`,
		);
		expect(result).toMatchObject({
			byteLength: 4,
			contentBase64: 'UEsDBA==',
			contentType: 'application/octet-stream',
		});
	});

	it("downloads a team's audit log as CSV", async () => {
		const csv =
			'timestamp,user,action\n2026-12-08T23:28:00Z,jordan@example.com,team.created\n';
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(csv, {
				status: 200,
				headers: { 'content-type': 'text/csv' },
			}),
		);
		const result = (await createCodemagicOperation('auditLog.download')(ctx(), {
			team_id: TEAM,
		})) as { byteLength?: number; contentType?: string };
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${V3}/teams/${TEAM}/audit-log`,
		);
		expect(result.byteLength).toBe(new TextEncoder().encode(csv).length);
		expect(result.contentType).toBe('text/csv');
	});
});

describe('artifact download URLs (X68)', () => {
	it('replaces a short-lived download URL with the parts artifacts.download takes', () => {
		const build = {
			id: '6575b2d1e4f9a80012d3c6a7',
			artifacts: [
				{
					name: 'app-release.apk',
					type: 'apk',
					size_in_bytes: 2048,
					short_lived_download_url:
						'https://api.codemagic.io/artifacts/ef45fb91-4c89-4395-8f7d-9368b97490de/2dd0b3d6-ae58-4894-b470-8bc2b24e259a/app-release.apk?expires=1796083200&signature=b64sig',
				},
				{
					name: 'Runner.ipa',
					type: 'ipa',
					size_in_bytes: 4096,
					short_lived_download_url:
						'https://api.codemagic.io/artifacts/.eJwVwcmSQ0AAANB_signed.TtMPNvwHXeoH3yrF',
				},
			],
		};
		const cleaned = withoutArtifactUrls(build) as typeof build;
		expect(JSON.stringify(cleaned)).not.toContain('short_lived_download_url');
		expect(JSON.stringify(cleaned)).not.toContain('signature');
		expect(cleaned.artifacts[0]).toEqual({
			name: 'app-release.apk',
			type: 'apk',
			size_in_bytes: 2048,
			download: {
				artifact_group: 'ef45fb91-4c89-4395-8f7d-9368b97490de',
				artifact_id: '2dd0b3d6-ae58-4894-b470-8bc2b24e259a',
				file_name: 'app-release.apk',
			},
		});
		expect(cleaned.artifacts[1]).toEqual({
			name: 'Runner.ipa',
			type: 'ipa',
			size_in_bytes: 4096,
		});
	});

	it('documents `download` on artifacts, not the URL', () => {
		const artifact = (
			manifest as unknown as {
				definitions: Record<string, { properties: Record<string, unknown> }>;
			}
		).definitions.Artifact;
		expect(artifact?.properties).toHaveProperty('download');
		expect(artifact?.properties).not.toHaveProperty('short_lived_download_url');
	});

	it.each([
		'billing.subscriptions.get',
		'previews.list',
		'previews.get',
		'variableGroups.update',
		'builds.cancel',
	] as const)('rates %s destructive', (id) => {
		expect(codemagicEndpointMeta[id].riskLevel).toBe('destructive');
	});
});

describe('error answers', () => {
	it('puts the validation entries in the message, not the request line, and drops the quoted-key entry', async () => {
		// Live 12-08: GET /api/v3/teams/<id>/builds?page_size=500.
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					status_code: 400,
					detail: `Validation failed for GET /api/v3/teams/${TEAM}/builds?page_size=100`,
					errors: [
						{
							message: 'Expected `int` <= 100',
							key: 'page_size',
							source: 'query',
						},
						{ message: "'team_id'", key: 'team_id', source: 'path' },
					],
				},
				{ status: 400 },
			),
		);
		await expect(
			createCodemagicOperation('builds.list')(ctx(), {
				team_id: TEAM,
				page_size: 100,
			}),
		).rejects.toThrow(
			/^Codemagic 400: Validation failed: page_size: Expected `int` <= 100$/,
		);
	});

	it("reads the legacy host's code and message together, the app id sent scrubbed", async () => {
		// Live 12-08: GET https://api.codemagic.io/apps/<unknown>/caches.
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ error: 'INVALID_APP', message: APP }, { status: 400 }),
			);
		await expect(
			createCodemagicOperation('caches.list')(ctx(), { app_id: APP }),
		).rejects.toThrow(/^Codemagic 400: INVALID_APP: \[REDACTED\]$/);
	});

	it('names the 403 the CDN hid behind its own missing-page 404', async () => {
		// Live 12-08: GET /api/v3/teams/<personal account>/members.
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(
					'<?xml version="1.0" encoding="UTF-8"?>\n<Error><Code>NoSuchKey</Code><Message>The specified key does not exist.</Message><Key>403.html</Key><RequestId>8YARW7DHM9XC1MQC</RequestId></Error>',
					{ status: 404, headers: { 'content-type': 'application/xml' } },
				),
			);
		await expect(
			createCodemagicOperation('members.list')(ctx(), { team_id: TEAM }),
		).rejects.toThrow(
			"Codemagic 404: the API answered 403 Forbidden (the team's plan or the token's role does not allow this route); Codemagic's CDN replaced the answer with a missing error page",
		);
	});

	it("reads a 401's detail and keeps the token out", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json(
					{ status_code: 401, detail: 'Unauthorized', errors: [] },
					{ status: 401 },
				),
			);
		const outcome = await createCodemagicOperation('user.get')(ctx(), {}).catch(
			(error: unknown) => error,
		);
		expect(outcome).toBeInstanceOf(Error);
		expect(String((outcome as Error).message)).toBe(
			'Codemagic 401: Unauthorized',
		);
		expect(JSON.stringify(outcome)).not.toContain(KEY);
	});
});

describe('input rules', () => {
	it('refuses a page_size over 100 before sending', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createCodemagicOperation('builds.list')(ctx(), {
				team_id: TEAM,
				page_size: 500,
			}),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});

	it('refuses a CodePush usage metric Codemagic does not have', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createCodemagicOperation('codePush.deployments.getUsage')(ctx(), {
				deployment_id: 'c7d2a1f3-5b8e-4d4c-af90-2b3e4d5c6f7a',
				metric: 'downloads' as never,
				period_from: '2026-12-01T00:00:00Z',
				period_to: '2026-12-08T00:00:00Z',
			}),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('CodeRabbit round 1 (#3226)', () => {
	// A field's pattern sits beside its oneOf (string or null) in the spec.
	it('checks a union field against the pattern declared beside it', () => {
		const idempotencyKey = (
			getCodemagicInputSchema('billing.subscriptions.create') as unknown as {
				shape: Record<
					string,
					{ safeParse(value: unknown): { success: boolean } }
				>;
			}
		).shape.idempotency_key;
		expect(idempotencyKey?.safeParse('attempt 1').success).toBe(false);
		expect(idempotencyKey?.safeParse('attempt-1').success).toBe(true);
		expect(idempotencyKey?.safeParse(null).success).toBe(true);
	});

	it('rates an invitation email and a paid subscription destructive', () => {
		expect(codemagicEndpointMeta['invitations.create'].riskLevel).toBe(
			'destructive',
		);
		expect(
			codemagicEndpointMeta['billing.subscriptions.create'].riskLevel,
		).toBe('destructive');
	});

	it('takes only the documented remote-access answers: one of three objects, nothing else', () => {
		const schema = getCodemagicOutputSchema('builds.getRemoteAccess');
		// Outputs keep unknown keys (lenient), so the guard is the answer's kind.
		expect(
			schema.safeParse({
				data: {
					ssh: { script_url: 'https://codemagic.io/remote/ssh.sh' },
					vnc: {
						host: '203.0.113.10',
						port: 5900,
						username: 'builder',
						password: 'fixture-vnc-password',
					},
				},
			}).success,
		).toBe(true);
		expect(schema.safeParse({}).success).toBe(true);
		expect(schema.safeParse({ success: true }).success).toBe(true);
		for (const body of ['anything', 42, [], [{ success: true }], true]) {
			expect(schema.safeParse(body).success).toBe(false);
		}
	});
});
