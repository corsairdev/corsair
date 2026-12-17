'use client';

import { useRef, useState } from 'react';
import { claimHref, MCP_URL } from '@/lib/site-links';
import { date } from './catalog.json';
import { Copy } from './controls';
import { clients } from './header';
import { home, prompt } from './products';
import type { Match } from './task';
import { searchTasks } from './task';

type App = { id: string; name: string; count: number };

function Setup() {
	return (
		<div className="as-config">
			<Copy text={prompt} />
			<Copy text={MCP_URL} />
			<div>
				Connect in{' '}
				{clients.map(([name, url]) => (
					<a key={name} href={url + encodeURIComponent(prompt)}>
						{name}
					</a>
				))}
			</div>
		</div>
	);
}
function Lookup({ stack }: { stack: boolean }) {
	const [query, setQuery] = useState('');
	const [loading, setLoading] = useState(false);
	const [note, setNote] = useState('');
	const [results, setResults] = useState<(App | Match)[]>([]);
	const current = useRef(0);
	const [expanded, setExpanded] = useState(false);
	const limit = stack ? 6 : 4;
	async function submit(value: string) {
		const request = ++current.current;
		setQuery(value);
		setExpanded(false);
		setResults([]);
		setNote('');
		setLoading(true);
		try {
			if (stack) {
				const response = await fetch(
					home + '/api/stack?domain=' + encodeURIComponent(value.trim()),
				);
				const data = await response.json();
				if (request !== current.current) return;
				if (!response.ok) {
					setNote(data.error);
					return;
				}
				// Show a mix of services before the rest of a suggested suite.
				const suite = new Set([
					'googledocs',
					'googledrive',
					'googlesheets',
					'googlecalendar',
					'teams',
					'onedrive',
				]);
				setResults(
					data.apps.sort(
						(a: App, b: App) =>
							Number(suite.has(a.id)) - Number(suite.has(b.id)),
					),
				);
				setNote(
					data.apps.length
						? (data.incomplete ? 'Partial DNS response. ' : '') +
								'DNS can suggest a suite of apps without confirming which ones you use.'
						: 'No matching public records. Try another domain or search by task.',
				);
			} else {
				const matches = await searchTasks(value);
				if (request !== current.current) return;
				setResults(matches);
				setNote(
					matches.length
						? 'Matching catalog operations. Nothing was run.'
						: 'No match. Try an app and an action, like “create a Linear issue”.',
				);
			}
		} catch {
			if (request === current.current)
				setNote(
					stack
						? 'Couldn’t check DNS. Please try again.'
						: 'Couldn’t load the catalog. Please try again.',
				);
		} finally {
			if (request === current.current) setLoading(false);
		}
	}
	const sample = stack ? 'linear.app' : 'Send a Slack message';
	return (
		<>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					if (query.trim()) submit(query);
				}}
			>
				<input
					type="text"
					aria-label={stack ? 'Company domain' : 'Task to look up'}
					placeholder={
						stack ? 'Your company domain' : 'What should your agent do?'
					}
					spellCheck={false}
					autoCapitalize="none"
					autoComplete="off"
					maxLength={stack ? 253 : 160}
					inputMode={stack ? 'url' : 'text'}
					required
					value={query}
					onChange={(e) => {
						current.current++;
						setLoading(false);
						setQuery(e.target.value);
						setNote('');
						setResults([]);
					}}
				/>
				<button type="submit" disabled={loading} className="as-start">
					{loading ? 'Checking…' : stack ? 'Find apps' : 'Find actions'}
				</button>
			</form>
			<div className="as-hint">
				{stack
					? 'Reads public DNS records.'
					: 'Searches the catalog in your browser.'}{' '}
				<button type="button" onClick={() => submit(sample)}>
					Try {stack ? sample : '“' + sample + '”'}
				</button>
			</div>
			<div role="status">{note}</div>
			{results.length > 0 && (
				<>
					<div className="as-match-head">
						<span>
							{stack ? results.length + ' suggested apps' : 'Operation'}
						</span>
						<span>{stack ? 'Operations' : 'App'}</span>
					</div>
					<ul
						className={stack ? 'as-matches as-suggestions' : 'as-matches'}
						aria-label="Suggested apps and operations"
					>
						{results.slice(0, expanded ? results.length : limit).map((app) => (
							<li key={app.id + ('path' in app ? app.path : '')}>
								{'path' in app ? (
									<>
										<code>{app.path}</code>
										<span>{app.name}</span>
									</>
								) : (
									<>
										<span>{app.name}</span>
										<code>{app.count.toLocaleString('en-US')}</code>
									</>
								)}
							</li>
						))}
					</ul>
					<div className="as-connect-found">
						<a href={claimHref({ apps: results.map((a) => a.id) })}>
							Connect these in Corsair
						</a>
						{results.length > limit && (
							<button
								type="button"
								aria-expanded={expanded}
								onClick={() => setExpanded(!expanded)}
							>
								{expanded ? 'Show fewer' : 'Show all ' + results.length}
							</button>
						)}
						<span>Catalog · {date}</span>
					</div>
				</>
			)}
		</>
	);
}
export function Ticket() {
	const tabs = ['Your stack', 'A task', 'Set up'];
	const [active, setActive] = useState(0);
	return (
		<div className="as-ticket">
			<div role="group" aria-label="Try Corsair" className="as-options">
				{tabs.map((tab, i) => (
					<button
						type="button"
						aria-pressed={active === i}
						onClick={() => setActive(i)}
						key={tab}
					>
						{tab}
					</button>
				))}
			</div>
			{tabs.map((tab, i) => (
				<div key={tab} hidden={active !== i}>
					{i === 2 ? <Setup /> : <Lookup stack={i === 0} />}
				</div>
			))}
		</div>
	);
}
