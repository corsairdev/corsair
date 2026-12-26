'use client';

import { useRef, useState } from 'react';
import { MAX_APPS } from '@/lib/claim-passage';
import { PUBLIC_DOMAIN_HINT, publicDomain } from '@/lib/public-domain';
import { claimHref } from '@/lib/site-links';
import { AppMark } from '../kit/app-mark';
import { Send, Wait } from '../kit/wait';

type App = { id: string; name: string; count: number };

// The list at the size it will have, so the page moves once, when you ask.
const Looking = ({ domain }: { domain: string }) => (
	<div className="gw-results" aria-busy="true">
		<div className="gw-actions">
			<Wait>Reading the public records of {domain}…</Wait>
		</div>
		<div className="gw-list" aria-hidden="true">
			{Array.from({ length: 8 }, (_, i) => (
				<i key={i} className="gw-blank" />
			))}
		</div>
		<div className="gw-actions">
			<small>It takes a few seconds at most.</small>
			<button className="as-start" type="button" disabled>
				Continue
			</button>
		</div>
	</div>
);

/** Suggests apps from the public records of a company’s domain. */
export function AppLookup() {
	const [query, setQuery] = useState('');
	const [loading, setLoading] = useState(false);
	const [note, setNote] = useState('');
	const [results, setResults] = useState<App[]>([]);
	const [selected, setSelected] = useState<string[]>([]);
	const limit = Math.min(results.length, MAX_APPS);
	const full = selected.length === limit;
	const current = useRef(0);
	async function submit(value: string) {
		const request = ++current.current;
		const domain = publicDomain(value);
		setQuery(value);
		setResults([]);
		setSelected([]);
		setNote(domain ? '' : PUBLIC_DOMAIN_HINT);
		setLoading(!!domain);
		if (!domain) return;
		try {
			const response = await fetch(
				'/api/stack?domain=' + encodeURIComponent(domain),
				{ signal: AbortSignal.timeout(8000) },
			);
			const data = await response.json();
			if (request !== current.current) return;
			if (!response.ok) {
				setNote(data.error || 'Try another domain.');
				return;
			}
			const suite = new Set([
				'googledocs',
				'googledrive',
				'googlesheets',
				'googlecalendar',
				'teams',
				'onedrive',
			]);
			const apps: App[] = data.apps.sort(
				(a: App, b: App) => Number(suite.has(a.id)) - Number(suite.has(b.id)),
			);
			setResults(apps);
			setNote(
				apps.length
					? (data.incomplete ? 'Partial DNS results. ' : '') +
							(apps.length > MAX_APPS
								? 'Choose up to ' + MAX_APPS + ' apps for setup.'
								: 'These are suggestions. Choose the apps you use.')
					: 'No public clues found. You can still pick apps in setup.',
			);
		} catch {
			if (request === current.current)
				setNote(
					'We couldn’t read the records. Look at your connection and try again.',
				);
		} finally {
			if (request === current.current) setLoading(false);
		}
	}
	return (
		<>
			<form
				className="gw-line"
				onSubmit={(e) => {
					e.preventDefault();
					if (query.trim()) submit(query);
				}}
			>
				<input
					aria-label="Company domain"
					placeholder="Company domain"
					autoCapitalize="none"
					autoComplete="off"
					spellCheck={false}
					inputMode="url"
					required
					maxLength={253}
					value={query}
					onChange={(e) => {
						current.current++;
						setLoading(false);
						setQuery(e.target.value);
						setNote('');
						setResults([]);
						setSelected([]);
					}}
				/>
				<Send busy={loading}>Find apps</Send>
			</form>
			{loading ? (
				<Looking domain={query.trim()} />
			) : results.length ? (
				<div className="gw-results">
					<div className="gw-actions">
						<span role="status">
							{selected.length
								? selected.length + ' of ' + results.length + ' selected'
								: results.length + ' suggested apps'}
						</span>
						<button
							type="button"
							className="gw-text"
							onClick={() =>
								setSelected(
									full ? [] : results.slice(0, limit).map((a) => a.id),
								)
							}
						>
							{full
								? 'Clear all'
								: results.length > limit
									? 'Select first ' + limit
									: 'Select all'}
						</button>
					</div>
					<div className="gw-list">
						{results.map((app) => (
							<label key={app.id}>
								<input
									type="checkbox"
									disabled={full && !selected.includes(app.id)}
									checked={selected.includes(app.id)}
									onChange={(e) =>
										setSelected(
											e.target.checked
												? [...selected, app.id]
												: selected.filter((id) => id !== app.id),
										)
									}
								/>
								<AppMark id={app.id} />
								<span>{app.name}</span>
							</label>
						))}
					</div>
					<div className="gw-actions">
						<small>{note}</small>
						{selected.length > 0 ? (
							<a
								className="as-start"
								href={claimHref({ apps: selected }) + '&source=discovery'}
							>
								Continue ({selected.length})
							</a>
						) : (
							<button className="as-start" type="button" disabled>
								Continue
							</button>
						)}
					</div>
				</div>
			) : (
				<div className="gw-caption" role="status">
					{note ? (
						<>
							{note}{' '}
							<a className="gw-text" href="/start">
								Pick apps manually
							</a>
						</>
					) : (
						<>
							We check your domain’s public mail and verification records for
							clues. No inbox access.{' '}
							<button
								type="button"
								className="gw-text"
								onClick={() => submit('linear.app')}
							>
								Try linear.app
							</button>
						</>
					)}
				</div>
			)}
		</>
	);
}
