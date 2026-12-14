import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { vimeo } from './index';

const originalFetch = global.fetch;

afterEach(() => {
	global.fetch = originalFetch;
});

function api() {
	return createCorsair({ plugins: [vimeo({ key: 'fixture-access-token' })] })
		.vimeo.api;
}

it('follows the page number in the Vimeo thumbnail collection response', async () => {
	const urls: string[] = [];
	const lastPage = {
		total: 12,
		page: 2,
		per_page: 10,
		paging: {
			next: null,
			previous: '/videos/174560759/pictures?page=1',
			first: '/videos/174560759/pictures?page=1',
			last: '/videos/174560759/pictures?page=2',
		},
		data: [],
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json(
			urls.length === 1
				? {
						...lastPage,
						page: 1,
						paging: {
							...lastPage.paging,
							previous: null,
							next: '/videos/174560759/pictures?page=2',
						},
					}
				: lastPage,
		);
	});

	const pictures = api().videos.listThumbnails;
	const first = await pictures({ video_id: 174560759, page: 1 });
	const next = new URL(first.paging?.next ?? '', 'https://api.vimeo.com');
	expect(next.pathname).toBe('/videos/174560759/pictures');
	await expect(
		pictures({
			video_id: 174560759,
			page: Number(next.searchParams.get('page')),
		}),
	).resolves.toEqual(lastPage);
	expect(urls).toEqual([
		'https://api.vimeo.com/videos/174560759/pictures?page=1',
		'https://api.vimeo.com/videos/174560759/pictures?page=2',
	]);
});

it('preserves the error code and reason for a token Vimeo does not recognize', async () => {
	const body = {
		error: 'You must provide a valid authenticated access token.',
		link: null,
		developer_message: "The app didn't receive the user's credentials.",
		error_code: 8003,
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.vimeo.com/videos/174560759/pictures',
		);
		expect(init?.method).toBe('GET');
		return Response.json(body, { status: 401 });
	});
	const error: unknown = await api()
		.videos.listThumbnails({ video_id: 174560759 })
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		body,
		message: 'Vimeo 401: You must provide a valid authenticated access token.',
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('sends a video update as PATCH with the Vimeo name property', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.vimeo.com/videos/258684937');
		expect(init?.method).toBe('PATCH');
		expect(JSON.parse(String(init?.body))).toEqual({
			name: 'Celebrating 10 Years of Staff Picks',
		});
		return Response.json({
			uri: '/videos/258684937',
			name: 'Celebrating 10 Years of Staff Picks',
		});
	});
	await expect(
		api().videos.update({
			video_id: 258684937,
			name: 'Celebrating 10 Years of Staff Picks',
		}),
	).resolves.toEqual({
		uri: '/videos/258684937',
		name: 'Celebrating 10 Years of Staff Picks',
	});
});

it('accepts the documented 204 video deletion response', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.vimeo.com/videos/258684937');
		expect(init?.method).toBe('DELETE');
		expect(JSON.parse(String(init?.body))).toEqual({
			send_to_recently_deleted: true,
		});
		return new Response(null, { status: 204 });
	});
	await expect(
		api().videos.delete({
			video_id: 258684937,
			send_to_recently_deleted: true,
		}),
	).resolves.toEqual({ success: true });
});

it('uses Bearer authentication and the Vimeo versioned Accept header', async () => {
	const thumbnail = {
		uri: '/videos/174560759/pictures/581495283',
		active: true,
		type: 'custom',
		sizes: [
			{
				width: 1920,
				height: 1440,
				link: 'https://i.vimeocdn.com/video/581495283_1280x720.jpg?r=pad',
			},
		],
	};
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.vimeo.com/videos/174560759/pictures/581495283',
		);
		expect(init?.method).toBe('GET');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer fixture-access-token');
		expect(headers.get('accept')).toBe(
			'application/vnd.vimeo.*+json;version=3.4',
		);
		return Response.json(thumbnail);
	});
	await expect(
		api().videos.getThumbnail({ video_id: 174560759, picture_id: 581495283 }),
	).resolves.toEqual(thumbnail);
});

it('decodes the vendor JSON media type returned by Vimeo 3.4', async () => {
	const body = { uri: '/videos/258684937', name: 'A Vimeo video' };
	global.fetch = jest.fn(async () =>
		Response.json(body, {
			headers: {
				'content-type': 'application/vnd.vimeo.video+json; version=3.4',
			},
		}),
	);
	await expect(api().videos.get({ video_id: 258684937 })).resolves.toEqual(
		body,
	);
});

it('removes the submitted file password from upstream error details', async () => {
	global.fetch = jest.fn(async () =>
		Response.json(
			{
				error: 'The password fixture-private-password is invalid',
			},
			{ status: 400 },
		),
	);
	const failure: unknown = await api()
		.files.getPublic({
			file_id: 'fixture-file',
			password: 'fixture-private-password',
		})
		.catch((cause: unknown) => cause);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({
		status: 400,
		message: 'Vimeo 400: The password [REDACTED] is invalid',
	});
	expect(JSON.stringify(failure)).not.toContain('fixture-private-password');
});
