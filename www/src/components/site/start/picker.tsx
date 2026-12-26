import { Check, MagnifyingGlass, X } from '@phosphor-icons/react';
import { useRef, useState } from 'react';
import { MAX_APPS } from '@/lib/claim-passage';
import { listNames, skillApps, skillBySlug } from '@/lib/gateway-skills';
import { AppIcon } from './app-icon';
import type { Flow, StartProps } from './use-setup';

/** Step 2: the apps behind the address. */
export function Picker({
	flow,
	skills,
	appNames,
}: { flow: Flow } & Pick<StartProps, 'skills' | 'appNames'>) {
	const {
		api: { p, send },
		catalog,
	} = flow;
	const [query, setQuery] = useState('');
	const [limit, show] = useState(12);
	const input = useRef<HTMLInputElement>(null);
	const skill = skillBySlug(skills, p.skill);
	const searching = !!query.trim();
	const ids = searching
		? catalog.search(query, catalog.ids.size).map((a) => a.id)
		: catalog.shelf(skill ? skillApps(skill) : []);
	const full = p.apps.length >= MAX_APPS;
	const missing =
		skill?.required.filter((id) => !p.apps.includes(id) && catalog.byId(id)) ??
		[];
	function search(value: string) {
		setQuery(value);
		show(12);
	}
	return (
		<>
			{skill && (
				<p className="setup-skill">
					<strong>{skill.name}</strong>
					{missing.length
						? ' still needs ' + listNames(appNames, missing) + '.'
						: skill.required.length
							? ' requires ' + listNames(appNames, skill.required) + '.'
							: ' · Choose the apps you use.'}
				</p>
			)}
			<div className="setup-field">
				<MagnifyingGlass size={20} aria-hidden />
				<input
					ref={input}
					type="search"
					className="ph-no-capture"
					aria-label="Search apps"
					value={query}
					placeholder={
						'Search ' + catalog.ids.size.toLocaleString('en-US') + ' apps'
					}
					onChange={(e) => search(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
							e.preventDefault();
							if (ids.length === 1 && !p.apps.includes(ids[0]) && !full)
								send({ type: 'toggleApp', id: ids[0] });
						}
					}}
				/>
				{query && (
					<button
						type="button"
						aria-label="Clear search"
						onClick={() => {
							search('');
							input.current?.focus();
						}}
					>
						<X size={18} />
					</button>
				)}
			</div>
			<div className="setup-meta" role="status">
				<span>
					{searching
						? ids.length + ' ' + (ids.length === 1 ? 'result' : 'results')
						: skill
							? 'Suggested apps'
							: 'Popular apps'}
				</span>
				<span>
					{full
						? 'Remove an app to add another'
						: p.apps.length + ' of ' + MAX_APPS + ' selected'}
				</span>
			</div>
			<div className="setup-options" role="group" aria-label="Apps">
				{ids.slice(0, limit).map((id) => {
					const name = catalog.byId(id)?.name ?? id;
					const on = p.apps.includes(id);
					return (
						<button
							key={id}
							type="button"
							aria-pressed={on}
							disabled={full && !on}
							onClick={() => send({ type: 'toggleApp', id })}
						>
							<AppIcon id={id} name={name} size={23} />
							<span translate="no">{name}</span>
							{on && <Check aria-hidden weight="bold" size={16} />}
						</button>
					);
				})}
			</div>
			{ids.length === 0 && (
				<p className="setup-hint">
					{searching
						? 'No apps found. Try a shorter name or clear the search.'
						: 'The app list didn’t load. Refresh to try again.'}
				</p>
			)}
			{ids.length > limit && (
				<button
					type="button"
					className="setup-edit setup-more"
					onClick={() => show(limit + 12)}
				>
					Show {Math.min(12, ids.length - limit)} more apps
				</button>
			)}
		</>
	);
}
