import { teamleaderEndpointMeta } from './endpoints/catalog';
import {
	TeamleaderManifestSchema,
	teamleaderDefinitions,
	teamleaderManifest,
	teamleaderOperations,
} from './endpoints/manifest';
import {
	getTeamleaderInputSchema,
	getTeamleaderOutputSchema,
} from './endpoints/openapi-schema';
import { TEAMLEADER_OPERATION_IDS } from './endpoints/operation-types';

const ids = teamleaderOperations.map((operation) => operation.id);
const OPERATION_COUNT = 291;

describe('teamleader-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			TeamleaderManifestSchema.safeParse(teamleaderManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...TEAMLEADER_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			teamleaderOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in teamleaderDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(teamleaderManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getTeamleaderInputSchema(id);
				getTeamleaderOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of teamleaderOperations) {
			if (operation.request !== 'none') continue;
			const schema = getTeamleaderInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('takes a files.list filter with subject or ids, and nothing short of one', () => {
		// The spec's anyOf members carry a description beside `required`; they
		// are still alternatives on the filter object, not shapes of their own.
		const schema = getTeamleaderInputSchema('files.list');
		const ok = (filter: unknown) => schema.safeParse({ filter }).success;
		expect(ok({ ids: ['f-1'] })).toBe(true);
		expect(ok({ subject: { type: 'company', id: 'c-1' } })).toBe(true);
		expect(ok({ subject: { type: 'deal', id: 'd-1' }, term: 'cafe' })).toBe(
			true,
		);
		expect(ok({})).toBe(false);
		expect(ok({ term: 'cafe' })).toBe(false);
		expect(ok(false)).toBe(false);
		expect(ok({ subject: { type: 'spaceship', id: 'x' } })).toBe(false);
		const refused = schema.safeParse({ filter: {} });
		expect(refused.success).toBe(false);
		expect(JSON.stringify(refused.error?.issues)).toContain(
			'Teamleader needs at least one of: subject, ids',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of teamleaderOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (teamleaderDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getTeamleaderOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every delete destructive', () => {
		const wrong = teamleaderOperations
			.filter((o) => /\.(delete|deleteMany)$/.test(o.id))
			.filter(
				(o) =>
					teamleaderEndpointMeta[o.id as keyof typeof teamleaderEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks the sends, money moves and outside deliveries destructive', () => {
		// Besides deletes: what reaches a customer (tickets.create sends the
		// account's autoreply unless initial_reply is 'disabled'), books or moves
		// money, or hands account data to an outside URL.
		const destructive = teamleaderOperations
			.filter((o) => !/\.(delete|deleteMany)$/.test(o.id))
			.filter(
				(o) =>
					teamleaderEndpointMeta[o.id as keyof typeof teamleaderEndpointMeta]
						.riskLevel === 'destructive',
			)
			.map((o) => o.id)
			.sort();
		expect(destructive).toEqual([
			'creditNotes.sendViaPeppol',
			'events.cancel',
			'incomingCreditNotes.registerPayment',
			'incomingCreditNotes.removePayment',
			'incomingCreditNotes.sendToBookkeeping',
			'incomingCreditNotes.updatePayment',
			'incomingInvoices.registerPayment',
			'incomingInvoices.removePayment',
			'incomingInvoices.sendToBookkeeping',
			'incomingInvoices.updatePayment',
			'invoices.book',
			'invoices.credit',
			'invoices.creditPartially',
			'invoices.registerPayment',
			'invoices.removePayments',
			'invoices.send',
			'invoices.sendViaPeppol',
			'invoices.updateBooked',
			'quotations.send',
			'receipts.registerPayment',
			'receipts.removePayment',
			'receipts.sendToBookkeeping',
			'receipts.updatePayment',
			'subscriptions.create',
			'subscriptions.deactivate',
			'subscriptions.update',
			'tickets.addReply',
			'tickets.create',
			'webhooks.register',
			'webhooks.unregister',
		]);
	});

	it('marks the read methods read and every other method a change', () => {
		// Every Teamleader method is a POST; these only read.
		const readPosts = [
			'accounts.getProjectsVersion',
			'activityTypes.list',
			'bookkeepingSubmissions.list',
			'businessTypes.list',
			'callOutcomes.list',
			'calls.get',
			'calls.list',
			'closingDays.list',
			'cloudPlatforms.getUrl',
			'commercialDiscounts.list',
			'companies.get',
			'companies.list',
			'contacts.get',
			'contacts.list',
			'creditNotes.download',
			'creditNotes.get',
			'creditNotes.list',
			'currencies.getExchangeRates',
			'customFieldDefinitions.get',
			'customFieldDefinitions.list',
			'dayOffTypes.list',
			'dealPhases.list',
			'dealPipelines.list',
			'dealSources.list',
			'deals.get',
			'deals.list',
			'departments.get',
			'departments.list',
			'documentTemplates.list',
			'emailTracking.list',
			'events.get',
			'events.list',
			'expenses.list',
			'files.download',
			'files.get',
			'files.list',
			'incomingCreditNotes.get',
			'incomingCreditNotes.listPayments',
			'incomingInvoices.get',
			'incomingInvoices.listPayments',
			'invoices.download',
			'invoices.get',
			'invoices.list',
			'legacyMilestones.get',
			'legacyMilestones.list',
			'legacyProjects.get',
			'legacyProjects.list',
			'levelTwoAreas.list',
			'lostReasons.list',
			'mailTemplates.list',
			'meetings.get',
			'meetings.list',
			'migrate.getActivityTypeId',
			'migrate.getId',
			'migrate.getTaxRateId',
			'notes.list',
			'orders.get',
			'orders.list',
			'paymentMethods.list',
			'paymentTerms.list',
			'plannableItems.get',
			'plannableItems.list',
			'priceLists.list',
			'productCategories.list',
			'products.get',
			'products.list',
			'projectGroups.get',
			'projectGroups.list',
			'projectLines.list',
			'projectMaterials.get',
			'projectMaterials.list',
			'projectTasks.get',
			'projectTasks.list',
			'projects.get',
			'projects.list',
			'quotations.download',
			'quotations.get',
			'quotations.list',
			'receipts.get',
			'receipts.listPayments',
			'reservations.list',
			'subscriptions.get',
			'subscriptions.list',
			'tags.list',
			'tasks.get',
			'tasks.list',
			'taxRates.list',
			'teams.list',
			'ticketStatus.list',
			'tickets.get',
			'tickets.getMessage',
			'tickets.list',
			'tickets.listMessages',
			'timeTracking.get',
			'timeTracking.list',
			'timers.getCurrent',
			'unitsOfMeasure.list',
			'userAvailability.getDaily',
			'userAvailability.getTotal',
			'userSchedules.list',
			'users.get',
			'users.getMe',
			'users.list',
			'users.listDaysOff',
			'webhooks.list',
			'withholdingTaxRates.list',
			'workTypes.list',
		];
		const wrong = teamleaderOperations
			.filter(
				(o) =>
					(teamleaderEndpointMeta[o.id as keyof typeof teamleaderEndpointMeta]
						.riskLevel ===
						'read') !==
					readPosts.includes(o.id),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					teamleaderEndpointMeta[id as keyof typeof teamleaderEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
