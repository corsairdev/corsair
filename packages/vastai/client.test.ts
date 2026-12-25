import { createCorsair } from 'corsair/core';
import { vastai } from './index';

const app = createCorsair({
	plugins: [vastai({ key: 'main', permissions: { mode: 'open' } })],
}).vastai.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const answer = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const sent = () => {
	const [url, init] = mock.mock.lastCall!;
	return {
		url: new URL(String(url)),
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	};
};

it('reports a wrong key as 401, though Vast.ai answers 404', async () => {
	// The answers of the live server to a wrong and to an empty key.
	for (const [status, msg] of [
		[404, 'Invalid user key'],
		[403, 'This action requires login.'],
	] as const) {
		answer({ success: false, error: 'auth_error', msg }, status);
		await expect(app.account.get({})).rejects.toMatchObject({ status: 401 });
	}
	answer({ success: false, error: 'no_such_instance', msg: 'x' }, 404);
	await expect(app.instances.get({ id: 1 })).rejects.toMatchObject({
		status: 404,
	});
});

it('names the field the live search does not know', async () => {
	answer(
		{ error: 'invalid_request', msg: 'gpu_nam is not a valid search key' },
		400,
	);
	await expect(app.offers.search({ limit: 1 })).rejects.toThrow(
		'Check gpu_nam.',
	);
});

it('hides keys, notebook tokens and the values of variables', async () => {
	answer({
		instances: {
			id: 312,
			jupyter_token: 'df77e27085bd',
			extra_env: [
				['HF_TOKEN', 'hf_secret'],
				['-p 70001:70001', '1'],
				'A=secret',
				'-p 80:80',
			],
		},
	});
	expect(await app.instances.get({ id: 312 })).toEqual({
		instances: {
			id: 312,
			jupyter_token: '[set]',
			extra_env: [
				['HF_TOKEN', '[set]'],
				['-p 70001:70001', '1'],
				'[set]',
				'-p 80:80',
			],
		},
	});
	answer({ success: true, secrets: { HF_TOKEN: 'hf_secret', EMPTY: '' } });
	expect(await app.envVars.list({})).toEqual({
		success: true,
		secrets: { HF_TOKEN: '[set]', EMPTY: '[set]' },
	});
	answer({ success: true, results: [{ id: 1, api_key: 'abc' }] });
	expect(await app.endpoints.list({})).toEqual({
		success: true,
		results: [{ id: 1, api_key: '[set]' }],
	});
	answer({
		success: true,
		deployment: { id: 1, env: '-e HF_TOKEN=hf_secret' },
	});
	expect(await app.deployments.get({ id: 1 })).toEqual({
		success: true,
		deployment: { id: 1, env: '[set]' },
	});
});

it('shows only the host of a webhook address', async () => {
	answer({
		success: true,
		webhooks: [
			{ id: 1, webhook_url: 'https://hooks.example.com/services/T0/secret' },
			{ id: 2, webhook_url: 'https://user:pass@example.com?key=secret' },
		],
	});
	expect(await app.webhooks.list({})).toEqual({
		success: true,
		webhooks: [
			{ id: 1, webhook_url: 'https://hooks.example.com/[set]' },
			{ id: 2, webhook_url: 'https://example.com/[set]' },
		],
	});
});

it('sends what a template read shows for a password back as it is', async () => {
	answer({
		success: true,
		templates_found: 1,
		templates: [{ id: 5, docker_login_pass: 'plain', env: '-e A=1' }],
	});
	const { templates } = await app.templates.search({
		select_filters: { id: { eq: 5 } },
	});
	expect(templates![0]).toMatchObject({
		docker_login_pass: '********',
		env: '-e A=1',
	});
	answer({ success: true });
	await app.templates.update({
		id: 5,
		hash_id: 'a',
		name: 'a',
		image: 'b',
		private: true,
		docker_login_pass: '********',
	});
	expect(sent().body.docker_login_pass).toBe('********');
});

it('sends filters as JSON in the address', async () => {
	answer({ success: true, instances_found: 0, instances: [] });
	await app.instances.list({
		select_filters: { actual_status: { eq: 'running' } },
		order_by: [{ col: 'id', dir: 'asc' }],
		limit: 5,
	});
	const query = Object.fromEntries(sent().url.searchParams);
	expect(query).toEqual({
		select_filters: '{"actual_status":{"eq":"running"}}',
		order_by: '[{"col":"id","dir":"asc"}]',
		limit: '5',
	});
});

it('sends no daemon_logs unless it is true', async () => {
	for (const [daemon_logs, value] of [
		[undefined, undefined],
		[false, undefined],
		[true, 'true'],
	] as const) {
		answer({ success: true, result_url: 'https://example.com/a.log' });
		await app.instances.getLogs({ id: 1, daemon_logs });
		expect(sent().body.daemon_logs).toBe(value);
	}
});

it('reads an unknown endpoint in a good status as an error', async () => {
	answer({ error_msg: 'endpoint 12345 does not exist or unauthorized' });
	await expect(app.endpoints.getLogs({ id: 12345 })).rejects.toThrow(
		'there is no such record',
	);
	expect(sent().url.host).toBe('run.vast.ai');
	// The same field on one worker belongs to that worker.
	answer([{ id: 1, error_msg: 'out of memory' }] as object);
	expect(await app.endpoints.listWorkers({ id: 1 })).toEqual([
		{ id: 1, error_msg: 'out of memory' },
	]);
});

it('says to check a rental whose answer got lost', async () => {
	await expect(
		app.instances.create({ id: 1, image: 'ubuntu:24.04' }),
	).rejects.toThrow('Check the outcome');
	expect(mock).toHaveBeenCalledTimes(1);
});
