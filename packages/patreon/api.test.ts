import { lifecycle, smoke } from './smoke';

const token = process.env.PATREON_ACCESS_TOKEN?.trim();
const oauth = process.env.PATREON_OAUTH_ACCESS_TOKEN?.trim();
const receiver = process.env.PATREON_TEST_WEBHOOK_URL?.trim();
for (const [label, credential, isOAuth] of [
	['creator token', token, false],
	['OAuth access token', oauth, true],
] as const) {
	if (!credential)
		process.stderr.write(
			'Skipping Patreon live reads. Set ' +
				(isOAuth ? 'PATREON_OAUTH_ACCESS_TOKEN' : 'PATREON_ACCESS_TOKEN') +
				' to enable ' +
				label +
				' reads.\n',
		);
	(credential ? it : it.skip)(
		'reads creator data with a stored ' + label,
		async () => {
			await expect(smoke(credential ?? '', isOAuth)).resolves.toBe('user');
		},
		180000,
	);
}

const enabled = !!(oauth || token) && !!receiver;
if (!enabled)
	process.stderr.write(
		'Skipping Patreon webhook registration. Set PATREON_TEST_WEBHOOK_URL and an access token for a dedicated unpublished campaign to enable it.\n',
	);
(enabled ? it : it.skip)(
	'creates, recovers and removes only its own webhook on the unpublished test account',
	async () => {
		await lifecycle(oauth || token || '', !!oauth, receiver ?? '');
	},
	180000,
);
