import { createCorsair } from 'corsair/core';
import { pagerduty } from '../index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const { api } = createCorsair({
	plugins: [pagerduty({ key: 'test-key' })],
}).pagerduty;

describe('PagerDuty array query params', () => {
	const fetchMock = jest.fn<
		ReturnType<typeof fetch>,
		Parameters<typeof fetch>
	>();
	const originalFetch = global.fetch;
	afterEach(() => {
		global.fetch = originalFetch;
	});
	beforeEach(() => {
		fetchMock.mockReset();
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ incidents: [], log_entries: [] }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		global.fetch = fetchMock;
	});

	const requestedUrl = () =>
		decodeURIComponent(String(fetchMock.mock.calls[0]?.[0]));

	it('repeats each incidents filter key per value', async () => {
		await api.incidents.list({
			statuses: ['triggered', 'acknowledged'],
			urgencies: ['high', 'low'],
			service_ids: ['PSVC1', 'PSVC2'],
			team_ids: ['PTEAM1', 'PTEAM2'],
		});
		expect(requestedUrl()).toBe(
			'https://api.pagerduty.com/incidents?statuses[]=triggered&statuses[]=acknowledged&urgencies[]=high&urgencies[]=low&service_ids[]=PSVC1&service_ids[]=PSVC2&team_ids[]=PTEAM1&team_ids[]=PTEAM2',
		);
	});

	it('repeats include[] on users.get', async () => {
		await api.users.get({
			id: 'PUSER1',
			include: ['contact_methods', 'notification_rules'],
		});
		expect(requestedUrl()).toBe(
			'https://api.pagerduty.com/users/PUSER1?include[]=contact_methods&include[]=notification_rules',
		);
	});

	it('repeats include[] and team_ids[] on logEntries.list', async () => {
		await api.logEntries.list({
			include: ['incidents', 'services'],
			team_ids: ['PTEAM1', 'PTEAM2'],
		});
		expect(requestedUrl()).toBe(
			'https://api.pagerduty.com/log_entries?include[]=incidents&include[]=services&team_ids[]=PTEAM1&team_ids[]=PTEAM2',
		);
	});

	it('repeats include[] on logEntries.get', async () => {
		await api.logEntries.get({
			id: 'PLOG1',
			include: ['incidents', 'services'],
		});
		expect(requestedUrl()).toBe(
			'https://api.pagerduty.com/log_entries/PLOG1?include[]=incidents&include[]=services',
		);
	});
	it('omits empty filters and preserves scalar pagination', async () => {
		await api.incidents.list({ statuses: [], limit: 5, offset: 10 });
		expect(requestedUrl()).toBe(
			'https://api.pagerduty.com/incidents?limit=5&offset=10',
		);
	});
});
