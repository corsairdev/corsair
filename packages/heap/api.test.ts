import { smoke } from './smoke';

const values = {
	key: process.env.HEAP_API_KEY ?? '',
	region: process.env.HEAP_REGION ?? '',
	deletionKey: process.env.HEAP_DELETION_KEY ?? '',
};
const enabled =
	Boolean(process.env.HEAP_DELETION_ID) && Object.values(values).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping Heap live test. Set HEAP_DELETION_ID, HEAP_API_KEY, HEAP_REGION, HEAP_DELETION_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		await expect(
			smoke(values, process.env.HEAP_DELETION_ID!),
		).resolves.toBeUndefined();
	},
	150000,
);
