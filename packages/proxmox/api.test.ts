import { createCorsair } from 'corsair/core';
import { proxmox } from './index';

const baseUrl = process.env.PROXMOX_BASE_URL;
const username = process.env.PROXMOX_USERNAME;
const key = process.env.PROXMOX_API_KEY;
const enabled = baseUrl && username && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Proxmox VE live check. Set PROXMOX_BASE_URL, PROXMOX_USERNAME, PROXMOX_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [proxmox({ baseUrl, username, key })],
		});
		expect(await app.proxmox.api.account.get({})).toBeDefined();
	},
	65_000,
);
