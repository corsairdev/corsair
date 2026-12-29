import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { serveravatar } from './index';

const key = 'test_credential';
const api = createCorsair({ plugins: [serveravatar({ key })] }).serveravatar
	.api;
const original = global.fetch;
afterEach(() => {
	global.fetch = original;
});

// Fixtures include invalid JSON shapes to exercise the provider boundary.
function respond(body: unknown, status = 200) {
	const fetchMock = jest.fn(
		async (_url: Parameters<typeof fetch>[0], _init?: RequestInit) =>
			Response.json(body, { status, headers: { 'Retry-After': '0' } }),
	);
	global.fetch = fetchMock;
	return fetchMock;
}

it('removes echoed credentials from HTTP errors', async () => {
	respond({ message: key }, 401);
	const request = api.organizations.list({});
	await expect(request).rejects.toMatchObject({ status: 401 });
	try {
		await request;
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		expect(JSON.stringify(error) + error.message).not.toContain(key);
	}
});
it('keeps retry timing after the three shared retries', async () => {
	const mock = respond({ message: key }, 429);
	await expect(api.organizations.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(mock).toHaveBeenCalledTimes(4);
});

const org = { organization_id: 5 };
const page = { ...org, page: 23 };
const server = { ...org, server_id: 15 };
const named = { id: 7, name: 'Studio', email: 'admin@example.com' };
const projected = { id: '7', name: 'Studio' };
const backup = { id: 11, status: 'Completed', backup_hash: 'private' };
const backups = { backups: [{ id: '11', status: 'Completed' }] };
const provider = { id: 3, provider: 'github', email: 'admin@example.com' };
const providers = { providers: [{ id: '3', provider: 'github' }] };

function verify(
	mock: ReturnType<typeof respond>,
	path: string,
	method = 'GET',
) {
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.serveravatar.com' + path);
	expect(new Headers(init?.headers).get('authorization')).toBe(key);
	expect(init?.method).toBe(method);
	return init;
}
it('deletes only the requested backups', async () => {
	const mock = respond({
		message:
			'Backup files successfully deleted from your cloud storage provider.',
	});
	await expect(api.backups.destroy({ ...org, ids: [10] })).resolves.toEqual({
		ok: true,
	});
	const init = verify(mock, '/organizations/5/backups/destroy', 'POST');
	expect(JSON.parse(String(init?.body))).toEqual({ ids: [10] });
});
it('requires deletion confirmation', async () => {
	const mock = respond({ message: 'Deletion failed' });
	await expect(api.backups.destroy({ ...org, ids: [10] })).rejects.toThrow(
		'Invalid ServerAvatar response',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('lists organizations without member data', async () => {
	const mock = respond({ organizations: [{ ...named, members: [named] }] });
	await expect(api.organizations.list({})).resolves.toEqual({
		organizations: [projected],
	});
	verify(mock, '/organizations');
});
it('gets an organization', async () => {
	const mock = respond({ organization: named });
	await expect(api.organizations.get(org)).resolves.toEqual(projected);
	verify(mock, '/organizations/5');
});
it('lists applications', async () => {
	const mock = respond({ applications: { data: [named] } });
	await expect(api.applications.list(page)).resolves.toEqual({
		applications: [projected],
	});
	verify(mock, '/organizations/5/applications?page=23');
});
it('lists archived backups', async () => {
	const mock = respond({ data: [backup] });
	await expect(
		api.backups.archived({ ...page, type: 'application' }),
	).resolves.toEqual(backups);
	verify(mock, '/organizations/5/backups/archive/application?page=23');
});
it('reads backup schedules', async () => {
	const mock = respond({ schedules: ['Daily'], retentionPeriod: ['1 Month'] });
	await expect(api.backups.presets(server)).resolves.toEqual({
		schedules: ['Daily'],
		retention: ['1 Month'],
	});
	verify(mock, '/organizations/5/servers/15/backups/presets');
});
it('lists backups', async () => {
	const mock = respond({ data: [backup] });
	await expect(api.backups.list(page)).resolves.toEqual(backups);
	verify(mock, '/organizations/5/backups?page=23');
});
it('lists deleted servers', async () => {
	const mock = respond({ servers: [named] });
	await expect(api.backups.deletedServers(org)).resolves.toEqual({
		servers: [projected],
	});
	verify(mock, '/organizations/5/backups/deleted-server');
});
it('lists server providers', async () => {
	const mock = respond({ data: [{ ...provider, name: 'Cloud' }] });
	await expect(api.providers.servers(page)).resolves.toEqual({
		providers: [{ id: '3', provider: 'github', name: 'Cloud' }],
	});
	verify(mock, '/organizations/5/cloud-server-providers?pagination=1&page=23');
});
it('lists storage providers without emails', async () => {
	const mock = respond({ data: [provider] });
	await expect(api.providers.storage(page)).resolves.toEqual(providers);
	verify(mock, '/organizations/5/cloud-storage-providers?pagination=1&page=23');
});
it('lists git providers', async () => {
	const mock = respond({ data: [provider] });
	await expect(api.providers.git(page)).resolves.toEqual(providers);
	verify(mock, '/organizations/5/git-providers?page=23');
});
it('reads cronjob presets', async () => {
	const mock = respond({ presets: { daily: 'Daily' } });
	await expect(api.cronjobs.presets(server)).resolves.toEqual({
		presets: [{ id: 'daily', label: 'Daily' }],
	});
	verify(mock, '/organizations/5/servers/15/cronjobs/presets');
});
it('lists databases', async () => {
	const mock = respond({ databases: { data: [named] } });
	await expect(api.databases.list(page)).resolves.toEqual({
		databases: [projected],
	});
	verify(mock, '/organizations/5/databases?pagination=1&page=23');
});
it('lists members without personal data', async () => {
	const mock = respond({
		members: { data: [{ ...named, designation: 'Owner' }] },
	});
	await expect(api.members.list(page)).resolves.toEqual({
		members: [{ id: '7', designation: 'Owner' }],
	});
	verify(mock, '/organizations/5/members?page=23');
});
it('lists servers', async () => {
	const mock = respond({ servers: { data: [named] } });
	await expect(api.servers.list(page)).resolves.toEqual({
		servers: [projected],
	});
	verify(mock, '/organizations/5/servers?pagination=1&page=23');
});
it('keeps every timezone', async () => {
	const mock = respond(
		Object.fromEntries(
			Array.from({ length: 25 }, (_, i) => ['Area/Zone' + i, 'Zone ' + i]),
		),
	);
	const { timezones } = await api.timezones.list({});
	expect(timezones[24]).toEqual({ id: 'Area/Zone24', label: 'Zone 24' });
	verify(mock, '/timezone');
});
it('keeps every language', async () => {
	const mock = respond({
		languages: Array.from({ length: 25 }, (_, i) => ({
			language: 'lang' + i,
			english_name: 'Language ' + i,
		})),
	});
	const { languages } = await api.languages.list({});
	expect(languages[24]).toEqual({ code: 'lang24', name: 'Language 24' });
	verify(mock, '/wp/languages');
});
it('rejects invalid input before HTTP', async () => {
	const mock = respond({});
	await expect(api.servers.list({ ...org, page: -1 })).rejects.toThrow(
		'Invalid ServerAvatar input',
	);
	await expect(api.backups.destroy({ ...org, ids: [] })).rejects.toThrow(
		'Invalid ServerAvatar input',
	);
	expect(mock).not.toHaveBeenCalled();
});
it('distinguishes empty pages from malformed rows', async () => {
	respond({ servers: { data: [] } });
	await expect(api.servers.list(org)).resolves.toEqual({ servers: [] });
	respond({ servers: { data: [{ id: 5 }] } });
	await expect(api.servers.list(org)).rejects.toThrow(
		'Invalid ServerAvatar response',
	);
});
