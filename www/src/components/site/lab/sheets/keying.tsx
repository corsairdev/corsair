'use client';

import Link from 'next/link';

import type { KeyRow } from './data';
import { fmt, SET, sheetHref } from './data';
import { MODES, useMode } from './mode';
import { VerdictMark } from './modes';

const AUTH: Record<string, string> = { oauth_2: 'OAuth', api_key: 'API key' };

function Waits({ r }: { r: KeyRow }) {
	const { mode } = useMode();
	if (mode === 'open') return <span className="ssk-none">Nothing waits</span>;
	if (mode === 'read')
		return (
			<span className="ssk-none">{fmt(r.write + r.undo)} changes refused</span>
		);
	const n = mode === 'strict' ? r.write + r.undo : r.undo;
	const op = mode === 'strict' ? r.writeOp : r.undoOp;
	return (
		<span className="ssk-waits">
			<VerdictMark v="asks" />
			<span>
				<span className="ssk-n">
					{fmt(n)} of {fmt(r.ops)}
				</span>
				<code>e.g. {op}</code>
			</span>
		</span>
	);
}

/**
 * Sheet A-401: the keying schedule. One row per app: which key it takes, who
 * holds that key, whether the agent ever sees it, and what waits for your OK
 * in the mode picked on A-201. The last column follows that pick.
 */
export function KeyingSchedule() {
	const { mode } = useMode();
	const name = MODES.find((m) => m.id === mode)?.name;
	return (
		<div className="ssk">
			<table className="ssk-table">
				<caption>
					Keying schedule · {SET.keys.length} of {fmt(SET.apps)} apps
				</caption>
				<thead>
					<tr>
						<th scope="col">Sheet</th>
						<th scope="col">App</th>
						<th scope="col">Key</th>
						<th scope="col">Held by</th>
						<th scope="col">Agent sees the key</th>
						<th scope="col" className="ssk-waits-h">
							Waits for your OK, in {name}
						</th>
					</tr>
				</thead>
				<tbody>
					{SET.keys.map((r) => (
						<tr key={r.id}>
							<td className="ssk-no">
								<code>{r.number}</code>
							</td>
							<th scope="row" className="ssk-app">
								<Link href={sheetHref(r.id)}>{r.name}</Link>
							</th>
							<td className="ssk-key">
								{r.auth.map((a) => AUTH[a] ?? a).join(' or ')}
							</td>
							<td className="ssk-held">Corsair</td>
							<td className="ssk-never">Never</td>
							<td className="ssk-w">
								<span className="ssk-w-k">Waits for your OK, in {name}</span>
								<Waits r={r} />
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="ssk-foot">
				The same holds for all {fmt(SET.apps)} apps. Counts are each app’s
				operations by kind, from the catalog.
			</p>
		</div>
	);
}
