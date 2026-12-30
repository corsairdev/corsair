// Live Acuity Scheduling reads. Needs ACUITYSCHEDULING_API_KEY and ACUITYSCHEDULING_USER_ID
// (Integrations > API in Acuity, Premium plan or the trial); skips with a warning without them.
import { createAcuitySchedulingOperation } from './endpoints';
import type { AcuitySchedulingContext } from './index';

const key = process.env.ACUITYSCHEDULING_API_KEY;
const userId = process.env.ACUITYSCHEDULING_USER_ID;
const live = Boolean(key && userId);

if (!live) {
	process.stderr.write(
		'Skipping live Acuity Scheduling integration test. Set ACUITYSCHEDULING_API_KEY and ACUITYSCHEDULING_USER_ID.\n',
	);
}

function context(): AcuitySchedulingContext {
	return {
		key: key as string,
		options: { userId },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AcuitySchedulingContext;
}

(live ? it : it.skip)(
	'reads the account, its appointment types and the open dates of one',
	async () => {
		const me = await createAcuitySchedulingOperation('me.get')(context(), {});
		expect(me).toEqual(
			expect.objectContaining({ timezone: expect.any(String) }),
		);
		const types = await createAcuitySchedulingOperation(
			'appointmentTypes.list',
		)(context(), {});
		expect(Array.isArray(types) && types.length).toBeGreaterThan(0);
		const first = Array.isArray(types) ? types[0] : undefined;
		const month = new Date(Date.now() + 31 * 86_400_000)
			.toISOString()
			.slice(0, 7);
		const dates = await createAcuitySchedulingOperation(
			'availability.listDates',
		)(context(), { month, appointmentTypeID: Number(first?.id) });
		expect(Array.isArray(dates)).toBe(true);
	},
	30_000,
);
