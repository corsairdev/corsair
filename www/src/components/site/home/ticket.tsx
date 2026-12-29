'use client';

import { useState } from 'react';
import { MCP_URL } from '@/lib/site-links';
import { AgentMark } from '../kit/agent-mark';
import { Copy } from '../kit/controls';
import { clients } from '../shell/header';
import { prompt } from '../shell/products';
import { AppLookup } from './app-lookup';
import { ClaimForm } from './claim-form';

const marks = [
	['Claude', 'claude'],
	['ChatGPT', 'chatgpt'],
	['Codex', 'codex'],
	['Cursor', 'cursor'],
	['OpenClaw', 'openclaw'],
	['Grok Build', 'grok-build'],
];
const tabs = ['MCP URL', 'Find my apps', 'Setup'];

function Setup() {
	return (
		<>
			<Copy text={prompt} />
			<div className="gw-caption gw-open">
				Open in{' '}
				{clients.map(([name, url]) => (
					<a key={name} href={url + encodeURIComponent(prompt)}>
						{name}
					</a>
				))}
			</div>
			<div className="gw-url">
				<strong>Manual setup</strong>
				<p>
					Add a remote MCP server in your agent’s settings. Paste this URL there
					and sign in. A browser tab alone may show “Unauthorized”.
				</p>
				<Copy text={MCP_URL} />
			</div>
		</>
	);
}
export function Ticket() {
	const [active, setActive] = useState(0);
	return (
		<div className="as-ticket">
			<div
				className="as-options"
				role="tablist"
				aria-label="Connect to Corsair"
			>
				{tabs.map((tab, i) => (
					<button
						type="button"
						role="tab"
						id={'gateway-tab-' + i}
						aria-selected={active === i}
						tabIndex={active === i ? 0 : -1}
						aria-controls={'gateway-panel-' + i}
						key={tab}
						onClick={() => setActive(i)}
						onKeyDown={(e) => {
							const next = (
								{
									ArrowRight: (i + 1) % tabs.length,
									ArrowLeft: (i + tabs.length - 1) % tabs.length,
									Home: 0,
									End: tabs.length - 1,
								} as Record<string, number>
							)[e.key];
							if (next === undefined) return;
							e.preventDefault();
							setActive(next);
							document.getElementById('gateway-tab-' + next)?.focus();
						}}
					>
						{tab}
					</button>
				))}
			</div>
			<div className="gw-panels">
				{[
					<ClaimForm
						key="address"
						onSetup={() => {
							setActive(2);
							document.getElementById('gateway-tab-2')?.focus();
						}}
					/>,
					<AppLookup key="lookup" />,
					<Setup key="setup" />,
				].map((panel, i) => (
					<div
						role="tabpanel"
						key={tabs[i]}
						id={'gateway-panel-' + i}
						aria-labelledby={'gateway-tab-' + i}
						inert={active !== i}
						hidden={active !== i}
					>
						{panel}
					</div>
				))}
			</div>
			<a className="gw-guides" href={'/agents#connect'}>
				<span>
					{marks.map(([name, id]) => (
						<i key={id} title={name}>
							<AgentMark id={id} />
						</i>
					))}
				</span>
				All setup guides
			</a>
		</div>
	);
}
