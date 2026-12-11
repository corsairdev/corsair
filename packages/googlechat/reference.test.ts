import { createCorsair, getStructuredSchema } from 'corsair';
import { ApiError } from 'corsair/http';
import { execute } from './endpoints/execute';
import { googlechat } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('lists spaces and follows nextPageToken', async () => {
	// Response shape from https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces/list
	const first = {
		spaces: [
			{
				name: 'spaces/AAAAzmzk7XU',
				spaceType: 'SPACE',
				displayName: 'Launch planning',
			},
		],
		nextPageToken: 'CgwIWhCAr-3g9sjxZQ',
	};
	const second = {
		spaces: [{ name: 'spaces/AAAAkL9Jd2Q', spaceType: 'DIRECT_MESSAGE' }],
	};
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await execute('spaces.list', ctx, {
		pageSize: 1,
		filter: 'spaceType = "SPACE"',
	});
	expect(page).toEqual(first);
	expect(
		await execute('spaces.list', ctx, {
			pageSize: 1,
			filter: 'spaceType = "SPACE"',
			pageToken: page?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://chat.googleapis.com/v1/spaces?pageSize=1&filter=spaceType+%3D+%22SPACE%22',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://chat.googleapis.com/v1/spaces?pageSize=1&filter=spaceType+%3D+%22SPACE%22&pageToken=CgwIWhCAr-3g9sjxZQ',
	);
});

it('sends a message with the exact body and the reply option in the query', async () => {
	const created = {
		name: 'spaces/AAAAzmzk7XU/messages/BBBBkL9Jd2Q.BBBBkL9Jd2Q',
		text: 'The release notes are ready for review.',
		thread: { name: 'spaces/AAAAzmzk7XU/threads/BBBBkL9Jd2Q' },
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(created));
	expect(
		await execute('messages.create', ctx, {
			parent: 'spaces/AAAAzmzk7XU',
			messageReplyOption: 'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD',
			body: {
				text: 'The release notes are ready for review.',
				thread: { threadKey: 'release-1.4' },
			},
		}),
	).toEqual(created);
	expectRequest(
		http,
		0,
		'POST',
		'https://chat.googleapis.com/v1/spaces/AAAAzmzk7XU/messages?messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD',
		{
			text: 'The release notes are ready for review.',
			thread: { threadKey: 'release-1.4' },
		},
	);
});

it('deletes a message with force and no body', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(
		await execute('messages.delete', ctx, {
			name: 'spaces/AAAAzmzk7XU/messages/BBBBkL9Jd2Q.BBBBkL9Jd2Q',
			force: true,
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://chat.googleapis.com/v1/spaces/AAAAzmzk7XU/messages/BBBBkL9Jd2Q.BBBBkL9Jd2Q?force=true',
	);
});

it('keeps the Google reason without the space name it was called with', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(404, 'NOT_FOUND', 'CHAT_APP_NOT_FOUND'),
	);
	const result = execute('spaces.get', ctx, {
		name: 'spaces/PrivateTeamSpace',
	});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 404,
		message: expect.stringContaining('CHAT_APP_NOT_FOUND'),
	});
	await expect(result).rejects.toMatchObject({
		message: expect.not.stringContaining('PrivateTeamSpace'),
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://chat.googleapis.com/v1/spaces/PrivateTeamSpace',
	);
});

it('creates a Workspace Events subscription on its own host', async () => {
	const body = {
		targetResource: '//chat.googleapis.com/spaces/AAAAzmzk7XU',
		eventTypes: ['google.workspace.chat.message.v1.created'],
		notificationEndpoint: {
			pubsubTopic: 'projects/acme-chat-events/topics/chat-events',
		},
		payloadOptions: { includeResource: true },
	};
	const operation = {
		name: 'operations/c3Vic2NyaXB0aW9uLWNyZWF0ZQ',
		done: false,
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(operation));
	expect(await execute('subscriptions.create', ctx, { body })).toEqual(
		operation,
	);
	expectRequest(
		http,
		0,
		'POST',
		'https://workspaceevents.googleapis.com/v1/subscriptions',
		body,
	);
});

it('refreshes a rejected token once and asks Google for offline Chat access', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ name: 'spaces/AAAAzmzk7XU' }));
	const refresh = jest.fn().mockResolvedValue('refreshed-fixture-token');
	expect(
		await execute(
			'spaces.get',
			{ ...ctx, _refreshAuth: refresh },
			{ name: 'spaces/AAAAzmzk7XU' },
		),
	).toEqual({
		name: 'spaces/AAAAzmzk7XU',
	});
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		1,
		'GET',
		'https://chat.googleapis.com/v1/spaces/AAAAzmzk7XU',
		undefined,
		'refreshed-fixture-token',
	);
	const scope = (name: string) => `https://www.googleapis.com/auth/${name}`;
	expect(googlechat().oauthConfig).toMatchObject({
		authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
		tokenUrl: 'https://oauth2.googleapis.com/token',
		authParams: { access_type: 'offline' },
		scopes: [
			'chat.spaces',
			'chat.memberships',
			'chat.messages',
			'chat.messages.reactions',
			'chat.delete',
			'chat.customemojis',
			'chat.users.availability',
			'chat.users.readstate',
			'chat.users.spacesettings',
			'chat.users.sections',
		].map(scope),
	});
});

it('shows the Pub/Sub topic of subscriptions.create as a form field, not an unknown', () => {
	const schema = getStructuredSchema(
		createCorsair({ plugins: [googlechat()] }),
		'googlechat.subscriptions.create',
	);
	expect(schema?.input).toMatchObject({
		kind: 'object',
		fields: {
			body: {
				kind: 'object',
				fields: {
					notificationEndpoint: {
						kind: 'object',
						fields: { pubsubTopic: { kind: 'string' } },
					},
				},
			},
		},
	});
});
