import { ringcentralEndpointMeta } from './endpoints/catalog';
import {
	RingCentralManifestSchema,
	ringcentralDefinitions,
	ringcentralManifest,
	ringcentralOperations,
} from './endpoints/manifest';
import {
	getRingCentralInputSchema,
	getRingCentralOutputSchema,
	ringcentralDefinitionOutputSchema,
	ringcentralRequestSchemaOf,
} from './endpoints/openapi-schema';
import { RINGCENTRAL_OPERATION_IDS } from './endpoints/operation-types';

const ids = ringcentralOperations.map((operation) => operation.id);
const OPERATION_COUNT = 463;

describe('ringcentral-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			RingCentralManifestSchema.safeParse(ringcentralManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...RINGCENTRAL_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			ringcentralOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in ringcentralDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(ringcentralManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of ringcentralOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' && name === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('makes every upload take a file: a call with no file part is refused (Y59)', () => {
		const loose: string[] = [];
		for (const operation of ringcentralOperations) {
			if (operation.request !== 'multipart') continue;
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			const files = Object.entries(properties).filter(([, schema]) => {
				const items = schema.items as Record<string, unknown> | undefined;
				return schema.format === 'binary' || items?.format === 'binary';
			});
			if (!files.some(([name]) => required.has(name))) loose.push(operation.id);
			const input = getRingCentralInputSchema(operation.id).safeParse({
				accountId: '~',
				extensionId: '~',
			});
			if (input.success) loose.push(`${operation.id} (accepts no file)`);
		}
		expect(loose).toEqual([]);
	});

	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getRingCentralInputSchema(id);
				getRingCentralOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = ringcentralOperations.filter((o) => o.request === 'none');
		const withPath = bodyless.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(bodyless.length).toBeGreaterThan(200);
		expect(withPath.length).toBeGreaterThan(100);
		for (const operation of withPath) {
			expect(
				getRingCentralInputSchema(operation.id).safeParse({}).success,
			).toBe(false);
		}
		for (const operation of bodyless) {
			const result = getRingCentralInputSchema(operation.id).safeParse({
				__not_a_field__: 1,
			});
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objectRoutes = ringcentralOperations.filter((operation) => {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (ringcentralDefinitions[output.$ref] ?? {})
					: output;
			return (
				operation.response === 'json' &&
				resolved.type === 'object' &&
				resolved.properties !== undefined
			);
		});
		expect(objectRoutes.length).toBeGreaterThan(200);
		const failed = objectRoutes
			.filter(
				(operation) =>
					!getRingCentralOutputSchema(operation.id).safeParse({
						__added_later__: { nested: true },
					}).success,
			)
			.map((operation) => operation.id);
		expect(failed).toEqual([]);
		expect(
			getRingCentralOutputSchema('extensions.get').parse({
				__added_later__: { nested: true },
			}),
		).toMatchObject({ __added_later__: { nested: true } });
	});

	it('deletes every field left out of reads from what RingCentral sends (X6)', () => {
		const marked = Object.entries(ringcentralDefinitions)
			.map(([name, schema]) => [name, schema['x-corsair-omit']] as const)
			.filter((entry): entry is readonly [string, string[]] =>
				Array.isArray(entry[1]),
			);
		// Join passwords and host codes, PubNub channel keys and the webhook
		// verification token, voice call tokens, the
		// avatar CDN token, the video bridge host PIN and join link (it carries the
		// password), personal webinar join and cancel links, recording and chat links,
		// and incoming-webhook post links.
		expect(Object.fromEntries(marked)).toEqual({
			AvatarOwnerModel: ['avatarToken'],
			BridgePstnPinsOutput: ['host'],
			BridgeResponse: ['discovery'],
			BridgeResponseSecurity: ['password'],
			CallSession: ['voiceCallToken'],
			CallSessionObject: ['voiceCallToken'],
			CloudRecordingOutput: ['url', 'mediaLink'],
			GetConferencingInfoResponse: ['hostCode'],
			InviteeGeneratedModel: ['joinUri', 'phoneParticipantCode'],
			InviteeModel: ['avatarToken'],
			InviteeResource: ['joinUri', 'phoneParticipantCode'],
			NotificationDeliveryMode: [
				'encryptionKey',
				'secretKey',
				'subscriberKey',
				'verificationToken',
			],
			ParticipantBaseModel: ['avatarToken'],
			ParticipantExtendedModel: ['avatarToken'],
			ParticipantReducedModel: ['avatarToken'],
			PubNubDeliveryMode: ['subscriberKey', 'secretKey', 'encryptionKey'],
			RecordingAdminExtendedItemModel: ['recordingSharedUri'],
			RecordingExtendedModel: ['recordingSharedUri'],
			RecordingItemExtendedModel: ['recordingSharedUri'],
			RecordingSharingModel: ['recordingSharedUri'],
			RegistrantBaseModel: ['cancellationUri', 'joinUri'],
			RegistrantBaseModelWithQuestionnaire: ['cancellationUri', 'joinUri'],
			RegistrantMinimalModel: ['joinUri', 'cancellationUri'],
			RegistrantModelResponsePostWithQuestionnaire: [
				'cancellationUri',
				'joinUri',
			],
			RegistrantModelWithQuestionnaire: ['cancellationUri', 'joinUri'],
			SessionGlobalListEntry: ['hostJoinUri'],
			TMWebhookInfoOutput: ['uri'],
			WcsSessionBaseModel: ['hostJoinUri'],
			WcsSessionGeneratedModel: [
				'videoBridgePassword',
				'videoBridgePstnPassword',
			],
			WcsSessionResource: [
				'hostJoinUri',
				'videoBridgePassword',
				'videoBridgePstnPassword',
			],
			WcsSessionWithLocaleCodeModel: ['hostJoinUri'],
			WcsWebinarSettingsModelOutput: ['password'],
			WebinarSettingsModel: ['password'],
		});
		for (const [name, fields] of marked) {
			const sent = Object.fromEntries(
				fields.map((field) => [field, 'sent-by-ringcentral']),
			);
			const parsed = ringcentralDefinitionOutputSchema(name).parse({
				id: '1306488004',
				...sent,
			});
			expect([name, parsed]).toEqual([name, { id: '1306488004' }]);
		}
	});

	it('returns no field named like a credential unless it is listed here as safe (Y27)', () => {
		const SECRET =
			/pass|secret|otp|passcode|signature|(^|[a-z])pin($|[A-Z])|^pins?$|(key|token|secret)$/i;
		// Not credentials: grouping and parameter keys, paging and sync cursors,
		// a flag saying a bridge has a password, SIP and shipping objects (their
		// password field is dropped above), and the participants' dial-in PIN
		// that meeting invitations carry (the host PIN is dropped).
		const SAFE = new Set([
			'AccountHistoryRecordDetailsParameters.key',
			'AggregationResponseRecord.key',
			'TimelineResponseRecord.key',
			'BridgeResponse.pins',
			'BridgeResponseSecurity.passwordProtected',
			// Only devices.getSipInfo and devices.registerSip return SIP info: the
			// SIP credential is what they are for, so both are destructive.
			'SipInfoResource.password',
			'SipInfoResponse.password',
			'CreateSipRegistrationResponse.sipInfo',
			'CreateSipRegistrationResponse.sipInfoPstn',
			'DeviceResource.shipping',
			'SipRegistrationDeviceInfo.shipping',
			'GetAccountInfoResponse.signupInfo',
			'ScimProviderConfig.changePassword',
			'CallLogSyncInfo.syncToken',
			'SyncInfo.syncToken',
			'SyncInfoMessages.syncToken',
			'NonEnumeratedPagingModel.pageToken',
			'NonEnumeratedPagingModel.nextPageToken',
			'NonEnumeratedPagingModel.previousPageToken',
			'NonEnumeratedPagingModel.firstPageToken',
			'Paging.currentPageToken',
			'Paging.nextPageToken',
			'PagingResource.pageToken',
			'PagingResource.firstPageToken',
			'PagingResource.previousPageToken',
			'PagingResource.nextPageToken',
			'RcwPagingForwardModel.pageToken',
			'RcwPagingForwardModel.nextPageToken',
			'RcwPagingForwardModel.previousPageToken',
			'TMNavigationInfo.prevPageToken',
			'TMNavigationInfo.nextPageToken',
		]);
		const reachable = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (key === '$ref' && typeof inner === 'string') {
					if (reachable.has(inner)) continue;
					reachable.add(inner);
					visit(ringcentralDefinitions[inner]);
				} else visit(inner);
			}
		};
		for (const operation of ringcentralOperations) visit(operation.output);
		const named: string[] = [];
		for (const name of reachable) {
			const definition = ringcentralDefinitions[name] as
				| { properties?: Record<string, unknown> }
				| undefined;
			for (const field of Object.keys(definition?.properties ?? {})) {
				const path = `${name}.${field}`;
				if (SECRET.test(field) && !SAFE.has(path)) named.push(path);
			}
		}
		expect(named).toEqual([]);
	});
});

describe('request schemas (Y36)', () => {
	const sms = {
		accountId: '~',
		extensionId: '~',
		from: { phoneNumber: '+16505550100' },
		to: [{ phoneNumber: '+14155550123' }],
		text: 'Your cleaning is confirmed for Thursday at 3 PM.',
	};

	it('refuses an unknown key at the top and at any depth', () => {
		const schema = getRingCentralInputSchema('sms.send');
		expect(schema.safeParse(sms).success).toBe(true);
		expect(schema.safeParse({ ...sms, priority: 'High' }).success).toBe(false);
		expect(
			schema.safeParse({
				...sms,
				from: { phoneNumber: '+16505550100', nickname: 'Front desk' },
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				...sms,
				to: [{ phoneNumber: '+14155550123', label: 'mobile' }],
			}).success,
		).toBe(false);
	});

	it('checks an address against each country form, keys included', () => {
		// EmergencyAddressInfo is allOf [anyOf [Default, Au, Fr], {syncStatus}].
		const schema = getRingCentralInputSchema('switches.create');
		const base = {
			accountId: '~',
			chassisId: '00:1a:2b:3c:4d:5e',
			port: '14',
			name: 'Floor 2 switch',
		};
		const us = {
			countryId: '1',
			stateId: '16',
			city: 'Belmont',
			street: '20 Davis Drive',
			zip: '94002',
		};
		const au = {
			countryId: '15',
			city: 'Sydney',
			buildingNumber: '1',
			street: 'Martin Place',
			streetType: 'Place',
			zip: '2000',
		};
		expect(schema.safeParse({ ...base, emergencyAddress: us }).success).toBe(
			true,
		);
		expect(schema.safeParse({ ...base, emergencyAddress: au }).success).toBe(
			true,
		);
		expect(
			schema.safeParse({
				...base,
				emergencyAddress: { ...us, floor: '2' },
			}).success,
		).toBe(false);
	});
});

describe('video bridges (Y28)', () => {
	it('drops the password and the join link that carries it', () => {
		// Field examples from the spec's BridgeResponse schema: discovery.web
		// embeds password.joinQuery as `pw`, so dropping the password alone leaks it.
		const sent = {
			id: 'iad41-c04-ndb256065cf14ae6a1832389d9c2e',
			name: 'Weekly Meeting with Joseph',
			type: 'Instant',
			host: { accountId: '664287016', extensionId: '664307016' },
			pins: {
				pstn: { host: '432331057631', participant: '013409241367' },
				aliases: ['joseph1990', 'qa_team_2_lead'],
			},
			security: {
				passwordProtected: true,
				password: {
					plainText: 'Wq123ygs15',
					pstn: '7492486829',
					joinQuery: '99e4f8e6a241fc71279449a9c8f46eef',
				},
				noGuests: false,
				sameAccount: false,
			},
			discovery: {
				web: 'https://v.ringcentral.com/join/018209241352?pw=99e4f8e6a241fc71279449a9c8f46eef',
			},
		};
		const parsed = getRingCentralOutputSchema('videoBridges.get').parse(sent);
		const text = JSON.stringify(parsed);
		for (const secret of [
			'Wq123ygs15',
			'7492486829',
			'99e4f8e6a241fc71279449a9c8f46eef',
			'432331057631',
		]) {
			expect(text).not.toContain(secret);
		}
		expect(parsed).toMatchObject({
			id: 'iad41-c04-ndb256065cf14ae6a1832389d9c2e',
			pins: { pstn: { participant: '013409241367' } },
			security: { passwordProtected: true },
		});
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = ringcentralOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = ringcentralOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					ringcentralEndpointMeta[o.id as keyof typeof ringcentralEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'analytics.aggregateCalls',
			'analytics.callsTimeline',
			'auditTrail.search',
			'directory.search',
			'phoneNumbers.parse',
			'scimUsers.search',
			'switches.validateMany',
			'wirelessPoints.validateMany',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					ringcentralEndpointMeta[id as keyof typeof ringcentralEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('allOf members that only add required (Y95)', () => {
	it('folds them into the object, so {} and an unknown key are refused', () => {
		const schema = ringcentralRequestSchemaOf({
			allOf: [
				{
					type: 'object',
					properties: { title: { type: 'string' }, host: { type: 'string' } },
				},
				{ required: ['title'] },
				{ description: 'A webinar', readOnly: false },
			],
		});
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse({ title: 'Q3 review', hots: 'x' }).success).toBe(
			false,
		);
		expect(schema.safeParse({ title: 'Q3 review' }).success).toBe(true);
	});

	it("keeps the spec's own WcsWebinarRefModel required title", () => {
		const schema = ringcentralRequestSchemaOf({ $ref: 'WcsWebinarRefModel' });
		expect(schema.safeParse({}).success).toBe(false);
	});
});
