import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { coverageTable } from 'corsair/tests';
import { remoteTools } from './coverage';

/** To print the table again after a change: UPDATE_README=1 npx jest mcp/readme */
it('prints what each operation becomes in the README', () => {
	const path = resolve('README.md');
	const readme = readFileSync(path, 'utf8');
	const between = /(<!-- coverage -->)[\s\S]*(<!-- \/coverage -->)/;
	const wanted = readme.replace(
		between,
		(_, open, close) => `${open}\n${coverageTable(remoteTools)}\n${close}`,
	);
	if (process.env.UPDATE_README) writeFileSync(path, wanted);
	else expect(readme).toBe(wanted);
});
