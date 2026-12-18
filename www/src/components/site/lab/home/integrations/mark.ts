import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLUGIN_ID_PATTERN } from '@/lib/plugin-icons';

// This branch's explorer predates the lab catalog. The additional marks
// in ./marks come from explorer/icons on main (96e29908be).
export function readMark(id: string) {
	if (!PLUGIN_ID_PATTERN.test(id)) return null;
	const file = id + '.png';
	const original = join(process.cwd(), '..', 'explorer', 'icons', file);
	const path = existsSync(original)
		? original
		: join(
				process.cwd(),
				'src/components/site/lab/home/integrations/marks',
				file,
			);
	return existsSync(path) ? readFileSync(path) : null;
}
