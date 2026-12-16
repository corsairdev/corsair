import { getGarminOutputSchema } from './endpoints/openapi-schema';

// Shapes the live Personal API sends where Garmin's spec says otherwise
// (probed 12-13 with a real key, and the 12-14 user reports). Values here are
// made up; the types and nesting are what Garmin sends.
// - reading rows are [epoch ms, value] scalars, null for a gap, not objects
// - dailyHeartRate's calendarDate is a plain date string, not ConnectDate's object
// - sleep timestamps are epoch milliseconds, not strings
// - fitnessAge answers one object, not an array
// `unknown` is necessary because each fixture is a different raw reply; the schema under test is what types it.
const wire: Record<string, unknown> = {
	'bodyBattery.listDaily': [
		{
			date: '2026-01-02',
			charged: 41,
			drained: 37,
			startTimestampGMT: '2026-01-01T23:00:00.0',
			bodyBatteryValueDescriptorDTOList: [
				{
					bodyBatteryValueDescriptorIndex: 0,
					bodyBatteryValueDescriptorKey: 'timestamp',
				},
				{
					bodyBatteryValueDescriptorIndex: 1,
					bodyBatteryValueDescriptorKey: 'bodyBatteryLevel',
				},
			],
			bodyBatteryValuesArray: [
				[1767308400000, 52],
				[1767309300000, null],
			],
		},
	],
	'heartRate.getDaily': {
		userProfilePK: 1,
		calendarDate: '2026-01-02',
		startTimestampGMT: '2026-01-02T00:00:00.0',
		endTimestampLocal: 1767398400000,
		heartRateValueDescriptors: [
			{ index: 0, key: 'timestamp' },
			{ index: 1, key: 'heartrate' },
		],
		heartRateValues: [
			[1767312000000, 61],
			[1767312120000, null],
		],
	},
	'sleep.getDaily': {
		calendarDate: '2026-01-02',
		sleepTimeSeconds: 27000,
		sleepStartTimestampGMT: 1767304800000,
		sleepEndTimestampGMT: 1767333600000,
		sleepStartTimestampLocal: 1767301200000,
		sleepEndTimestampLocal: 1767330000000,
	},
	'sleep.listDailySummaries': [
		{
			calendarDate: '2026-01-02',
			sleepStartTimestampGMT: 1767304800000,
			autoSleepEndTimestampGMT: 1767333600000,
		},
	],
	'fitnessAge.get': {
		chronologicalAge: 35,
		fitnessAge: 31.4,
		lastUpdated: '2026-01-02T08:00:00.0',
		components: { rhr: { stale: false, staleInputs: [] } },
	},
};

describe('wire shapes the spec gets wrong', () => {
	it.each(Object.entries(wire))('%s parses', (id, body) => {
		const parsed = getGarminOutputSchema(id).safeParse(body);
		expect(parsed.error?.issues ?? []).toEqual([]);
	});

	it('still checks the declared types', () => {
		const parsed = getGarminOutputSchema('heartRate.getDaily').safeParse({
			heartRateValues: [[{ at: 1 }, 61]],
		});
		expect(parsed.success).toBe(false);
	});
});
