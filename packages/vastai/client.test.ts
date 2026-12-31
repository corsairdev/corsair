import { createCorsair } from 'corsair/core';
import { routes } from './endpoints/routes';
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
				['-p secret', '1'],
				['-e A=secret', '1'],
				'A=secret',
				'-p 80:80',
				'-p 80:80 -e A=secret',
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
				'[set]',
				'[set]',
				'-p 80:80',
				'[set]',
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

it.each([
	['-e A=s1 -p 80:80 --env B=s2', '-e A=[set] -p 80:80 --env B=[set]'],
	['-eA=s1 --env=B=s2 --disk=50', '-e A=[set] --env B=[set] --disk 50'],
	[`-e A="s1 s2" -e 'B=s3 s4' -h box`, '-e A=[set] -e B=[set] [set]'],
	[`-e 'A'='s1' -e "B"="s2" -e=C=s3`, '-e A=[set] -e B=[set] -e C=[set]'],
	[`"-e" A=s1 '--env'=B=s2`, '-e A=[set] --env B=[set]'],
	['-e A=s1\\ s2 --ssh', '-e A=[set] --ssh'],
	['-e s1 -e s2=', '-e [set] -e s2=[set]'],
	['-p 80:80/udp -p s1 --publish=443', '-p 80:80/udp -p [set] --publish 443'],
	[`--env '-e A=s1 -p 80:80' --ssh`, `--env '-e A=[set] -p 80:80' --ssh`],
	[`--env "-e A='s1 s2' -h box"`, `--env '-e A=[set] [set]'`],
	[`--login '-u sam -p s1 docker.io' --ssh`, '[set] --ssh'],
	[`"--login" s1 --direct`, '[set] --direct'],
	['--token=s1 --hf-token s2 --jupyter', '[set] --jupyter'],
	['-p 80:80 "never closed s1', '-p 80:80 [set]'],
	["-e A='never closed s1", '-e A=[set] [set]'],
	['s1', '[set]'],
])('shows the options %s without the values', async (given, shown) => {
	answer({
		success: true,
		templates_found: 1,
		templates: [{ id: 5, env: given }],
	});
	const { templates } = await app.templates.search({
		select_filters: { id: { eq: 5 } },
	});
	expect(templates![0]).toMatchObject({ env: shown });
	answer({ success: true, results: [{ id: 1, launch_args: given }] });
	expect(await app.workergroups.list({})).toEqual({
		success: true,
		results: [{ id: 1, launch_args: shown }],
	});
	expect(shown).not.toMatch(/s1|s[23](?!=)/);
});

it('stops at options that never end', async () => {
	answer({
		success: true,
		templates_found: 1,
		templates: [{ id: 5, env: '-e'.repeat(50_000) }],
	});
	const { templates } = await app.templates.search({
		select_filters: { id: { eq: 5 } },
	});
	expect(String(templates![0]!.env).length).toBeLessThan(60);
});

it('shows a list of instances with a hidden port', async () => {
	answer({
		success: true,
		instances_found: 1,
		instances: [
			{
				id: 1,
				extra_env: [
					['-p 127.0.0.1:8000:8000', '1'],
					['-p 80:80', '1'],
					['HF_TOKEN', 'hf_secret'],
				],
			},
		],
	});
	const { instances } = await app.instances.list({});
	expect(instances![0]!.extra_env).toEqual([
		'[set]',
		['-p 80:80', '1'],
		['HF_TOKEN', '[set]'],
	]);
});

it('prices the disk size that a rental gets', async () => {
	for (const [given, counted] of [
		[undefined, 10],
		[40, 40],
	] as const) {
		answer({ success: true, offers: [] });
		await app.offers.search({ allocated_storage: given, limit: 1 });
		expect(sent().body.allocated_storage).toBe(counted);
	}
});

it.each([null, {}, { secrets: null }, { secrets: ['hf_secret'] }])(
	'takes %j for no list of account variables',
	async (body) => {
		mock.mockResolvedValueOnce(Response.json(body));
		const wrong: Error = await app.envVars.list({}).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(wrong.message).toContain('shape this operation does not know');
		expect(wrong.message).not.toContain('hf_secret');
	},
);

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
		templates: [{ id: 5, docker_login_pass: 'plain', env: '-p 80:80' }],
	});
	const { templates } = await app.templates.search({
		select_filters: { id: { eq: 5 } },
	});
	expect(templates![0]).toMatchObject({
		docker_login_pass: '********',
		env: '-p 80:80',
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

it('hides the key that comes with a new instance', async () => {
	answer({ success: true, new_contract: 7, instance_api_key: 'secret' });
	expect(await app.instances.create({ id: 1, image: 'a' })).toEqual({
		success: true,
		new_contract: 7,
		instance_api_key: '[set]',
	});
});

it('sends a bid with the client Vast.ai asks for', async () => {
	answer({ success: true });
	await app.instances.changeBid({ id: 1, price: 0.2 });
	expect(sent().body).toEqual({ client_id: 'me', price: 0.2 });
});

it('reads an instance that is gone', async () => {
	answer({ instances: null } as object);
	expect(await app.instances.get({ id: 1 })).toEqual({ instances: null });
});

// Vast.ai redirects an address without the last slash, and a redirect is refused.
it('ends every address with a slash', () => {
	for (const { path } of Object.values(routes)) expect(path).toMatch(/\/$/);
});

it('takes a role with a space in its name', async () => {
	answer({ success: true });
	await app.teamRoles.delete({ name: 'data team' });
	expect(sent().url.pathname).toBe('/api/v0/team/roles/data%20team/');
});
