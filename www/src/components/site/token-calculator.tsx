'use client';

import { useState } from 'react';

import {
	CONTEXT_WINDOW,
	CORSAIR,
	MCP_SERVERS,
	MEASURED_ON,
} from '@/lib/site/mcp-cost';

const fmt = (n: number) => n.toLocaleString('en-US');
const pct = (n: number) => (n / CONTEXT_WINDOW) * 100;
const pctLabel = (n: number) => {
	const p = pct(n);
	return p < 10 ? `${p.toFixed(1)}%` : `${Math.round(p)}%`;
};

/**
 * Pick the apps you'd add as MCP servers; see what their tool lists take out
 * of a 200K context window, against Corsair's gateway, and what each one
 * can't do that Corsair can.
 */
export function TokenCalculator() {
	const [picked, setPicked] = useState<readonly string[]>(
		MCP_SERVERS.map((s) => s.id),
	);
	const chosen = MCP_SERVERS.filter((s) => picked.includes(s.id));
	const plain = chosen.reduce((sum, s) => sum + s.tokens, 0);
	const plainTools = chosen.reduce((sum, s) => sum + s.tools, 0);
	const corsair = chosen.length ? CORSAIR.tokens : 0;
	const saved = plain - corsair;
	const facts = chosen.flatMap((s) =>
		s.missing.map((m) => ({ ...m, app: s.name, tools: s.tools })),
	);

	const toggle = (id: string) =>
		setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

	return (
		<div className="calc">
			<fieldset className="calc-pick">
				<legend>Apps you’d add as MCP servers</legend>
				{MCP_SERVERS.map((s) => (
					<label key={s.id} className="calc-chip">
						<input
							type="checkbox"
							checked={picked.includes(s.id)}
							onChange={() => toggle(s.id)}
						/>
						<span>{s.name}</span>
					</label>
				))}
			</fieldset>

			<div className="calc-bars" aria-live="polite">
				<Bar
					label="Their own MCP servers"
					detail={`${fmt(plainTools)} tools`}
					tokens={plain}
					tone="plain"
				/>
				<Bar
					label="Through Corsair"
					detail={chosen.length ? `${CORSAIR.tools} tools` : '0 tools'}
					tokens={corsair}
					tone="corsair"
				/>
				<p className="calc-sum">
					{chosen.length ? (
						<>
							Corsair leaves <strong>{fmt(saved)}</strong> more tokens for your
							agent’s actual work, in every request.
						</>
					) : (
						'Pick an app to compare.'
					)}
				</p>
			</div>

			{facts.length ? (
				<div className="calc-facts">
					<h3>You’d think they could do this</h3>
					<ul>
						{facts.map((f) => (
							<li key={f.app + f.task} className="calc-fact">
								<span className="calc-app">{f.app} MCP</span>
								<p className="calc-task">{f.task}</p>
								<p>
									<strong>It can’t.</strong> {f.why}
								</p>
								<p className="calc-yes">
									Through Corsair: <code>{f.corsair}</code>
								</p>
							</li>
						))}
					</ul>
				</div>
			) : null}

			<p className="calc-note">
				Measured {MEASURED_ON} in Claude Code: the tokens each server’s tool
				list adds to a request, with only that server connected.{' '}
				{chosen.map((s) => `${s.name}: ${s.server}`).join('; ')}
				{chosen.length ? '. ' : ''}
				Tool definitions are sent with every request, so this is a cost per
				turn, not per conversation.
			</p>
		</div>
	);
}

function Bar({
	label,
	detail,
	tokens,
	tone,
}: {
	label: string;
	detail: string;
	tokens: number;
	tone: 'plain' | 'corsair';
}) {
	return (
		<div className={`calc-bar ${tone}`}>
			<div className="calc-bar-head">
				<span>{label}</span>
				<span className="calc-bar-num">
					{fmt(tokens)} tokens · {detail}
				</span>
			</div>
			<div
				className="calc-track"
				role="img"
				aria-label={`${pctLabel(tokens)} of a ${fmt(CONTEXT_WINDOW)}-token context window`}
			>
				<div
					className="calc-fill"
					style={{ width: `${Math.min(100, pct(tokens))}%` }}
				/>
			</div>
			<span className="calc-bar-pct">
				{pctLabel(tokens)} of a 200K context window
			</span>
		</div>
	);
}
