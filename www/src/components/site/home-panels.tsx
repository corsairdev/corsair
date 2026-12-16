'use client';

import type { CSSProperties, ReactNode } from 'react';

import { FlapText, usePlayOnView } from '@/components/site/flap';
import { integrationIconUrl } from '@/lib/integrations-catalog';

/**
 * Small, real pieces of the product for the home page: what else you get and
 * the engineering behind it. Each is drawn in HTML from what Hub and the
 * plugins actually show (grant modes from hub lib/grant-modes.ts, op names
 * from packages/*), and plays one short move the first time it is on
 * screen. Reduced motion, no JS and the server render get the end state.
 * Keyframes are in (site)/home.css under "panels".
 */

type PlayState = 'still' | 'ready' | 'play';

function Panel({
	className,
	label,
	children,
}: {
	className: string;
	label: string;
	children: (state: PlayState) => ReactNode;
}) {
	const [ref, state] = usePlayOnView<HTMLDivElement>();
	return (
		<div
			ref={ref}
			className={`uip ${className}`}
			data-play={state}
			role="img"
			aria-label={label}
		>
			<div aria-hidden="true" className="uip-in">
				{children(state)}
			</div>
		</div>
	);
}

/** Delay for a keyframe step, in ms. */
const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

function Logo({ id, size = 20 }: { id: string; size?: number }) {
	return (
		<span className="app-logo" style={{ width: size, height: size }}>
			<img src={integrationIconUrl(id)} alt="" width={size} height={size} />
		</span>
	);
}

function Client({ src }: { src: string }) {
	return (
		<span className="app-logo" style={{ width: 20, height: 20 }}>
			<img src={src} alt="" width={20} height={20} />
		</span>
	);
}

/** A status on board cells, flipped in when the panel plays. */
function Status({
	text,
	state,
	delay,
	tone = 'ok',
}: {
	text: string;
	state: PlayState;
	delay: number;
	tone?: 'ok' | 'live' | 'dim';
}) {
	return (
		<span className="uip-status" data-tone={tone}>
			<FlapText
				text={text}
				on={state !== 'ready'}
				still={state !== 'play'}
				stagger={60}
				delay={delay}
			/>
		</span>
	);
}

/* ── what else you get ─────────────────────────────────────── */

/** One URL: the same address, connected in three agents. */
export function MovePanel() {
	const agents = [
		['Claude', '/clients/claude.svg'],
		['Cursor', 'https://hub.corsair.dev/icon/cursor.com'],
		['Codex', 'https://hub.corsair.dev/icon/openai.com'],
	] as const;
	return (
		<Panel
			className="uip-move"
			label="One URL, ada.lug.dev/work, connected in Claude, Cursor and Codex"
		>
			{(state) => (
				<>
					<div className="uip-plate">
						<span className="uip-sign">YOUR URL</span>
						<code>ada.lug.dev/work</code>
					</div>
					<ul className="uip-list">
						{agents.map(([name, src], i) => (
							<li key={name} className="uip-row uip-step" style={at(i * 420)}>
								<Client src={src} />
								<span className="uip-name">{name}</span>
								<span className="uip-sub">same apps</span>
								<Status text="CONNECTED" state={state} delay={i * 420 + 200} />
							</li>
						))}
					</ul>
				</>
			)}
		</Panel>
	);
}

/** Accounts: two Gmail accounts behind one URL, and how an agent picks one. */
export function AccountsPanel() {
	return (
		<Panel
			className="uip-accounts"
			label="Gmail with two accounts, work and personal; the agent names one with as: work"
		>
			{(state) => (
				<>
					<div className="uip-head">
						<Logo id="gmail" />
						<span className="uip-name">Gmail</span>
						<span className="uip-sub">2 accounts</span>
					</div>
					<ul className="uip-list">
						<li className="uip-row">
							<span className="uip-avatar">A</span>
							<span className="uip-name">ada@acme.com</span>
							<span className="uip-tag">work</span>
						</li>
						<li className="uip-row uip-step" style={at(500)}>
							<span className="uip-avatar">A</span>
							<span className="uip-name">ada.lovelace@gmail.com</span>
							<span className="uip-tag">personal</span>
						</li>
					</ul>
					<div className="uip-code">
						<FlapText
							text={'gmail.messages.list({}, { as: "work" })'}
							on={state !== 'ready'}
							still={state !== 'play'}
							stagger={18}
							delay={900}
						/>
					</div>
				</>
			)}
		</Panel>
	);
}

/** Sharing: one Figma connection, shared with two teammates. */
export function SharePanel() {
	return (
		<Panel
			className="uip-share"
			label="A share dialog: Figma shared with Sam and Lee, so their agents can use it"
		>
			{() => (
				<>
					<div className="uip-head">
						<Logo id="figma" />
						<span className="uip-name">Share Figma</span>
					</div>
					<div className="uip-field">Add people by email</div>
					<ul className="uip-list">
						{[
							['S', 'Sam Ortiz', 'sam@acme.com'],
							['L', 'Lee Park', 'lee@acme.com'],
						].map(([a, name, mail], i) => (
							<li
								key={mail}
								className="uip-row uip-step"
								style={at(300 + i * 500)}
							>
								<span className="uip-avatar">{a}</span>
								<span className="uip-who">
									<span className="uip-name">{name}</span>
									<span className="uip-sub">{mail}</span>
								</span>
								<span className="uip-tag">Can use</span>
							</li>
						))}
					</ul>
					<div className="uip-actions">
						<span className="uip-btn">Cancel</span>
						<span className="uip-btn uip-go uip-press" style={at(1500)}>
							Share
						</span>
					</div>
				</>
			)}
		</Panel>
	);
}

const MODES = ['Read', 'Cautious', 'Strict', 'Open'] as const;

/** Permissions: each app its own mode; Calendar moves to Strict, so writes ask first. */
export function PermissionsPanel() {
	const apps = [
		{ id: 'googledocs', name: 'Google Docs', mode: 0, from: 0 },
		{ id: 'googlecalendar', name: 'Google Calendar', mode: 2, from: 1 },
		{ id: 'slack', name: 'Slack', mode: 1, from: 1 },
	];
	return (
		<Panel
			className="uip-perm"
			label="Permissions: Google Docs read only, Google Calendar strict so a write needs approval, Slack cautious"
		>
			{() => (
				<>
					<ul className="uip-list">
						{apps.map((a) => (
							<li key={a.id} className="uip-row uip-perm-row">
								<Logo id={a.id} />
								<span className="uip-name">{a.name}</span>
								<span
									className="uip-seg"
									style={
										{
											'--to': a.mode,
											'--from': a.from,
										} as CSSProperties
									}
									data-moves={a.mode !== a.from || undefined}
								>
									<i className="uip-seg-mark" />
									{MODES.map((m, i) => (
										<span key={m} data-on={i === a.mode || undefined}>
											{m}
										</span>
									))}
								</span>
							</li>
						))}
					</ul>
					<div className="uip-means">
						<b>Strict.</b> A write needs approval. Destructive calls are
						refused.
					</div>
				</>
			)}
		</Panel>
	);
}

/** Pay-per-use APIs: the first parse runs; asking again reads what Corsair stored. */
export function ApisPanel() {
	return (
		<Panel
			className="uip-apis uip-board"
			label="Reducto parses invoice.pdf once; the second time the result comes from Corsair's store"
		>
			{(state) => (
				<ol className="uip-calls">
					<li className="uip-step" style={at(0)}>
						<span className="uip-app">REDUCTO</span>
						<span className="uip-op">parse.parse invoice.pdf</span>
						<Status text="DONE" state={state} delay={500} />
					</li>
					<li className="uip-step" style={at(1300)}>
						<span className="uip-app">REDUCTO</span>
						<span className="uip-op">parse.parse invoice.pdf</span>
						<Status text="STORED" state={state} delay={1700} tone="live" />
					</li>
					<li className="uip-step uip-foot" style={at(1900)}>
						Asked again: read from Corsair, not fetched twice
					</li>
				</ol>
			)}
		</Panel>
	);
}

/* ── the engineering behind it ─────────────────────────────── */

/** Webhooks: a Slack message lands seconds after it was sent, and is indexed. */
export function WebhookPanel() {
	return (
		<Panel
			className="uip-hook"
			label="A Slack message from Sam in #design, sent just now, already indexed"
		>
			{(state) => (
				<>
					<div className="uip-head">
						<Logo id="slack" />
						<span className="uip-name"># design</span>
					</div>
					<ul className="uip-list uip-msgs">
						<li className="uip-msg">
							<span className="uip-avatar">L</span>
							<span>
								<span className="uip-name">Lee Park</span>{' '}
								<span className="uip-sub">9:12</span>
								<span className="uip-text">Review deck is in the drive.</span>
							</span>
						</li>
						<li className="uip-msg uip-step" style={at(300)}>
							<span className="uip-avatar">S</span>
							<span>
								<span className="uip-name">Sam Ortiz</span>{' '}
								<span className="uip-sub">just now</span>
								<span className="uip-text">Moving the review to 3pm.</span>
							</span>
						</li>
					</ul>
					<div className="uip-strip">
						<span className="uip-app">WEBHOOK</span>
						<span className="uip-op">message</span>
						<Status text="INDEXED" state={state} delay={900} />
					</div>
				</>
			)}
		</Panel>
	);
}

/** Index: one search finds Bob in three apps, as one person. */
export function SearchPanel() {
	const hits = [
		['slack', '#eng', 'PR for the billing fix is up.'],
		['gmail', 'Inbox', 'Q3 numbers attached'],
		['linear', 'ENG-214', 'Commented: ready for review'],
	] as const;
	return (
		<Panel
			className="uip-search"
			label="Search for what Bob sent finds him in Slack, Gmail and Linear as one person"
		>
			{(state) => (
				<>
					<div className="uip-query">
						<FlapText
							text="what did Bob send?"
							on={state !== 'ready'}
							still={state !== 'play'}
							stagger={28}
						/>
					</div>
					<div className="uip-person uip-step" style={at(700)}>
						<span className="uip-avatar">B</span>
						<span className="uip-name">Bob Lee</span>
						<span className="uip-sub">one person, 3 apps</span>
					</div>
					<ul className="uip-list">
						{hits.map(([id, where, text], i) => (
							<li
								key={id}
								className="uip-row uip-step"
								style={at(950 + i * 180)}
							>
								<Logo id={id} size={18} />
								<span className="uip-where">{where}</span>
								<span className="uip-text">{text}</span>
							</li>
						))}
					</ul>
				</>
			)}
		</Panel>
	);
}

/** Wrapped tools: a chain agents keep making becomes one call. */
export function WrapPanel() {
	return (
		<Panel
			className="uip-wrap uip-board"
			label="Three Gmail calls agents keep chaining, wrapped into one tool"
		>
			{(state) => (
				<>
					<ol className="uip-calls uip-chain">
						{['messages.list', 'messages.get', 'threads.get'].map((op) => (
							<li key={op}>
								<span className="uip-app">GMAIL</span>
								<span className="uip-op">{op}</span>
							</li>
						))}
					</ol>
					<ol className="uip-calls">
						<li className="uip-one uip-step" style={at(1200)}>
							<span className="uip-app">GMAIL</span>
							<span className="uip-op">one wrapped tool</span>
							<Status text="1 CALL" state={state} delay={1500} />
						</li>
					</ol>
				</>
			)}
		</Panel>
	);
}
