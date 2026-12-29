import { createCorsair } from 'corsair/core';
import { msg91EndpointMeta } from './endpoints';
import { msg91 } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [msg91({ key, permissions: { mode: 'open' } })],
}).msg91.api;
const readonly = createCorsair({
	plugins: [msg91({ key, permissions: { mode: 'readonly' } })],
}).msg91.api;
it('campaign.runCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaign.runCampaign>[0] = {
		campaign_slug: 'campaign_slug_1',
		body: { data: { sendTo: [{ to: [{ name: 'Example' }] }] } },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['campaign.runCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaign.runCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaign.runCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/campaign/api/campaigns/campaign_slug_1/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.createNewTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.email.createNewTemplate>[0] = {
		body: {
			name: 'Example',
			slug: 'slug_1',
			subject: 'subject_1',
			body: 'Example',
		},
	};
	const expected = {
		status: 'success',
		data: {
			versions: [
				{
					id: 1,
					text_plain: null,
					amp_html: null,
					files: null,
					description: null,
					deleted_at: null,
					reason_id: null,
					meta: { matched_keywords: { body: { '2': { hello: 1 } } } },
				},
			],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['email.createNewTemplate'].riskLevel).toBe('write');
	await expect(readonly.email.createNewTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.createNewTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/email/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.emailValidation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.emailValidation>[0] = {
		body: { email: 'member@example.com' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['email.emailValidation'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.emailValidation(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.emailValidation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/email/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.sendEmail sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.sendEmail>[0] = {
		body: {
			recipients: [
				{
					variables: { company: 'Acme', lines: [{ count: 2 }] },
					to: [{ email: 'member@example.com' }],
				},
			],
			from: { email: 'member@example.com' },
			domain: 'domain_1',
			template_id: 'template_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['email.sendEmail'].riskLevel).toBe('destructive');
	await expect(readonly.email.sendEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.sendEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/email/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.sendEmailWithHandlebars sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.sendEmailWithHandlebars>[0] = {
		body: {
			recipients: [
				{
					variables: { company: 'Acme', lines: [{ count: 2 }] },
					to: [{ name: 'Example' }],
				},
			],
			from: { name: 'Example' },
			domain: 'domain_1',
			template_id: 'template_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['email.sendEmailWithHandlebars'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.email.sendEmailWithHandlebars(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.sendEmailWithHandlebars(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/email/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.assignTicket sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.hello.assignTicket>[0] = {
		body: { type: 'type_1' },
	};
	const expected = { message: 'message_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.assignTicket'].riskLevel).toBe('write');
	await expect(readonly.hello.assignTicket(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.assignTicket(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/ticket-assign/',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.createDraftEmail sends POST with write permissions', async () => {
	const args: Parameters<typeof api.hello.createDraftEmail>[0] = {
		chat_id: 'chat_1',
		body: {
			message_type: 'message_type_1',
			content: { formValue: { text: 'Example' } },
		},
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.createDraftEmail'].riskLevel).toBe('write');
	await expect(readonly.hello.createDraftEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.createDraftEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/draft/mail/chat_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.createUpdate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.hello.createUpdate>[0] = {
		chat_Id: 'chat_1',
		body: { message_type: 'message_type_1', content: { text: 'Example' } },
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.createUpdate'].riskLevel).toBe('write');
	await expect(readonly.hello.createUpdate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.createUpdate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/draft/whatsapp/chat_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.deleteDraft sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.hello.deleteDraft>[0] = {
		chat_id: 'chat_1',
		draft_id: 'draft_1',
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.deleteDraft'].riskLevel).toBe('destructive');
	await expect(readonly.hello.deleteDraft(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.deleteDraft(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/whatsapp/chat_1/draft_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.deleteDraftEmail sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.hello.deleteDraftEmail>[0] = {
		chat_id: 'chat_1',
		draft_id: 'draft_1',
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.deleteDraftEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.hello.deleteDraftEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.deleteDraftEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/mail/chat_1/draft_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.emailInboxList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.emailInboxList>[0] = {
		page_size: 'page_size_1',
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.emailInboxList'].riskLevel).toBe('read');
	expect(await api.hello.emailInboxList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/v2/inbox/all/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_size: ['page_size_1'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.getAgentTeamBot sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.getAgentTeamBot>[0] = {
		inbox_id: 'inbox_1',
	};
	const expected = { response: { message: 'message_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.getAgentTeamBot'].riskLevel).toBe('read');
	expect(await api.hello.getAgentTeamBot(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/inboxes/inbox_1/participants',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.getDraft sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.getDraft>[0] = {
		origin: 'origin_1',
		chat_id: 'chat_1',
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.getDraft'].riskLevel).toBe('read');
	expect(await api.hello.getDraft(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/v2/draft/origin_1/chat_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.getSaveFilterListByFilterId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.getSaveFilterListByFilterId>[0] = {
		filterId: 'filterid_1',
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.getSaveFilterListByFilterId'].riskLevel).toBe(
		'read',
	);
	expect(await api.hello.getSaveFilterListByFilterId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/saved-filter/filterid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.getTickets sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.getTickets>[0] = {};
	const expected = { chat_channels: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.getTickets'].riskLevel).toBe('read');
	expect(await api.hello.getTickets(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/tickets/tickets/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.helloMailSend sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.hello.helloMailSend>[0] = {
		body: {
			message_type: 'message_type_1',
			to: '+12025550123',
			inbox_id: 1,
			content: { text: 'Example' },
		},
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.helloMailSend'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.hello.helloMailSend(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.helloMailSend(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/v2/send/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.mailTicketList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.mailTicketList>[0] = {
		page_size: 'page_size_1',
	};
	const expected = { chat_channels: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.mailTicketList'].riskLevel).toBe('read');
	expect(await api.hello.mailTicketList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/v2/mail-channel/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_size: ['page_size_1'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.savedFilterList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hello.savedFilterList>[0] = {};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.savedFilterList'].riskLevel).toBe('read');
	expect(await api.hello.savedFilterList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/saved-filter/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('hello.statechangeapi sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.hello.statechangeapi>[0] = {
		body: { ticket_id: [1], new_state: 'new_state_1' },
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.statechangeapi'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.hello.statechangeapi(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.statechangeapi(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/v2/mail-channel/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.updateDraftEmail sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.hello.updateDraftEmail>[0] = {
		chat_id: 'chat_1',
		draft_id: 'draft_1',
		body: { message_type: 'message_type_1', content: { message_id: 1 } },
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.updateDraftEmail'].riskLevel).toBe('write');
	await expect(readonly.hello.updateDraftEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.updateDraftEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/draft/mail/chat_1/draft_1/',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('hello.updateDraftWhatsapp sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.hello.updateDraftWhatsapp>[0] = {
		chat_id: 'chat_1',
		draft_id: 'draft_1',
		body: { message_type: 'message_type_1', content: { text: 'Example' } },
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['hello.updateDraftWhatsapp'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.hello.updateDraftWhatsapp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hello.updateDraftWhatsapp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/hello/draft/whatsapp/chat_1/draft_1/',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('otp.editOtpTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.otp.editOtpTemplate>[0] = {
		body: { templateId: 'templateid_1', template: 'template_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otp.editOtpTemplate'].riskLevel).toBe('write');
	await expect(readonly.otp.editOtpTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otp.editOtpTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/otp/updateOtpTemplate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('otp.otpAnalytics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.otp.otpAnalytics>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otp.otpAnalytics'].riskLevel).toBe('read');
	expect(await api.otp.otpAnalytics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/report/analytics/p/otp',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('otp.sendOtp sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.otp.sendOtp>[0] = {
		template_id: 'template_1',
		mobile: 'mobile_1',
		body: { Param1: 'param1_1' },
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otp.sendOtp'].riskLevel).toBe('destructive');
	await expect(readonly.otp.sendOtp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otp.sendOtp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/otp',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ template_id: ['template_1'], mobile: ['mobile_1'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('otp.verifyOtp sends GET with destructive permissions', async () => {
	const args: Parameters<typeof api.otp.verifyOtp>[0] = {
		otp: 'otp_1',
		mobile: 'mobile_1',
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otp.verifyOtp'].riskLevel).toBe('destructive');
	await expect(readonly.otp.verifyOtp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otp.verifyOtp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/otp/verify',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ otp: ['otp_1'], mobile: ['mobile_1'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('otpWidget.retryOtp sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.otpWidget.retryOtp>[0] = {
		body: { widgetId: 'widgetid_1', reqId: 'reqid_1' },
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otpWidget.retryOtp'].riskLevel).toBe('destructive');
	await expect(readonly.otpWidget.retryOtp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otpWidget.retryOtp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/widget/retryOtp',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('otpWidget.sendOtp sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.otpWidget.sendOtp>[0] = {
		body: { widgetId: 'widgetid_1', identifier: '+12025550123' },
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otpWidget.sendOtp'].riskLevel).toBe('destructive');
	await expect(readonly.otpWidget.sendOtp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otpWidget.sendOtp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/widget/sendOtp',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('otpWidget.verifyOtp sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.otpWidget.verifyOtp>[0] = {
		body: { widgetId: 'widgetid_1', reqId: 'reqid_1', otp: 'otp_1' },
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['otpWidget.verifyOtp'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.otpWidget.verifyOtp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.otpWidget.verifyOtp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/widget/verifyOtp',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('rcs.checkRcsPrepaidBalance sends POST with read permissions', async () => {
	const args: Parameters<typeof api.rcs.checkRcsPrepaidBalance>[0] = {
		body: { service: 'service_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['rcs.checkRcsPrepaidBalance'].riskLevel).toBe(
		'read',
	);
	expect(await api.rcs.checkRcsPrepaidBalance(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/subscriptions/fetchPrepaidBalance',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('segmento.filtersearchContact sends POST with read permissions', async () => {
	const args: Parameters<typeof api.segmento.filtersearchContact>[0] = {
		phonebook_id: 'phonebook_1',
		body: { pageNo: 1 },
	};
	const expected = { data: { data: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['segmento.filtersearchContact'].riskLevel).toBe(
		'read',
	);
	expect(await api.segmento.filtersearchContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/segmento/api/v1/phonebooks/phonebook_1/contacts/filters',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.getTemplateVersions sends POST with write permissions', async () => {
	const args: Parameters<typeof api.sms.getTemplateVersions>[0] = {
		body: { template_id: 'template_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['sms.getTemplateVersions'].riskLevel).toBe('write');
	await expect(readonly.sms.getTemplateVersions(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.getTemplateVersions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/sms/getTemplateVersions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.listSmsTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.listSmsTemplates>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['sms.listSmsTemplates'].riskLevel).toBe('read');
	expect(await api.sms.listSmsTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('sms.markDefault sends GET with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.markDefault>[0] = {
		id: 'example_1',
		template_id: 'template_1',
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['sms.markDefault'].riskLevel).toBe('destructive');
	await expect(readonly.sms.markDefault(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.markDefault(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/sms/markActive',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'], template_id: ['template_1'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('sms.sendSms sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.sendSms>[0] = {
		body: { template_id: 'template_1', recipients: [{ mobiles: 'mobiles_1' }] },
	};
	const expected = { type: 'type_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['sms.sendSms'].riskLevel).toBe('destructive');
	await expect(readonly.sms.sendSms(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.sendSms(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/flow',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('voice.clickToCall sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.voice.clickToCall>[0] = {
		body: {
			caller_id: 'caller_1',
			destination: 'destination_1',
			destinationB: ['destinationb_1'],
		},
	};
	const expected = { success: true } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['voice.clickToCall'].riskLevel).toBe('destructive');
	await expect(readonly.voice.clickToCall(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.voice.clickToCall(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/voice/call/ctc',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('voice.getCallRecording sends GET with read permissions', async () => {
	const args: Parameters<typeof api.voice.getCallRecording>[0] = {
		uuid: 'call-123',
		expiry: '3600',
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['voice.getCallRecording'].riskLevel).toBe('read');
	expect(await api.voice.getCallRecording(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/voice/call-recording/call-123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ expiry: ['3600'] });
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('voice.getCompanyAgents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.voice.getCompanyAgents>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['voice.getCompanyAgents'].riskLevel).toBe('read');
	expect(await api.voice.getCompanyAgents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/voice/company-agent-list/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('voice.sendVoiceSms sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.voice.sendVoiceSms>[0] = {
		body: { caller_id: 'caller_1', client_number: 'client_number_1' },
	};
	const expected = { status: 200 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(msg91EndpointMeta['voice.sendVoiceSms'].riskLevel).toBe('destructive');
	await expect(readonly.voice.sendVoiceSms(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.voice.sendVoiceSms(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/voice/call/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('voice.voiceLogs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.voice.voiceLogs>[0] = {};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['voice.voiceLogs'].riskLevel).toBe('read');
	expect(await api.voice.voiceLogs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/voice/call-logs/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.approveJoinRequests sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.approveJoinRequests>[0] = {
		group_id: 'group_1',
		body: { integrated_number: 'integrated_number_1' },
	};
	const expected = {
		status: { messaging_product: 'messaging_product_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.approveJoinRequests'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.approveJoinRequests(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.approveJoinRequests(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/group_1/join_requests',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.checkWhatsappPrepaidBalance sends POST with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.checkWhatsappPrepaidBalance>[0] = {
		body: { integrated_number: 'integrated_number_1', service: 'service_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		msg91EndpointMeta['whatsapp.checkWhatsappPrepaidBalance'].riskLevel,
	).toBe('read');
	expect(await api.whatsapp.checkWhatsappPrepaidBalance(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/subscriptions/fetchPrepaidBalance',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createGroup>[0] = {
		body: { integrated_number: 'integrated_number_1', subject: 'subject_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.createGroup'].riskLevel).toBe('write');
	await expect(readonly.whatsapp.createGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createWhatsappTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createWhatsappTemplate>[0] = {
		body: {
			integrated_number: 'integrated_number_1',
			template_name: 'template_name_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.createWhatsappTemplate'].riskLevel).toBe(
		'write',
	);
	await expect(
		readonly.whatsapp.createWhatsappTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createWhatsappTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/client-panel-template/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteGroup sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteGroup>[0] = {
		group_id: 'group_1',
		body: { integrated_number: 'integrated_number_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.deleteGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.deleteGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/group_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.directSend sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.directSend>[0] = {
		body: {
			integrated_number: 'integrated_number_1',
			recipient_number: 'recipient_number_1',
			content_type: 'content_type_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.directSend'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.directSend(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.directSend(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.directSendUtilityUrlButton sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.directSendUtilityUrlButton>[0] = {
		body: {
			integrated_number: 'integrated_number_1',
			recipient_number: 'recipient_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		msg91EndpointMeta['whatsapp.directSendUtilityUrlButton'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.directSendUtilityUrlButton(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.directSendUtilityUrlButton(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.editTemplate sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.editTemplate>[0] = {
		template_id: 'template_1',
		body: { integrated_number: 'integrated_number_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.editTemplate'].riskLevel).toBe('write');
	await expect(readonly.whatsapp.editTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.editTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/client-panel-template/template_1/',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.getGroupById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getGroupById>[0] = {
		group_id: 'group_1',
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.getGroupById'].riskLevel).toBe('read');
	expect(await api.whatsapp.getGroupById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/group_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getGroupByNumber sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getGroupByNumber>[0] = {};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.getGroupByNumber'].riskLevel).toBe('read');
	expect(await api.whatsapp.getGroupByNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.interactiveWaSendLocation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.interactiveWaSendLocation>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		msg91EndpointMeta['whatsapp.interactiveWaSendLocation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.interactiveWaSendLocation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.interactiveWaSendLocation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.interactiveWhatsappButtons sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.interactiveWhatsappButtons>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		msg91EndpointMeta['whatsapp.interactiveWhatsappButtons'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.interactiveWhatsappButtons(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.interactiveWhatsappButtons(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.interactiveWhatsappList sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.interactiveWhatsappList>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.interactiveWhatsappList'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.whatsapp.interactiveWhatsappList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.interactiveWhatsappList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.multipleProductCatalog sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.multipleProductCatalog>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.multipleProductCatalog'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.whatsapp.multipleProductCatalog(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.multipleProductCatalog(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.removeParticipants sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.removeParticipants>[0] = {
		group_id: 'group_1',
		body: {
			remove_participants: ['12025550123'],
			integrated_number: 'integrated_number_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.removeParticipants'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.removeParticipants(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.removeParticipants(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/group_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.resetGroupInviteLink sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.resetGroupInviteLink>[0] = {
		group_id: 'group_1',
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.resetGroupInviteLink'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.resetGroupInviteLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.resetGroupInviteLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/groups/group_1/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.sendMessageInText sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendMessageInText>[0] = {};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.sendMessageInText'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendMessageInText(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendMessageInText(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.sendMessageOnGroup sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendMessageOnGroup>[0] = {
		body: {
			integrated_number: 'integrated_number_1',
			recipient_number: 'recipient_number_1',
			content_type: 'content_type_1',
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.sendMessageOnGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendMessageOnGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendMessageOnGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendPaymentLinkViaWhatsappPayments sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.whatsapp.sendPaymentLinkViaWhatsappPayments
	>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		msg91EndpointMeta['whatsapp.sendPaymentLinkViaWhatsappPayments'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.sendPaymentLinkViaWhatsappPayments(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendPaymentLinkViaWhatsappPayments(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.singleProductCatalog sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.singleProductCatalog>[0] = {
		body: {
			recipient_number: 'recipient_number_1',
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			interactive: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.singleProductCatalog'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.singleProductCatalog(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.singleProductCatalog(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.templateBulk sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.templateBulk>[0] = {
		body: {
			integrated_number: 'integrated_number_1',
			content_type: 'content_type_1',
			payload: { type: 'type_1' },
		},
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.templateBulk'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.templateBulk(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.templateBulk(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.whatsappTypingIndicator sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.whatsappTypingIndicator>[0] = {
		body: { message_id: 'message_1' },
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.whatsappTypingIndicator'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.whatsapp.whatsappTypingIndicator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.whatsappTypingIndicator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.msg91.com/api/v5/whatsapp/typing-indicator/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.whatsappVoiceCall sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.whatsappVoiceCall>[0] = {
		body: { status: 'status_1' },
	};
	const expected = { message: 'message_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(msg91EndpointMeta['whatsapp.whatsappVoiceCall'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.whatsappVoiceCall(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.whatsappVoiceCall(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://control.msg91.com/api/v5/whatsapp/integrated-number/call-settings/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('authkey')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});

it('never turns participant removal into group deletion', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const participants of [undefined, [], [' ']]) {
		await expect(
			Reflect.apply(api.whatsapp.removeParticipants, undefined, [
				{
					group_id: 'group_1',
					body: {
						integrated_number: '12025550123',
						remove_participants: participants,
					},
				},
			]),
		).rejects.toThrow();
	}
	expect(wire).not.toHaveBeenCalled();
});
