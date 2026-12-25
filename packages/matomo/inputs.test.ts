import { matomoEndpointInputSchemas as inputs } from './endpoints/types';

const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;
const report = (more: object) =>
	takes('actions.listPageUrls', {
		idSite: 1,
		period: 'day',
		date: 'today',
		...more,
	});

it('takes the dates Matomo has, and no others', () => {
	for (const date of [
		'2026-12-01',
		'yesterday',
		'last30',
		'previous7',
		'lastMonth',
		'2026-12-01,2026-12-14',
		'2026-12-01,today',
	])
		expect([date, report({ date })]).toEqual([date, true]);
	for (const date of [
		'2026-02-31',
		'2026-12-14,2026-12-01',
		'tomorrow',
		'last0',
		'01.12.2026',
		'2026-12-01,',
		'',
	])
		expect([date, report({ date })]).toEqual([date, false]);
	expect(report({ period: 'range' })).toBe(false);
	expect(report({ period: 'range', date: '2026-12-01,2026-12-14' })).toBe(true);
});

it('never lets nothing, or a wrong id, stand for a website', () => {
	for (const idSite of [0, -1, '', '0', '1,', '1;2', undefined])
		expect([idSite, report({ idSite })]).toEqual([idSite, false]);
	expect(report({ idSite: 'all' })).toBe(true);
	expect(report({ idSite: '1,2' })).toBe(true);
	expect(report({ filter_limt: 5 })).toBe(false);
	// Changes take ids one by one, never all.
	expect(takes('sites.delete', { idSite: 'all' })).toBe(false);
	expect(takes('sites.delete', { idSite: '1,2' })).toBe(false);
	expect(takes('annotations.deleteAll', { idSite: 'all' })).toBe(false);
	expect(takes('annotations.deleteAll', {})).toBe(false);
	const access = { userLogin: 'sam', access: 'view' };
	expect(takes('access.set', { ...access, idSites: [] })).toBe(false);
	expect(takes('access.set', { ...access, idSites: ['all'] })).toBe(false);
	expect(takes('access.set', { ...access, idSites: [1] })).toBe(true);
	expect(takes('privacy.deleteVisits', { visits: [] })).toBe(false);
	expect(
		takes('privacy.deleteVisits', { visits: [{ idsite: 1, idvisit: 0 }] }),
	).toBe(false);
	expect(takes('privacy.deleteVisits', { visits: [{ idsite: 1 }] })).toBe(
		false,
	);
});

it('looks for the data of a person only with a value to look for', () => {
	const finds = (segment: string, more: object = {}) =>
		takes('privacy.findVisits', { idSite: 'all', segment, ...more });
	for (const segment of [
		'userId==sam',
		'userId==c2Ft==',
		'userId==a%2Cb',
		'userId==a%2C',
		'userId==a%3B',
		'visitIp>=192.0.2.0;visitIp<=192.0.2.255',
		'userId%3D%3Dsam',
		'userId==100%',
	])
		expect([segment, finds(segment)]).toEqual([segment, true]);
	for (const segment of [
		'',
		' ',
		'%20',
		'userId==',
		'userId!=',
		'userId== ',
		'userId==%20',
		'userId==%2520',
		'userId%3D%3D',
		'userId==sam,visitIp==',
		'visitIp==;userId==sam',
		'userId=@',
		'userId==sam%2CvisitIp%3D%3D',
		'userId==sam%3BvisitIp%3D%3D',
		'userId==sam,',
	])
		expect([segment, finds(segment)]).toEqual([segment, false]);
	expect(finds('userId==sam', { filter_offset: 401 })).toBe(true);
	// Matomo ignores these here, or finds nobody because of them.
	for (const name of [
		'filter_limit',
		'filter_pattern',
		'filter_sort_column',
		'showColumns',
	])
		expect([
			name,
			finds('userId==sam', { [name]: name === 'filter_limit' ? -1 : 'sam' }),
		]).toEqual([name, false]);
});

it('offers no option that Matomo ignores or gets wrong', () => {
	const day = { period: 'day', date: 'today' };
	const visits = { ...day, idSite: 1 };
	expect(
		takes('visits.list', {
			...visits,
			filter_limit: 10,
			filter_sort_order: 'asc',
		}),
	).toBe(true);
	expect(
		takes('visits.list', { ...visits, filter_sort_column: 'visitDuration' }),
	).toBe(false);
	expect(takes('visits.list', { ...visits, filter_pattern: 'sam' })).toBe(
		false,
	);
	expect(takes('sites.listMetrics', { ...day, pattern: 'Shop' })).toBe(true);
	expect(takes('sites.listMetrics', { ...day, filter_pattern: 'Shop' })).toBe(
		false,
	);
	expect(takes('visitsSummary.getVisits', visits)).toBe(true);
	expect(
		takes('visitsSummary.getVisits', { ...visits, filter_offset: 1 }),
	).toBe(false);
	expect(
		takes('reports.getProcessed', {
			...visits,
			apiModule: 'Actions',
			apiAction: 'getPageUrls',
			filter_limit: 200,
			filter_offset: 100,
		}),
	).toBe(true);
});

const goal = {
	idSite: 1,
	name: 'Newsletter',
	matchAttribute: 'url',
	pattern: '/thanks',
	patternType: 'contains',
};
it('checks what a goal looks for', () => {
	const makes = (more: object) => takes('goals.create', { ...goal, ...more });
	expect(makes({})).toBe(true);
	expect(makes({ pattern: '' })).toBe(false);
	expect(makes({ patternType: '' })).toBe(false);
	expect(makes({ patternType: 'exact' })).toBe(false);
	expect(
		makes({ patternType: 'exact', pattern: 'https://example.org/thanks' }),
	).toBe(true);
	expect(makes({ matchAttribute: 'title', patternType: 'exact' })).toBe(true);
	expect(makes({ matchAttribute: 'visit_duration' })).toBe(false);
	expect(
		makes({
			matchAttribute: 'visit_duration',
			patternType: 'greater_than',
			pattern: '5',
		}),
	).toBe(true);
	expect(
		makes({ matchAttribute: 'manually', pattern: '', patternType: '' }),
	).toBe(true);
	expect(makes({ useEventValueAsRevenue: true })).toBe(false);
});

it('asks for what Matomo would reset in silence', () => {
	expect(takes('goals.update', { ...goal, idGoal: 4 })).toBe(false);
	expect(
		takes('goals.update', {
			...goal,
			idGoal: 4,
			caseSensitive: false,
			revenue: 0,
			allowMultipleConversionsPerVisit: false,
			description: '',
			useEventValueAsRevenue: false,
		}),
	).toBe(true);
	const segment = {
		idSegment: 3,
		name: 'Germany',
		definition: 'countryCode==de',
	};
	expect(takes('segments.update', segment)).toBe(false);
	expect(
		takes('segments.update', {
			...segment,
			idSite: null,
			autoArchive: false,
			enabledAllUsers: false,
		}),
	).toBe(true);
	const tag = {
		idSite: 1,
		idContainer: '6OMh6taM',
		idContainerVersion: 12,
		idTag: 7,
		name: 'A',
	};
	expect(
		takes('tags.update', { ...tag, parameters: {}, fireTriggerIds: [8] }),
	).toBe(false);
	expect(
		takes('containers.update', {
			idSite: 1,
			idContainer: '6OMh6taM',
			name: 'A',
		}),
	).toBe(false);
	expect(takes('sites.update', { idSite: 1 })).toBe(false);
	expect(takes('sites.update', { idSite: 1, siteName: 'A' })).toBe(true);
	expect(takes('annotations.update', { idSite: 1, idNote: 2 })).toBe(false);
	expect(
		takes('annotations.update', { idSite: 1, idNote: 2, starred: false }),
	).toBe(true);
});

const sent = {
	idSite: 1,
	description: 'Weekly',
	period: 'week',
	hour: 8,
	reportFormat: 'pdf',
	reports: ['VisitsSummary_get'],
};
it('says who a scheduled report goes to', () => {
	const makes = (reportType: string, parameters: object, more: object = {}) =>
		takes('scheduledReports.create', {
			...sent,
			reportType,
			parameters,
			...more,
		});
	// Without emailMe, Matomo would email it to the user of the token as well.
	expect(
		makes('email', { displayFormat: 1, additionalEmails: ['sam@example.org'] }),
	).toBe(false);
	expect(makes('email', { displayFormat: 1, emailMe: false })).toBe(true);
	expect(makes('email', { emailMe: true })).toBe(false);
	expect(
		makes('email', { displayFormat: 1, emailMe: true, recipients: [] }),
	).toBe(false);
	expect(makes('mobile', { phoneNumbers: ['+4915112345678'] })).toBe(true);
	expect(makes('mobile', { phoneNumbers: [] })).toBe(false);
	expect(
		makes(
			'mobile',
			{ phoneNumbers: ['+4915112345678'] },
			{ reports: ['A_a', 'B_b'] },
		),
	).toBe(false);
	expect(
		makes(
			'email',
			{ displayFormat: 1, emailMe: true },
			{ evolutionPeriodFor: 'each', evolutionPeriodN: 5 },
		),
	).toBe(false);
});

const alert = {
	name: 'Fewer visits',
	idSites: [1],
	period: 'day',
	metric: 'nb_visits',
	metricCondition: 'less_than',
	metricValue: 10,
	comparedTo: 1,
	reportUniqueId: 'VisitsSummary_get',
	reportMediums: ['email'],
	emailMe: true,
	additionalEmails: [],
	phoneNumbers: [],
};
it('makes an alert that can reach someone', () => {
	const makes = (more: object) => takes('alerts.create', { ...alert, ...more });
	expect(makes({})).toBe(true);
	expect(makes({ emailMe: false })).toBe(false);
	expect(makes({ comparedTo: 12 })).toBe(false);
	expect(makes({ period: 'month', comparedTo: 12 })).toBe(true);
	expect(makes({ reportMediums: ['mobile'] })).toBe(false);
	expect(makes({ reportMediums: ['email', 'slack'] })).toBe(false);
	expect(
		makes({ reportMediums: ['email', 'slack'], slackChannelID: 'C1' }),
	).toBe(true);
	// The mark that stands for a saved address cannot be saved over it.
	expect(
		makes({ reportMediums: ['email', 'teams'], msTeamsWebhookUrl: '[set]' }),
	).toBe(false);
	expect(makes({ reportCondition: 'contains' })).toBe(false);
	expect(makes({ reportCondition: 'contains', reportValue: 'shop' })).toBe(
		true,
	);
	// Matomo takes 0 for no text, and would then watch every row.
	expect(makes({ reportCondition: 'contains', reportValue: '0' })).toBe(false);
	expect(makes({ reportCondition: 'contains', reportValue: null })).toBe(false);
});

it('takes what a read gives back', () => {
	// Values as Matomo saves them: numbers that went through a form come back as text.
	expect(
		takes('scheduledReports.update', {
			idReport: '4',
			...sent,
			reportType: 'email',
			parameters: {
				displayFormat: '1',
				emailMe: true,
				evolutionGraph: false,
				additionalEmails: ['sam@example.org'],
				enforceOrder: false,
				reportDescription: '',
			},
			idSegment: null,
			evolutionPeriodFor: 'prev',
			evolutionPeriodN: 30,
			periodParam: null,
		}),
	).toBe(true);
	expect(
		takes('segments.update', {
			idSegment: 32,
			name: 'All',
			definition: 'visitDuration==0',
			idSite: 0,
			autoArchive: false,
			enabledAllUsers: true,
		}),
	).toBe(true);
	expect(
		takes('customDimensions.update', {
			idDimension: '2',
			idSite: '1',
			name: 'Page Author',
			active: true,
			extractions: [{ dimension: 'url', pattern: '' }],
		}),
	).toBe(true);
});

it('checks the other rules between fields', () => {
	const exclusion = 'siteDefaults.setQueryParameterExclusion';
	expect(takes(exclusion, { exclusionType: 'custom' })).toBe(false);
	expect(
		takes(exclusion, { exclusionType: 'custom', queryParamsToExclude: 'a' }),
	).toBe(true);
	expect(
		takes(exclusion, {
			exclusionType: 'matomo_recommended_pii',
			queryParamsToExclude: 'a',
		}),
	).toBe(false);
	const dimension = { idSite: 1, name: 'Plan', active: true };
	const extractions = [{ dimension: 'url', pattern: '/(.*)' }];
	expect(
		takes('customDimensions.create', {
			...dimension,
			scope: 'visit',
			extractions,
		}),
	).toBe(false);
	expect(
		takes('customDimensions.create', {
			...dimension,
			scope: 'action',
			extractions,
		}),
	).toBe(true);
	const tag = {
		idSite: 1,
		idContainer: '6OMh6taM',
		idContainerVersion: 12,
		type: 'CustomHtml',
		name: 'A',
		parameters: { customHtml: '<b>a</b>' },
		fireTriggerIds: [8],
	};
	expect(takes('tags.create', tag)).toBe(true);
	expect(takes('tags.create', { ...tag, fireTriggerIds: [] })).toBe(false);
	expect(takes('tags.create', { ...tag, parameters: { list: [] } })).toBe(
		false,
	);
	expect(
		takes('tags.create', { ...tag, startDate: '2026-12-01 25:00:00' }),
	).toBe(false);
	expect(
		takes('tags.create', {
			...tag,
			startDate: '2026-12-02 00:00:00',
			endDate: '2026-12-01 00:00:00',
		}),
	).toBe(false);
});
