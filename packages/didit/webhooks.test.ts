import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { didit } from './index';
import { diditWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

const now = Math.floor(Date.now() / 1000);
function fixture(webhook_type: string) {
	const expected = {
		webhook_type,
		event_id: 'event_1',
		timestamp: now,
		session_id: 'session_1',
		vendor_user_id: 'user_1',
		vendor_business_id: 'business_1',
		transaction_id: 'txn_1',
		status: 'Approved',
	};
	return {
		expected,
		payload: {
			...expected,
			vendor_data: 'private',
			decision: { name: 'private' },
		},
	};
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(rawBody: string) {
	return {
		rawBody,
		headers: {
			'x-signature': createHmac('sha256', secret).update(rawBody).digest('hex'),
			'x-timestamp': String(now),
		},
		query: {},
		url: 'https://example.test',
	};
}
const routes = [
	['status.updated', 'session.statusUpdated'],
	['data.updated', 'session.dataUpdated'],
	['user.status.updated', 'user.statusUpdated'],
	['user.data.updated', 'user.dataUpdated'],
	['business.status.updated', 'business.statusUpdated'],
	['business.data.updated', 'business.dataUpdated'],
	['transaction.created', 'transaction.created'],
	['transaction.status.updated', 'transaction.statusUpdated'],
	['travel_rule.status.updated', 'travelRule.statusUpdated'],
	['workflow.compliance_changed', 'workflow.complianceChanged'],
	[
		'transaction_rule_suggestions.created',
		'transactionRuleSuggestions.created',
	],
	['auth.signup', 'auth.signup'],
	['auth.login', 'auth.login'],
	['auth.login_failed', 'auth.loginFailed'],
	['auth.password_reset_requested', 'auth.passwordResetRequested'],
	['auth.password_reset_completed', 'auth.passwordResetCompleted'],
	['auth.mfa_changed', 'auth.mfaChanged'],
	['auth.new_device', 'auth.newDevice'],
	['auth.account_locked', 'auth.accountLocked'],
	['investigator.report.ready', 'investigator.reportReady'],
	['investigator.decision.automated', 'investigator.decisionAutomated'],
	['investigator.decision.overridden', 'investigator.decisionOverridden'],
	['investigator.decision.contested', 'investigator.decisionContested'],
	['investigator.question.raised', 'investigator.questionRaised'],
	['investigator.automation.paused', 'investigator.automationPaused'],
	['investigator.rfi.answered', 'investigator.rfiAnswered'],
	['investigator.rfi.overdue', 'investigator.rfiOverdue'],
	['investigator.drift.detected', 'investigator.driftDetected'],
	['investigator.sla.breached', 'investigator.slaBreached'],
	['investigator.qa.failed', 'investigator.qaFailed'],
	['investigator.external.report.ready', 'investigator.externalReportReady'],
	['bank.link.completed', 'bank.linkCompleted'],
	['bank.link.cancelled', 'bank.linkCancelled'],
	['bank.link.expired', 'bank.linkExpired'],
	['bank.link.failed', 'bank.linkFailed'],
	['bank.connection.created', 'bank.connectionCreated'],
	['bank.connection.updated', 'bank.connectionUpdated'],
	['bank.connection.consent_expiring', 'bank.connectionConsentExpiring'],
	['bank.connection.renewal_required', 'bank.connectionRenewalRequired'],
	['bank.connection.renewed', 'bank.connectionRenewed'],
	['bank.connection.revoked', 'bank.connectionRevoked'],
	['bank.connection.deleted', 'bank.connectionDeleted'],
	['bank.connection.history_complete', 'bank.connectionHistoryComplete'],
	['bank.data.updated', 'bank.dataUpdated'],
	['bank.sync.completed', 'bank.syncCompleted'],
	['bank.sync.failed', 'bank.syncFailed'],
	['bank.sync.recovered', 'bank.syncRecovered'],
	['message.status.updated', 'message.statusUpdated'],
	['message.received', 'message.received'],
	['contact.consent.updated', 'contact.consentUpdated'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(diditWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [didit()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'didit',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'didit',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('status.updated');
it('rejects altered bytes, missing or ambiguous headers and wrong secrets', () => {
	const req = signed(JSON.stringify(payload, null, 2));
	expect(
		webhookContract.verify(
			{ ...req, rawBody: JSON.stringify(payload) },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	const duplicate = {
		...req.headers,
		'X-SIGNATURE': req.headers['x-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'x-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'didit');
		const app = createCorsair({
			plugins: [didit()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.didit.keys.issue_new_dek();
		await app.didit.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'didit',
			action: 'session.statusUpdated',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'didit',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(
			JSON.stringify({ webhook_type: 'status.updated', timestamp: now }),
		);
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'didit',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('rejects malformed digests and accepts mixed-case header names', () => {
	const req = signed(JSON.stringify(payload));
	const digest = req.headers['x-signature'];
	const verify = (value: string) =>
		webhookContract.verify(
			{
				...req,
				headers: {
					'X-SIGNATURE': value,
					'x-timestamp': req.headers['x-timestamp'],
				},
			},
			secret,
		);
	expect(verify(digest)).toBe(true);
	expect(verify(digest + '00')).toBe(false);
	expect(verify(digest + '%')).toBe(false);
	expect(verify('q'.repeat(64))).toBe(false);
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'didit');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				didit({
					webhookHooks: {
						session: {
							statusUpdated: {
								before(context, args) {
									calls.push('before');
									return {
										ctx: { ...context, key: 'hook-working-key' },
										args,
										passToAfter: 'verified',
									};
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									calls.push('after-' + marker);
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.didit.keys.issue_new_dek();
		await app.didit.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'didit' } as const;
		expect(
			(await processWebhook(app, forged, req.rawBody, undefined, hint))
				.response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await processWebhook(app, {}, req.rawBody, undefined, hint)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual([]);
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		calls.length = 0;
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					...hint,
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
	} finally {
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 456;
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			didit({
				webhookHooks: {
					session: {
						statusUpdated: {
							before(ctx, args) {
								args.payload.timestamp = edit;
								return { ctx: { ...ctx, key: 'hook-key' }, args };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const deliver = () =>
		processWebhook(app, {}, JSON.stringify(payload), undefined, {
			plugin: 'didit',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { timestamp: edit },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = -1;
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});
it('recognizes canonical V2 signatures across rotation and refuses envelope-only authentication', () => {
	const value = {
		timestamp: now,
		webhook_type: 'status.updated',
		details: [{ z: 1, a: 'café' }],
	};
	const body = JSON.stringify({
		details: [{ a: 'café', z: 1 }],
		timestamp: now,
		webhook_type: 'status.updated',
	});
	const digest = createHmac('sha256', secret).update(body).digest('hex');
	const req = signed(JSON.stringify(value, null, 2));
	for (const field of ['x-signature-v2', 'x-signature-v2-previous']) {
		const headers = { [field]: digest, 'x-timestamp': String(now) };
		expect(webhookContract.verify({ ...req, headers }, secret)).toBe(true);
		expect(
			webhookContract.verify(
				{ ...req, headers, rawBody: req.rawBody.replace('café', 'coffee') },
				secret,
			),
		).toBe(false);
	}
	expect(
		webhookContract.verify(
			{
				...req,
				headers: { 'x-signature-simple': digest, 'x-timestamp': String(now) },
			},
			secret,
		),
	).toBe(false);
});
it('rejects stale deliveries and relabelled timestamps', () => {
	for (const timestamp of [now - 360, now + 360]) {
		const req = signed(JSON.stringify({ ...payload, timestamp }));
		expect(webhookContract.verify(req, secret)).toBe(false);
		expect(
			webhookContract.verify(
				{
					...req,
					headers: { ...req.headers, 'x-timestamp': String(timestamp) },
				},
				secret,
			),
		).toBe(false);
	}
});

it.each([
	['{"large":9007199254740993}', '{"large":9007199254740993}'],
	[
		'{"fraction":0.00001,"negative":-1.5e-7,"whole":87.0}',
		'{"fraction":1e-05,"negative":-1.5e-07,"whole":87}',
	],
	['{"😀":1,"ﬀ":2,"2":1,"10":0}', '{"10":0,"2":1,"ﬀ":2,"😀":1}'],
])('verifies the V2 encoding for %s', (source, canonical) => {
	const rawBody = `{"timestamp":${now},"metadata":${source}}`;
	const bytes = `{"metadata":${canonical},"timestamp":${now}}`;
	const mac = createHmac('sha256', secret).update(bytes).digest('hex');
	const req = {
		...signed(rawBody),
		headers: { 'x-timestamp': String(now), 'x-signature-v2': mac },
	};
	expect(webhookContract.verify(req, secret)).toBe(true);
	expect(
		webhookContract.verify(
			{ ...req, rawBody: rawBody.replace('metadata', 'changed') },
			secret,
		),
	).toBe(false);
});
it('never accepts a rounded integer in place of the signed one', () => {
	const rawBody = `{"timestamp":${now},"metadata":9007199254740993}`;
	const bytes = `{"metadata":9007199254740992,"timestamp":${now}}`;
	const mac = createHmac('sha256', secret).update(bytes).digest('hex');
	expect(
		webhookContract.verify(
			{
				...signed(rawBody),
				headers: { 'x-timestamp': String(now), 'x-signature-v2': mac },
			},
			secret,
		),
	).toBe(false);
});
it('passes bank and investigator routing data to hooks without private reports', async () => {
	type Observed =
		| ReturnType<
				(typeof diditWebhookSchemas)['bank.linkCompleted']['payload']['parse']
		  >
		| ReturnType<
				(typeof diditWebhookSchemas)['investigator.reportReady']['payload']['parse']
		  >;
	const seen: (Observed | undefined)[] = [];
	const app = createCorsair({
		plugins: [
			didit({
				webhookHooks: {
					bank: {
						linkCompleted: {
							before(ctx, args) {
								seen.push(args.payload);
								return { ctx, args };
							},
							after(_ctx, res) {
								seen.push(res.data);
							},
						},
					},
					investigator: {
						reportReady: {
							before(ctx, args) {
								seen.push(args.payload);
								return { ctx, args };
							},
							after(_ctx, res) {
								seen.push(res.data);
							},
						},
					},
				},
			}),
		],
	});
	const bank = {
		...fixture('bank.link.completed').expected,
		data: {
			link_id: 'link',
			connection_id: null,
			connection_ids: ['a', 'b'],
			status: 'completed',
		},
	};
	const report = {
		...fixture('investigator.report.ready').expected,
		run_id: 'r',
		item: { id: 's', kind: 'session' },
		ready_to_accept: false,
		questions: 0,
	};
	for (const body of [
		{ ...bank, data: { ...bank.data, report: 'private' }, run_id: 'ignore' },
		{
			...report,
			item: { ...report.item, email: 'private' },
			action: 'ignore',
			data: { link_id: 'ignore' },
		},
	]) {
		await processWebhook(app, {}, JSON.stringify(body), undefined, {
			plugin: 'didit',
			hubVerified: true,
		});
	}
	expect(seen).toEqual([bank, bank, report, report]);
});

it.each([
	['investigator.decision.automated', { decided_by: 'investigator' }],
	[
		'investigator.decision.overridden',
		{
			decided_by: 'human',
			overrode: 'automated',
			override_category: 'manual',
			previous_status: 'Declined',
		},
	],
] as const)(
	'preserves %s decision fields in both hooks without private narratives',
	async (webhook_type, details) => {
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			plugins: [
				didit({
					webhookHooks: {
						investigator: {
							decisionAutomated: {
								before(ctx, args) {
									before(args.payload);
									return { ctx, args };
								},
								after(_ctx, res) {
									after(res.data);
								},
							},
							decisionOverridden: {
								before(ctx, args) {
									before(args.payload);
									return { ctx, args };
								},
								after(_ctx, res) {
									after(res.data);
								},
							},
						},
					},
				}),
			],
		});
		const expected = {
			...fixture(webhook_type).expected,
			run_id: 'r',
			queue: 'kyc',
			item: { kind: 'session', id: 's' },
			recommendation: 'approve',
			confidence: 0.93,
			provenance: {
				engine: 'v1',
				agent_version: '1',
				policy_version: 4,
				model_id: 'm',
			},
			outcome: 'approved',
			action: 'approve',
			final_status: 'Approved',
			agreed: true,
			...details,
		};
		const payload = {
			...expected,
			provenance: { ...expected.provenance, private: 'ignore' },
			comment: 'private',
			ready_to_accept: true,
			decision: { email: 'private' },
		};
		const result = await processWebhook(
			app,
			{},
			JSON.stringify(payload),
			undefined,
			{ plugin: 'didit', hubVerified: true },
		);
		expect(result.response?.success).toBe(true);
		expect(before).toHaveBeenCalledWith(expected);
		expect(after).toHaveBeenCalledWith(expected);
	},
);
