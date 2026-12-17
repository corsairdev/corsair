import { smoke } from './smoke';

const key = process.env.TRIPLEWHALE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping TripleWhale live test. Set TRIPLEWHALE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'reads from TripleWhale with a temporary stored account',
	async () => {
		if (!key) throw new Error('Missing TripleWhale key');
		await expect(smoke(key)).resolves.toBeUndefined();
	},
	40000,
);
