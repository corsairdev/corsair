'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useState } from 'react';

/**
 * Where Corsair goes and what changes, one tab per kind of agent. Each panel
 * pairs the copy with a transcript of that agent working through Corsair, on
 * the board surface. The transcripts are illustrative; every operation they
 * name exists in the catalog.
 */

type Line =
	| { k: 'you'; t: string }
	| { k: 'call'; tool: string; arg: string }
	| { k: 'hit'; app: string; t: string; meta: string }
	| { k: 'ok'; t: string }
	| { k: 'agent'; t: string };

type Case = {
	id: string;
	tab: string;
	icon: ReactNode;
	agents: string;
	title: string;
	lede: string;
	gains: readonly [string, string][];
	cta: string;
	frame: string;
	demo: readonly Line[];
};

const img = (src: string) => <img src={src} alt="" width={18} height={18} />;

const CASES: readonly Case[] = [
	{
		id: 'personal',
		tab: 'Personal agents',
		icon: img('/clients/openclaw.svg'),
		agents: 'OpenClaw',
		title: 'An assistant that already knows',
		lede: 'A personal agent works across your mail, chat and calendar all day. With Corsair it searches every app in one call and acts in any of them, without a separate MCP server per app.',
		gains: [
			[
				'Fewer tokens',
				'One search returns the records that matter, not whole inboxes.',
			],
			[
				'More accurate',
				'People are matched across apps, so Bob is the same Bob everywhere.',
			],
			['Faster', 'One call instead of a round trip per app.'],
		],
		cta: 'Add Corsair to OpenClaw',
		frame: 'openclaw',
		demo: [
			{ k: 'you', t: 'what did bob send me about the launch?' },
			{ k: 'call', tool: 'search', arg: '"bob" "launch"' },
			{
				k: 'hit',
				app: 'Gmail',
				t: 'Re: launch checklist',
				meta: 'Bob Kim · Tue',
			},
			{
				k: 'hit',
				app: 'Slack',
				t: '#launch “moving it to Thursday”',
				meta: '@bob · Wed',
			},
			{
				k: 'hit',
				app: 'Linear',
				t: 'ENG-212 Launch blockers',
				meta: 'Bob · Wed',
			},
			{
				k: 'agent',
				t: 'Bob sent the checklist Tuesday, moved the launch to Thursday in #launch, and owns ENG-212.',
			},
		],
	},
	{
		id: 'coding',
		tab: 'Coding agents',
		icon: img('/clients/claude.svg'),
		agents: 'Claude Code · OpenCode',
		title: 'More context window for code',
		lede: 'Coding agents re-send every tool definition on every turn. Corsair keeps that list to 11 tools, and every GitHub, Linear and Slack operation is still one call away when the agent needs it.',
		gains: [
			['Fewer tokens', 'A short tool list leaves the window for your code.'],
			[
				'More accurate',
				'The whole API, so the agent never works around a missing tool.',
			],
			['Faster', 'It fixes the CI run itself instead of handing you a link.'],
		],
		cta: 'Add Corsair to Claude Code',
		frame: '~/payments · claude',
		demo: [
			{ k: 'you', t: 'CI is red on #412. fix it' },
			{
				k: 'call',
				tool: 'github.actions.listJobsForWorkflowRun',
				arg: 'run 8812',
			},
			{
				k: 'hit',
				app: 'GitHub',
				t: 'test (ubuntu) failed',
				meta: 'timeout · payments.spec',
			},
			{
				k: 'call',
				tool: 'github.actions.reRunWorkflowFailedJobs',
				arg: 'run 8812',
			},
			{ k: 'ok', t: 'Re-run started' },
			{
				k: 'agent',
				t: 'A flaky timeout in payments.spec. I re-ran the failed job and raised its timeout in the test.',
			},
		],
	},
	{
		id: 'chat',
		tab: 'Chat apps',
		icon: img('/clients/chatgpt.svg'),
		agents: 'Claude · ChatGPT',
		title: 'Every app in one connector',
		lede: 'Add Corsair as one connector instead of one per app. Ask what changed on a project this week and the answer pulls from Gmail, Slack, Linear and GitHub together, current to the minute.',
		gains: [
			['Fewer tokens', 'One connector’s tools instead of every app’s.'],
			['More accurate', 'Answers cite the records they came from.'],
			['Faster', 'The index answers; the apps aren’t crawled one by one.'],
		],
		cta: 'Add Corsair to Claude or ChatGPT',
		frame: 'claude.ai',
		demo: [
			{ k: 'you', t: 'What changed on the launch this week?' },
			{ k: 'call', tool: 'search', arg: '"launch" this week' },
			{
				k: 'hit',
				app: 'GitHub',
				t: '3 PRs merged into release/2.4',
				meta: 'Mon–Thu',
			},
			{ k: 'hit', app: 'Linear', t: 'ENG-212 moved to In Review', meta: 'Wed' },
			{
				k: 'hit',
				app: 'Slack',
				t: '#launch date moved to Thursday',
				meta: 'Wed',
			},
			{
				k: 'agent',
				t: 'The launch moved to Thursday. Three release PRs merged and the last blocker is in review.',
			},
		],
	},
];

export function HomeUseCases() {
	const [at, setAt] = useState(0);
	const c = CASES[at];
	return (
		<div className="uc">
			<div className="uc-tabs" role="tablist" aria-label="Where Corsair goes">
				{CASES.map((x, i) => (
					<button
						key={x.id}
						type="button"
						role="tab"
						id={`uc-tab-${x.id}`}
						aria-selected={i === at}
						aria-controls="uc-panel"
						className="uc-tab"
						onClick={() => setAt(i)}
						onKeyDown={(e) => {
							const d =
								e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
							if (!d) return;
							const n = (at + d + CASES.length) % CASES.length;
							setAt(n);
							document.getElementById(`uc-tab-${CASES[n].id}`)?.focus();
						}}
						tabIndex={i === at ? 0 : -1}
					>
						<span className="uc-ico">{x.icon}</span>
						{x.tab}
					</button>
				))}
			</div>
			<div
				className="uc-panel"
				id="uc-panel"
				role="tabpanel"
				aria-labelledby={`uc-tab-${c.id}`}
			>
				<div className="uc-copy">
					<span className="uc-label">{c.agents}</span>
					<h3>{c.title}</h3>
					<p className="uc-lede">{c.lede}</p>
					<dl className="uc-gains">
						{c.gains.map(([k, v]) => (
							<div key={k}>
								<dt>{k}</dt>
								<dd>{v}</dd>
							</div>
						))}
					</dl>
					<Link href="/connect" className="btn primary">
						{c.cta}
					</Link>
				</div>
				<div
					className="uc-demo"
					aria-label={`Example: ${c.agents} through Corsair`}
				>
					<div className="uc-frame">
						<i />
						<i />
						<i />
						<span>{c.frame}</span>
					</div>
					<ol className="uc-lines">
						{c.demo.map((l, i) => (
							<li key={c.id + i} className={`uc-l ${l.k}`}>
								{l.k === 'you' ? (
									<>
										<b>›</b> {l.t}
									</>
								) : l.k === 'call' ? (
									<>
										<span className="uc-tool">corsair.{l.tool}</span>{' '}
										<span className="uc-arg">{l.arg}</span>
									</>
								) : l.k === 'hit' ? (
									<>
										<span className="uc-app">{l.app}</span>
										<span className="uc-t">{l.t}</span>
										<span className="uc-meta">{l.meta}</span>
									</>
								) : l.k === 'ok' ? (
									<>✓ {l.t}</>
								) : (
									l.t
								)}
							</li>
						))}
					</ol>
				</div>
			</div>
			<p className="uc-note">
				Example conversations. Names and records are illustrative.
			</p>
		</div>
	);
}
