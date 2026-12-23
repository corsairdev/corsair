import { mkdir, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

// NCBI's unauthenticated quota is per IP, across tenants. Atomic directory
// creation coordinates even independent Node processes sharing this tmpdir.
// Half-second slots allow at most three starts in any rolling second.
export async function pace() {
	const prefix = join(
		tmpdir(),
		'corsair-pubmed-' + (process.getuid?.() ?? 'user') + '-',
	);
	for (;;) {
		const slot = Math.floor(Date.now() / 500);
		const path = prefix + slot;
		try {
			await mkdir(path, { mode: 0o700 });
			setTimeout(() => {
				void rmdir(path).catch(() => {});
			}, 1500).unref();
			if (Math.floor(Date.now() / 500) === slot) return;
		} catch (error) {
			if (
				!(
					typeof error === 'object' &&
					error !== null &&
					'code' in error &&
					error.code === 'EEXIST'
				)
			)
				throw error;
			await wait(Math.max(1, (slot + 1) * 500 - Date.now()));
		}
	}
}
