import { createCorsair } from 'corsair/core';
import { send } from './client';
import { metricool } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [
		metricool({ key: 'fixture', userId: '11', permissions: { mode: 'open' } }),
	],
}).metricool;
const answer = (body: object, status = 200) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));
const call = (index: number) => {
	const [address, init] = mock.mock.calls[index]!;
	return {
		url: new URL(String(address)),
		method: init?.method,
		body: init?.body ? JSON.parse(String(init.body)) : undefined,
	};
};
const post = {
	id: 7,
	uuid: '3f1b6c0e',
	text: 'Old text',
	draft: true,
	creationDate: { dateTime: '2026-11-01T10:00:00', timezone: 'Europe/Madrid' },
	providers: [{ network: 'facebook' }],
};

it('changes one field of a post and keeps the others', async () => {
	answer({ data: post });
	answer({ data: { ...post, text: 'New text' } });
	await api.posts.update({ blogId: 5, id: 7, text: 'New text' });
	expect(call(0)).toMatchObject({ method: 'GET', body: undefined });
	const { url, method, body } = call(1);
	expect(method).toBe('PUT');
	expect(url.pathname).toBe('/api/v2/scheduler/posts/7');
	expect(url.searchParams.get('blogId')).toBe('5');
	expect(body).toEqual({ ...post, text: 'New text' });
});

it('reads undefined as left out, and keeps false, null and empty lists', async () => {
	answer({ data: { ...post, media: ['a'] } });
	answer({ data: post });
	await api.posts.update({
		blogId: 5,
		id: 7,
		text: undefined,
		draft: false,
		media: [],
	});
	expect(call(1).body).toEqual({ ...post, draft: false, media: [] });
});

it('does the same for a library post and a smart link', async () => {
	const kept = { id: 8, media: [{ url: 'https://example.org/a.jpg' }] };
	answer({ data: { ...kept, saveExternalMediaFiles: false } });
	answer({ data: { id: 8 } });
	await api.library.updatePost({
		blogId: 5,
		id: 8,
		saveExternalMediaFiles: true,
	});
	expect(call(1).body).toEqual({ ...kept, saveExternalMediaFiles: true });
	answer({ data: { id: 9, name: 'Old', slug: 'a', version: 2 } });
	answer({ data: { id: 9 } });
	await api.smartLinks.update({ blogId: 5, id: 9, name: 'New' });
	expect(call(3).body).toEqual({ id: 9, name: 'New', slug: 'a', version: 2 });
});

it('changes nothing when the record cannot be read first', async () => {
	answer({ data: {} });
	await expect(
		api.posts.update({ blogId: 5, id: 7, text: 'New' }),
	).rejects.toThrow('nothing was changed');
	answer({}, 404);
	await expect(
		api.posts.update({ blogId: 5, id: 7, text: 'New' }),
	).rejects.toMatchObject({ status: 404 });
	expect(mock).toHaveBeenCalledTimes(2);
});

it('names the changed fields of a dashboard as Metricool does', async () => {
	answer({ data: { id: 25 } });
	await api.dashboards.update({
		blogId: 5,
		dashboardId: 25,
		title: 'May',
		viewsGoal: 10,
		rollingDays: null,
		confirmContentRemoval: true,
	});
	const { url, body } = call(0);
	// The API file declares a list with one `fields` for each entry.
	expect(url.searchParams.getAll('fields')).toEqual([
		'title',
		'views_goal',
		'rolling_days',
	]);
	expect(url.searchParams.get('confirmContentRemoval')).toBe('true');
	expect(body).toEqual({ title: 'May', viewsGoal: 10, rollingDays: null });
});

it('takes null to clear an assignee or a state', async () => {
	answer({ data: { id: 7 } });
	await api.library.setAssignee({ blogId: 5, postId: 7, assigneeUserId: null });
	expect(call(0).body).toEqual({ assigneeUserId: null });
	answer({ data: { id: 7 } });
	await api.library.setState({ blogId: 5, postId: 7, stateId: null });
	expect(call(1).body).toEqual({ stateId: null });
});

it('saves every post of a thread as a draft', async () => {
	answer({ data: post });
	const { creationDate: publicationDate, providers } = post;
	const part = (text: string) => ({ text, publicationDate, providers });
	await api.posts.createDraft({
		blogId: 5,
		...part('One'),
		descendants: [
			{ ...part('Two'), autoPublish: true, descendants: [part('Three')] },
		],
	});
	const saved = (text: string) => ({ ...part(text), draft: true });
	expect(call(0).body).toEqual({
		...saved('One'),
		descendants: [
			{ ...saved('Two'), autoPublish: true, descendants: [saved('Three')] },
		],
	});
});

it('repeats only names of errors, never other words of the reply', async () => {
	answer(
		{
			title: 'DomainValidationException',
			code: '400',
			detail: { MISSING_FIRST_DM: 'Ana Perez has no message', 'Ana Perez': 1 },
		},
		400,
	);
	const known: Error = await api.brands.list({}).catch((error) => error);
	expect(known.message).toContain('DomainValidationException');
	expect(known.message).toContain('Check MISSING_FIRST_DM.');
	expect(known.message).not.toContain('Ana');
	answer({ title: 'acme-secret-campaign', code: 'AnaPerez' }, 400);
	const other: Error = await api.brands.list({}).catch((error) => error);
	expect(other.message).not.toMatch(/acme|Ana/);
});

it('hides the values in the address of a calendar', async () => {
	const url = 'https://example.org/a.ics?token=private';
	const open = 'https://example.org/[set]';
	answer({ data: [{ id: 1, url }] });
	expect(await api.calendars.list({ blogId: 5 })).toMatchObject({
		data: [{ url: open }],
	});
	answer({ data: { userCalendars: [{ id: 1, url }], blogCalendars: [] } });
	expect(await api.calendars.listAssigned({ blogId: 5 })).toMatchObject({
		data: { userCalendars: [{ url: open }] },
	});
	for (const path of [
		'calendar/ical/ana/private-abc/basic.ics',
		'owa/calendar/abc@example.org/abc/calendar.ics',
		'published/2/abc',
	]) {
		answer({ data: [{ id: 1, url: `https://example.org/${path}` }] });
		expect(await api.calendars.list({ blogId: 5 })).toMatchObject({
			data: [{ url: open }],
		});
	}
	const sent = mock.mock.calls.length;
	const calendar = {
		calendarType: 'ics',
		blogId: 5,
		aggregationFrom: 'blog',
	} as const;
	for (const marked of [open, encodeURI(open)])
		await expect(
			api.calendars.create({ ...calendar, url: marked }),
		).rejects.toThrow('Give the whole value');
	expect(mock).toHaveBeenCalledTimes(sent);
	// Only the address is shown with the mark, so a name can hold it.
	answer({ data: { id: 1, url } });
	await api.calendars.create({ ...calendar, url, name: 'Launch [set]' });
	expect(mock).toHaveBeenCalledTimes(sent + 1);
});

it('takes the user ID from a copied address, and names a wrong one', async () => {
	for (const userId of [
		'11',
		'https://app.metricool.com/home?blogId=5&userId=11',
		'https://app.metricool.com/home?userId=11&blogId=5',
	]) {
		answer([]);
		await send(JSON.stringify({ key: 'fixture', userId }), 'brands.list', {});
		expect(
			call(mock.mock.calls.length - 1).url.searchParams.get('userId'),
		).toBe('11');
	}
	const sent = mock.mock.calls.length;
	for (const userId of [
		'ana',
		'https://app.metricool.com/home?blogId=5',
		'https://app.metricool.com/home?userId=11x',
	])
		await expect(
			send(JSON.stringify({ key: 'fixture', userId }), 'brands.list', {}),
		).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(sent);
});

it('marks what gives access or publishes again as destructive', () => {
	const { endpointMeta } = metricool();
	for (const id of ['brands.restore', 'brands.getConnectLink'] as const)
		expect(endpointMeta?.[id]).toMatchObject({ riskLevel: 'destructive' });
});

it('loads a brand picture of 1 MB at most', async () => {
	const picture = (size: number) => ({
		base64: Buffer.alloc(size).toString('base64'),
		filename: 'logo.png',
		contentType: 'image/png',
	});
	await expect(
		api.brands.setPicture({ blogId: '5', picture: picture(1024 * 1024 + 1) }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	answer({ data: {} });
	await api.brands.setPicture({ blogId: '5', picture: picture(1024) });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('tries a read again only when Metricool names a short wait', async () => {
	const limited = (wait?: string) =>
		mock.mockResolvedValueOnce(
			new Response(null, {
				status: 429,
				headers: wait ? { 'Retry-After': wait } : {},
			}),
		);
	limited();
	await expect(api.brands.list({})).rejects.toThrow(
		'the monthly API calls of the plan are used up',
	);
	limited('86400');
	await expect(api.brands.list({})).rejects.toThrow('(429)');
	expect(mock).toHaveBeenCalledTimes(2);
	limited('0');
	answer([]);
	await expect(api.brands.list({})).resolves.toEqual([]);
	expect(mock).toHaveBeenCalledTimes(4);
});
