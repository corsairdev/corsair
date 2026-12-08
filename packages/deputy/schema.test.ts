import { deputyEndpointMeta } from './endpoints/catalog';
import {
	DeputyManifestSchema,
	deputyDefinitions,
	deputyManifest,
	deputyOperations,
} from './endpoints/manifest';
import {
	getDeputyInputSchema,
	getDeputyOutputSchema,
} from './endpoints/openapi-schema';
import { DEPUTY_OPERATION_IDS } from './endpoints/operation-types';

const ids = deputyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 1191;

describe('deputy-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			DeputyManifestSchema.safeParse(deputyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...DEPUTY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			deputyOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in deputyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(deputyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of deputyOperations) {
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
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getDeputyInputSchema(id);
				getDeputyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		let checked = 0;
		for (const operation of deputyOperations) {
			if (operation.request !== 'none') continue;
			const schema = getDeputyInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
			checked++;
		}
		expect(checked).toBeGreaterThan(0);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of deputyOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (deputyDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getDeputyOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		expect(checked).toBeGreaterThan(0);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = deputyOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					deputyEndpointMeta[o.id as keyof typeof deputyEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except secret reads and resuming a publish', () => {
		// Webhook records carry Headers that can hold the receiver's credentials,
		// V2 employee records carry the kiosk PIN, and shifts.resumePublish is a
		// GET that publishes shifts and notifies employees.
		const exceptions = [
			'employees.get',
			'employees.list',
			'resource.webhook.get',
			'resource.webhook.getAsOf',
			'resource.webhook.list',
			'resource.webhook.listHistory',
			'shifts.resumePublish',
		];
		for (const id of exceptions) {
			expect(
				deputyEndpointMeta[id as keyof typeof deputyEndpointMeta].riskLevel,
			).toBe('destructive');
		}
		const gets = deputyOperations.filter(
			(o) => o.method === 'GET' && !exceptions.includes(o.id),
		);
		expect(gets.length).toBeGreaterThan(0);
		const wrong = gets
			.filter(
				(o) =>
					deputyEndpointMeta[o.id as keyof typeof deputyEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = deputyOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					deputyEndpointMeta[o.id as keyof typeof deputyEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'agreedHours.getCurrent',
			'agreedHours.listCommonAreas',
			'areas.listInUse',
			'areas.listTrainedEmployees',
			'availability.list',
			'businessSettings.get',
			'chat.getEmployeesShiftStatus',
			'embeddedReports.listUsersByPermission',
			'employeeOnboarding.listUpdatedBetween',
			'employeeProfiles.listByIds',
			'employees.validateEmails',
			'leave.absences.validate',
			'leave.accruals.previewAgreedHoursRecalculation',
			'leave.requests.listUpcoming',
			'locations.fetchSettingValues',
			'locations.fetchSettings',
			'metrics.getBudgetStatus',
			'payComparison.downloadReport',
			'payComparison.listEmployees',
			'payComparison.listReports',
			'reports.exportScheduleVariance',
			'resource.address.predict',
			'resource.address.search',
			'resource.category.predict',
			'resource.category.search',
			'resource.comment.predict',
			'resource.comment.search',
			'resource.company.predict',
			'resource.company.search',
			'resource.companyPeriod.predict',
			'resource.companyPeriod.search',
			'resource.contact.predict',
			'resource.contact.search',
			'resource.country.predict',
			'resource.country.search',
			'resource.customAppData.predict',
			'resource.customAppData.search',
			'resource.customField.predict',
			'resource.customField.search',
			'resource.customFieldData.predict',
			'resource.customFieldData.search',
			'resource.employee.predict',
			'resource.employee.search',
			'resource.employeeAgreement.predict',
			'resource.employeeAgreement.search',
			'resource.employeeAgreementAreaRate.predict',
			'resource.employeeAgreementAreaRate.search',
			'resource.employeeAgreementHistory.predict',
			'resource.employeeAgreementHistory.search',
			'resource.employeeAppraisal.predict',
			'resource.employeeAppraisal.search',
			'resource.employeeAvailability.predict',
			'resource.employeeAvailability.search',
			'resource.employeeContractedHours.predict',
			'resource.employeeContractedHours.search',
			'resource.employeeContractedHoursShift.predict',
			'resource.employeeContractedHoursShift.search',
			'resource.employeeHistory.predict',
			'resource.employeeHistory.search',
			'resource.employeePaycycle.predict',
			'resource.employeePaycycle.search',
			'resource.employeePaycycleReturn.predict',
			'resource.employeePaycycleReturn.search',
			'resource.employeeRole.predict',
			'resource.employeeRole.search',
			'resource.employeeSalaryOpunitCosting.predict',
			'resource.employeeSalaryOpunitCosting.search',
			'resource.employeeWorkplace.predict',
			'resource.employeeWorkplace.search',
			'resource.employmentCondition.predict',
			'resource.employmentCondition.search',
			'resource.employmentContract.predict',
			'resource.employmentContract.search',
			'resource.employmentContractConfig.predict',
			'resource.employmentContractConfig.search',
			'resource.employmentContractLeaveRules.predict',
			'resource.employmentContractLeaveRules.search',
			'resource.event.predict',
			'resource.event.search',
			'resource.geo.predict',
			'resource.geo.search',
			'resource.journal.predict',
			'resource.journal.search',
			'resource.kiosk.predict',
			'resource.kiosk.search',
			'resource.leave.predict',
			'resource.leave.search',
			'resource.leaveAccrual.predict',
			'resource.leaveAccrual.search',
			'resource.leavePayLine.predict',
			'resource.leavePayLine.search',
			'resource.leaveRules.predict',
			'resource.leaveRules.search',
			'resource.memo.predict',
			'resource.memo.search',
			'resource.operationalUnit.predict',
			'resource.operationalUnit.search',
			'resource.payPeriod.predict',
			'resource.payPeriod.search',
			'resource.payRules.predict',
			'resource.payRules.search',
			'resource.publicHoliday.predict',
			'resource.publicHoliday.search',
			'resource.roster.predict',
			'resource.roster.search',
			'resource.rosterOpen.predict',
			'resource.rosterOpen.search',
			'resource.rosterSwap.predict',
			'resource.rosterSwap.search',
			'resource.rosterTemplate.predict',
			'resource.rosterTemplate.search',
			'resource.salesData.predict',
			'resource.salesData.search',
			'resource.schedule.predict',
			'resource.schedule.search',
			'resource.session.predict',
			'resource.session.search',
			'resource.shiftTemplate.predict',
			'resource.shiftTemplate.search',
			'resource.smsLog.predict',
			'resource.smsLog.search',
			'resource.state.predict',
			'resource.state.search',
			'resource.stressProfile.predict',
			'resource.stressProfile.search',
			'resource.systemUsageBalance.predict',
			'resource.systemUsageBalance.search',
			'resource.systemUsageTracking.predict',
			'resource.systemUsageTracking.search',
			'resource.task.predict',
			'resource.task.search',
			'resource.taskGroup.predict',
			'resource.taskGroup.search',
			'resource.taskGroupSetup.predict',
			'resource.taskGroupSetup.search',
			'resource.taskOpunitConfig.predict',
			'resource.taskOpunitConfig.search',
			'resource.taskSetup.predict',
			'resource.taskSetup.search',
			'resource.team.predict',
			'resource.team.search',
			'resource.timesheet.predict',
			'resource.timesheet.search',
			'resource.timesheetExport.predict',
			'resource.timesheetExport.search',
			'resource.timesheetPayForecast.predict',
			'resource.timesheetPayForecast.search',
			'resource.timesheetPayReturn.predict',
			'resource.timesheetPayReturn.search',
			'resource.timesheetPayReturnDetail.predict',
			'resource.timesheetPayReturnDetail.search',
			'resource.trainingModule.predict',
			'resource.trainingModule.search',
			'resource.trainingRecord.predict',
			'resource.trainingRecord.search',
			'schedule.getFilters',
			'shifts.checkConsent',
			'shifts.getDefaults',
			'shifts.getManyDefaults',
			'shifts.listOpen',
			'shifts.listOpenPendingApproval',
			'shifts.listRosters',
			'shifts.listSwapsPendingApproval',
			'shifts.previewPublish',
			'shifts.recommendSwap',
			'shifts.searchMine',
			'shifts.suggestEmployees',
			'shifts.validate',
			'timesheetApproval.forecastMany',
			'timesheetApproval.getPayReturnRates',
			'timesheetApproval.getPaySuggestion',
			'timesheetApproval.listEmployeesByStatus',
			'timesheetApproval.listQuestions',
			'timesheetApproval.suggestRounding',
			'timesheetApproval.validateCreate',
			'timesheetApproval.validateUpdate',
			'timesheetExport.getRateSummary',
			'timesheetExport.getSummary',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					deputyEndpointMeta[id as keyof typeof deputyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
