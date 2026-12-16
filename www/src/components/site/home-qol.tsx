'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';

import {
	AccountsPanel,
	ApisPanel,
	MovePanel,
	PermissionsPanel,
	SharePanel,
} from '@/components/site/home-panels';

/**
 * What else you get: the things a plain MCP server can't do for you. A list
 * on the left, one open at a time, and on the right a small piece of the
 * real product doing it (components/site/home-panels.tsx).
 *
 * The open item's ink line fills over EVERY_MS and its animationend moves
 * to the next, so there is no timer: hover or focus pauses the line, and with
 * reduced motion the line doesn't run, so nothing cycles. Keyframes are in
 * site.css under "what else you get".
 */

const EVERY_MS = 6000;

const ITEMS = [
	{
		id: 'move',
		label: 'One URL',
		title: 'Take your URL anywhere',
		body: 'Move your one MCP URL between agents as you switch what you’re working on. Your connected apps come with it.',
		Panel: MovePanel,
	},
	{
		id: 'accounts',
		label: 'Accounts',
		title: 'Sign in more than once',
		body: 'Connect up to five accounts of the same app. Several Gmail accounts, several calendars, all behind one URL.',
		Panel: AccountsPanel,
	},
	{
		id: 'sharing',
		label: 'Sharing',
		title: 'Share one integration',
		body: 'Your team pays for one seat but several people need it? Connect it once and share it, so everyone’s agent can use it.',
		Panel: SharePanel,
	},
	{
		id: 'permissions',
		label: 'Permissions',
		title: 'Decide what each app may do',
		body: 'Give each integration its own permission level. Make Docs read-only, or set your calendar to Strict so it asks you before it sends an invite.',
		Panel: PermissionsPanel,
	},
	{
		id: 'apis',
		label: 'Pay-per-use APIs',
		title: 'Call paid APIs from Corsair',
		body: 'Parse a PDF, watch a webpage for changes or enrich a contact, straight from Corsair. We store the results, so you don’t have to fetch them again.',
		Panel: ApisPanel,
	},
] as const;

export function HomeQol() {
	const [at, setAt] = useState(0);
	const [paused, setPaused] = useState(false);
	const { Panel } = ITEMS[at];

	return (
		<div
			className="qol"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
			onFocus={() => setPaused(true)}
			onBlur={() => setPaused(false)}
		>
			<div className="qol-list" role="tablist" aria-orientation="vertical">
				{ITEMS.map((item, i) => {
					const open = i === at;
					return (
						<div key={item.id} className={`qol-item${open ? ' open' : ''}`}>
							<button
								type="button"
								role="tab"
								id={`qol-tab-${item.id}`}
								aria-selected={open}
								aria-controls="qol-stage"
								onClick={() => setAt(i)}
							>
								<span className="qol-label">
									<b>{String(i + 1).padStart(2, '0')}</b> {item.label}
								</span>
								<h3>{item.title}</h3>
							</button>
							<div className="qol-body">
								<p>{item.body}</p>
							</div>
							{open ? (
								<i
									key={at}
									className="qol-line"
									style={
										{
											animationDuration: `${EVERY_MS}ms`,
											animationPlayState: paused ? 'paused' : 'running',
										} as CSSProperties
									}
									onAnimationEnd={() => setAt((a) => (a + 1) % ITEMS.length)}
								/>
							) : null}
						</div>
					);
				})}
			</div>

			<div
				className="qol-stage"
				id="qol-stage"
				role="tabpanel"
				aria-labelledby={`qol-tab-${ITEMS[at].id}`}
			>
				{/* keyed so each panel plays from its first frame */}
				<Panel key={at} />
			</div>
		</div>
	);
}
