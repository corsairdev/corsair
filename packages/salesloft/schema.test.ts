import { SALESLOFT_ROUTE_ALIASES } from './client';
import { salesloftEndpointMeta } from './endpoints/catalog';
import {
	SalesloftManifestSchema,
	salesloftManifest,
	salesloftOperations,
} from './endpoints/manifest';
import {
	getSalesloftInputSchema,
	getSalesloftOutputSchema,
	salesloftInputFields,
} from './endpoints/openapi-schema';
import { SALESLOFT_OPERATION_IDS } from './endpoints/operation-types';

const ids = salesloftOperations.map((operation) => operation.id);
// 201 routes in the API reference, three routes from the guides (external ids: list, upsert,
// delete an opportunity) and two recording-link reads (Y54).
const OPERATION_COUNT = 206;

const riskOf = (id: string) =>
	salesloftEndpointMeta[id as keyof typeof salesloftEndpointMeta].riskLevel;

describe('salesloft-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SalesloftManifestSchema.safeParse(salesloftManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SALESLOFT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			salesloftOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('maps each alias to a Salesloft route another operation reads', () => {
		const gets = new Set(
			salesloftOperations.filter((o) => o.method === 'GET').map((o) => o.path),
		);
		expect(Object.entries(SALESLOFT_ROUTE_ALIASES)).toEqual([
			['/activities/calls/{id}/recordings', '/activities/calls/{id}'],
			['/call_data_records/{id}/recording', '/call_data_records/{id}'],
		]);
		for (const [alias, route] of Object.entries(SALESLOFT_ROUTE_ALIASES)) {
			expect([alias, gets.has(alias), gets.has(route)]).toEqual([
				alias,
				true,
				true,
			]);
		}
	});

	it('inlines every schema: no reference is left to resolve', () => {
		expect(JSON.stringify(salesloftManifest)).not.toContain('"$ref"');
	});

	it('declares and requires every path parameter', () => {
		const withPath = salesloftOperations.filter((o) => o.path.includes('{'));
		expect(withPath.length).toBeGreaterThan(90);
		const loose: string[] = [];
		for (const operation of withPath) {
			const pathFields = salesloftInputFields(operation.id).filter(
				(field) => field.in === 'path',
			);
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			const wires = [...operation.path.matchAll(/\{(\w+)\}/g)].map(
				(match) => match[1],
			);
			expect([operation.id, pathFields.map((f) => f.wire).sort()]).toEqual([
				operation.id,
				[...wires].sort(),
			]);
			for (const field of pathFields) {
				if (!required.has(field.name))
					loose.push(`${operation.id}.${field.name}`);
			}
		}
		expect(loose).toEqual([]);
	});

	it('places every input field in the path, the query string or the JSON body (Y24)', () => {
		const places = new Set(
			salesloftOperations.flatMap((o) =>
				salesloftInputFields(o.id).map((field) => field.in),
			),
		);
		expect([...places].sort()).toEqual(['body', 'path', 'query', 'rawBody']);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getSalesloftInputSchema(id);
				getSalesloftOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation, never drops it (Y18)', () => {
		const accepted = ids.filter(
			(id) =>
				!getSalesloftInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(accepted).toEqual([]);
	});

	it('refuses a call without its path parameters', () => {
		const withPath = ids.filter((id) =>
			salesloftInputFields(id).some((field) => field.in === 'path'),
		);
		expect(withPath.length).toBeGreaterThan(90);
		expect(
			withPath.filter(
				(id) => getSalesloftInputSchema(id).safeParse({}).success,
			),
		).toEqual([]);
	});

	it('reads every JSON answer under `data` as its route documents it, and keeps fields added later', () => {
		const json = salesloftOperations.filter((o) => o.response === 'json');
		expect(json.length).toBe(188);
		// `unknown` because the manifest's output is raw OpenAPI JSON.
		const dataType = (output: unknown): unknown => {
			const record = (output ?? {}) as {
				properties?: { data?: { type?: unknown } };
			};
			return record.properties?.data?.type;
		};
		const failed = json.flatMap((operation) => {
			const kind = dataType(operation.output);
			if (kind !== 'array' && kind !== 'object') {
				return [`${operation.id}: data is ${String(kind)}`];
			}
			const [own, other] =
				kind === 'array'
					? [{ data: [] }, { data: {} }]
					: [{ data: {} }, { data: [] }];
			const schema = getSalesloftOutputSchema(operation.id);
			const parsed = schema.safeParse({
				...own,
				__added_later__: { nested: true },
			});
			const problems: string[] = [];
			if (!parsed.success)
				problems.push(`${operation.id}: its own shape fails`);
			else if (
				(parsed.data as Record<string, unknown>).__added_later__ === undefined
			) {
				problems.push(`${operation.id}: drops an added field`);
			}
			if (schema.safeParse(other).success) {
				problems.push(`${operation.id}: the other shape passes`);
			}
			return problems;
		});
		expect(failed).toEqual([]);
	});

	it('reads /me as one record and refuses a list there', () => {
		const schema = getSalesloftOutputSchema('me.get');
		const me = {
			data: {
				id: 1,
				guid: '51398ccd-309e-467f-aae2-4b0f66b5c11d',
				name: 'Pat Johnson',
			},
		};
		expect(schema.safeParse(me).success).toBe(true);
		expect(schema.safeParse({ data: [me.data] }).success).toBe(false);
	});

	it('takes the Activity History filters in every documented form', () => {
		const schema = getSalesloftInputSchema('activityHistories.list');
		for (const input of [
			{ type: 'note' },
			{ type: ['note', 'call'] },
			{ type: { person: ['note'], account: ['call'] } },
			{ resource_type: 'person' },
			{ resource_type: ['person', 'account'] },
		]) {
			expect([input, schema.safeParse(input).success]).toEqual([input, true]);
		}
		for (const input of [
			{ type: 'chat' },
			{ type: { opportunity: ['note'] } },
			{ resource_type: ['team'] },
		]) {
			expect([input, schema.safeParse(input).success]).toEqual([input, false]);
		}
	});

	it("reads a CRM opportunity's string resource_id in Activity Histories", () => {
		const schema = getSalesloftOutputSchema('activityHistories.list');
		expect(
			schema.safeParse({
				data: [
					{ id: 'a1', resource_type: 'person', resource_id: 12 },
					{
						id: 'a2',
						resource_type: 'crm_opportunity',
						resource_id: '0065e00000ABCDe',
					},
				],
			}).success,
		).toBe(true);
	});

	it("lets bulk cadence enrollment pass user_id null (each person's owner)", () => {
		const schema = getSalesloftInputSchema('cadenceMemberships.bulkCreate');
		const fields = { cadence_id: 1, people_filter: { ids: [1, 2] } };
		expect(schema.safeParse(fields).success).toBe(true);
		expect(schema.safeParse({ ...fields, user_id: null }).success).toBe(true);
		expect(schema.safeParse({ ...fields, user_id: 3 }).success).toBe(true);
		expect(schema.safeParse({ ...fields, user_id: 'owner' }).success).toBe(
			false,
		);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = salesloftOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBe(19);
		expect(
			deletes.filter((o) => riskOf(o.id) !== 'destructive').map((o) => o.id),
		).toEqual([]);
	});

	it('rates no non-GET operation read, except the two POST lookups', () => {
		const reads = salesloftOperations
			.filter((o) => o.method !== 'GET' && riskOf(o.id) === 'read')
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'emailTemplates.findMissingTags',
			'meetingSettings.list',
		]);
	});

	it('rates sends to people, signed links, access changes and webhooks destructive', () => {
		const destructive = [
			// Automated emails and calls start, or an invitation goes out.
			'cadenceMemberships.create',
			'cadenceMemberships.bulkCreate',
			'cadences.activate',
			'cadences.import',
			'activities.completeAction',
			'calendarEvents.create',
			'signals.create',
			'playRegistrations.create',
			'playRegistrations.update',
			// Links that open a recording, transcript or report for anyone holding them (Y32, Y54).
			'calls.getRecordingLinks',
			'callDataRecords.getRecordingLink',
			'conversations.getRecording',
			'transcriptions.getArtifact',
			'auditReports.get',
			// Access changes (X38, Y29) and a caller-chosen URL receiving events (X63).
			'users.update',
			'groups.create',
			'groups.update',
			'meetingSettings.update',
			'webhookSubscriptions.create',
			'webhookSubscriptions.update',
			// Messages: emailed exports and reports, a Live Feed post (R8).
			'auditReports.create',
			'cadences.emailExport',
			'cadenceCollections.emailExport',
			'liveFeedItems.create',
			// `do_not_contact: false` or fewer `contact_restrictions` lift an opt-out (Y71).
			'people.create',
			'people.update',
			'people.upsert',
			'accounts.create',
			'accounts.update',
			'accounts.upsert',
			'externalIds.upsert',
			// Redactions and deletions that cannot be undone.
			'dataControl.forgetPeople',
			'dataControl.softDeletePeople',
			'bulkJobs.cancel',
		];
		expect(destructive.map((id) => [id, riskOf(id)])).toEqual(
			destructive.map((id) => [id, 'destructive']),
		);
		const reads = [
			'calls.get',
			'calls.list',
			'callDataRecords.get',
			'conversations.get',
			'auditReports.list',
			'emailTemplateAttachments.list',
			'webhookSubscriptions.list',
		];
		expect(reads.map((id) => [id, riskOf(id)])).toEqual(
			reads.map((id) => [id, 'read']),
		);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					salesloftEndpointMeta[id as keyof typeof salesloftEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
