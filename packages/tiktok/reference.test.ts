import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { tiktok } from './index';

// Literal requests and responses from TikTok's API reference
// (developers.tiktok.com/doc/tiktok-api-v2-get-user-info, tiktok-api-v2-video-list,
// content-posting-api-reference-direct-post, oauth-refresh-a-user-access-token),
// independent of the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const token = 'act.example12345Example12345Example';
const api = () =>
	createCorsair({
		plugins: [tiktok({ authType: 'api_key', key: token })],
	}).tiktok.api;

const ok = {
	code: 'ok',
	message: '',
	log_id: '20220829194722CBE87ED59D524E727021',
};

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

it('reads the user with the fields it asks for', async () => {
	const user = {
		avatar_url:
			'https://p19-sign.tiktokcdn-us.com/tos-avt-0068-tx/b17f0e4b3a4f4a50993cf72cda8b88b8~c5_168x168.jpeg',
		open_id: '723f24d7-e717-40f8-a2b6-cb8464cd23b4',
		union_id: 'c9c60f44-a68e-4f5d-84dd-ce22faeb0ba1',
	};
	const calls = record(() => Response.json({ data: { user }, error: ok }));
	await expect(
		api().users.get({ fields: 'open_id,union_id,avatar_url' }),
	).resolves.toEqual({ data: { user }, error: ok });
	expect(calls).toHaveLength(1);
	expect(calls[0]?.url).toBe(
		'https://open.tiktokapis.com/v2/user/info/?fields=open_id%2Cunion_id%2Cavatar_url',
	);
	expect(calls[0]?.method).toBe('GET');
	expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${token}`);
});

it('lists videos with fields in the query and paging in the body', async () => {
	const video = {
		cover_image_url:
			'https://p16-sign.tiktokcdn-us.com/tos-useast5-p-0068-tx/979e93dbc5df40198f7ac935fb3e3342~tplv-noop.image',
		id: '12345123451234512345',
		title: 'Video Title',
	};
	const calls = record(() =>
		Response.json({
			data: { videos: [video], cursor: 1643332803000, has_more: false },
			error: ok,
		}),
	);
	const page = await api().videos.list({
		fields: 'cover_image_url,id,title',
		max_count: 20,
	});
	expect(page.data?.videos).toEqual([video]);
	expect(calls[0]?.url).toBe(
		'https://open.tiktokapis.com/v2/video/list/?fields=cover_image_url%2Cid%2Ctitle',
	);
	expect(calls[0]?.method).toBe('POST');
	expect(JSON.parse(calls[0]?.body ?? '')).toEqual({ max_count: 20 });
});

it('reads public post ids past 2^53 as their exact digits', async () => {
	// TikTok's status answer, with the int64 ids as numbers (list<int64>).
	const text =
		'{"data":{"status":"PUBLISH_COMPLETE","publicaly_available_post_id":[7362543510921318698, 7362543510921318699],"fail_reason":"\\"publicaly_available_post_id\\": 1"},"error":{"code":"ok","message":"","log_id":"20231229171424C51E3D3E4E6F0A0F8E1F"}}';
	const calls = record(
		() =>
			new Response(text, {
				headers: { 'content-type': 'application/json; charset=UTF-8' },
			}),
	);
	const status = await api().publishes.getStatus({
		publish_id: 'v_pub_url~v2-1.7716956562681546773',
	});
	expect(calls).toHaveLength(1);
	expect(status.data?.publicaly_available_post_id).toEqual([
		'7362543510921318698',
		'7362543510921318699',
	]);
	expect(status.data?.status).toBe('PUBLISH_COMPLETE');
	// The field name inside a string value is left alone.
	expect(status.data?.fail_reason).toBe('"publicaly_available_post_id": 1');
});

it('starts a direct post from a file upload with the documented body', async () => {
	const calls = record(() =>
		Response.json({
			data: {
				publish_id: 'v_pub_file~v2-1.123456789',
				upload_url:
					'https://open-upload.tiktokapis.com/video/?upload_id=67890&upload_token=Xza123',
			},
			error: { ...ok, log_id: '202210112248442CB9319E1FB30C1073F3' },
		}),
	);
	const body = {
		post_info: {
			title: 'this will be a funny #cat video on your @tiktok #fyp',
			privacy_level: 'MUTUAL_FOLLOW_FRIENDS',
			disable_duet: false,
			disable_comment: true,
			disable_stitch: false,
			video_cover_timestamp_ms: 1000,
		},
		source_info: {
			source: 'FILE_UPLOAD',
			video_size: 50000123,
			chunk_size: 10000000,
			total_chunk_count: 5,
		},
	} as const;
	const started = await api().videos.post(body);
	expect(started.data?.publish_id).toBe('v_pub_file~v2-1.123456789');
	expect(calls[0]?.url).toBe(
		'https://open.tiktokapis.com/v2/post/publish/video/init/',
	);
	expect(calls[0]?.method).toBe('POST');
	expect(JSON.parse(calls[0]?.body ?? '')).toEqual(body);
});

it("keeps TikTok's error code and message, and a refused post is not a sign-in problem", async () => {
	record(() =>
		Response.json(
			{
				error: {
					code: 'spam_risk_too_many_posts',
					message:
						'The daily post cap from the API is reached for the current user.',
					log_id: '202210112248442CB9319E1FB30C1073F3',
				},
			},
			{ status: 403 },
		),
	);
	const error = await api()
		.creatorInfo.get({})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(String((error as Error).message)).toContain(
		'spam_risk_too_many_posts: The daily post cap from the API is reached for the current user.',
	);
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(false);

	record(() =>
		Response.json(
			{
				error: {
					code: 'access_token_invalid',
					message: 'The access token is invalid or not found in the request.',
					log_id: '202206221854370101130062072500FFA2',
				},
			},
			{ status: 401 },
		),
	);
	const expired = await api()
		.users.get({ fields: 'open_id' })
		.catch((e: unknown) => e);
	expect(String((expired as Error).message)).toContain('access_token_invalid');
	expect(errorHandlers.AUTH_ERROR.match(expired as ApiError)).toBe(true);
});

it('refreshes a sign-in with client_key, the name TikTok reads the app id under', async () => {
	const stored = new Map<string, string | null>([
		['access_token', 'act.expired'],
		['expires_at', '1'],
		['refresh_token', 'rft.example12345Example12345Example'],
	]);
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'awkey123',
			client_secret: 'northwind-client-secret-2026',
		}),
		get_access_token: async () => stored.get('access_token') ?? null,
		get_expires_at: async () => stored.get('expires_at') ?? null,
		get_refresh_token: async () => stored.get('refresh_token') ?? null,
		set_access_token: async (v: string) => void stored.set('access_token', v),
		set_expires_at: async (v: string) => void stored.set('expires_at', v),
		set_refresh_token: async (v: string) => void stored.set('refresh_token', v),
		set_scope: async (v: string) => void stored.set('scope', v),
	};
	const calls = record(() =>
		Response.json({
			access_token: 'act.fresh12345Example12345Example',
			expires_in: 86400,
			open_id: 'asdf-12345c-1a2s3d-ac98-asdf123as12as34',
			refresh_expires_in: 31536000,
			refresh_token: 'rft.next12345Example12345Example',
			scope: 'user.info.basic,video.list',
			token_type: 'Bearer',
		}),
	);
	const keyBuilder = tiktok().keyBuilder as unknown as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		keyBuilder({ authType: 'oauth_2', tenantId: 'default', keys }, 'endpoint'),
	).resolves.toBe('act.fresh12345Example12345Example');

	expect(calls).toHaveLength(1);
	expect(calls[0]?.url).toBe('https://open.tiktokapis.com/v2/oauth/token/');
	expect(calls[0]?.method).toBe('POST');
	const form = new URLSearchParams(calls[0]?.body);
	expect(form.get('client_key')).toBe('awkey123');
	expect(form.get('client_secret')).toBe('northwind-client-secret-2026');
	expect(form.get('grant_type')).toBe('refresh_token');
	expect(form.get('refresh_token')).toBe('rft.example12345Example12345Example');
	// TikTok rotates the refresh token on every refresh.
	expect(stored.get('refresh_token')).toBe('rft.next12345Example12345Example');
});
