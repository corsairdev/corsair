'use client';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import type { CardLink } from '../kit/kit';
import { Cards } from '../kit/kit';
import { count as countOf } from '../kit/numbers';

const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');

// One choice, kept in the address so a filtered page can be shared. -1 is all.
function useChoice(param: string, values: string[]) {
	const [active, select] = useState(-1);
	const list = JSON.stringify(values);
	useEffect(() => {
		function restore() {
			const now = new URLSearchParams(window.location.search).get(param);
			select(now ? JSON.parse(list).indexOf(now) : -1);
		}
		restore();
		window.addEventListener('popstate', restore);
		return () => window.removeEventListener('popstate', restore);
	}, [param, list]);
	function choose(index: number) {
		if (index === active) return;
		const url = new URL(window.location.href);
		url.hash = '';
		if (index < 0) url.searchParams.delete(param);
		else url.searchParams.set(param, values[index]);
		window.history.pushState(null, '', url);
		select(index);
	}
	return { active, choose };
}

export function SkillBrowser({
	names,
	items,
}: {
	names: string[];
	items: { group: number; rank: number; card: CardLink }[];
}) {
	const { active, choose } = useChoice('category', names.map(slug));
	const results =
		active < 0
			? [...items].sort((a, b) => a.rank - b.rank)
			: items.filter((item) => item.group === active);
	return (
		<section className="as-width library-list">
			<Choices
				label="Skill categories"
				options={['All', ...names].map((name) => ({ name }))}
				chosen={active + 1}
				pick={(index) => choose(index - 1)}
			/>
			<h2 className="sr-only" aria-live="polite" aria-atomic="true">
				{active < 0 ? 'All skills' : names[active]},{' '}
				{countOf(results.length, 'skill')}
			</h2>
			<Cards wide cards={results.map((item) => item.card)} />
		</section>
	);
}

type Team = {
	id: string;
	name: string;
	summary: string;
	href?: string;
	art?: ReactNode;
	anchors: string[];
	cards: CardLink[];
	skills: { slug: string; name: string; app?: string }[];
};
// One team in each row: who it is for on the left, what they can open on the
// right. Pick an app to see only the tasks that use it.
export function TeamBrowser({
	apps,
	teams,
}: {
	apps: { id: string; name: string }[];
	teams: Team[];
}) {
	const { active, choose } = useChoice(
		'app',
		apps.map(({ id }) => id),
	);
	const app = apps[active];
	const shown = teams.map((team) => ({
		...team,
		cards: team.cards.filter((card) => !app || card.apps?.includes(app.id)),
	}));
	const count = shown.reduce((sum, { cards }) => sum + cards.length, 0);
	return (
		<>
			<div className="as-width library-pick">
				<strong>Which app do you use?</strong>
				<Choices
					label="Show tasks for one app"
					options={[
						{ name: 'All' },
						...apps.map(({ id, name }) => ({
							name,
							mark: <AppMark id={id} />,
						})),
					]}
					chosen={active + 1}
					pick={(index) => choose(index - 1)}
				/>
				<p aria-live="polite">
					{countOf(count, 'task')}
					{app && ' with ' + app.name}
				</p>
			</div>
			{shown.map(({ id, name, summary, href, art, anchors, cards, skills }) => (
				<section
					key={id}
					id={id}
					className="team-row"
					hidden={cards.length === 0}
				>
					<div className="as-width">
						<div className="team-name">
							<h2>{name}</h2>
							<p>{summary}</p>
							{href && (
								<a className="as-link" href={href}>
									Open the {name} page
								</a>
							)}
							{art}
						</div>
						<div>
							{anchors.map((anchor) => (
								<span key={anchor} id={anchor} />
							))}
							<Cards wide={cards.length === 3} cards={cards} />
							{skills.length > 0 && !app && (
								<nav className="team-skills-row" aria-label={name + ' skills'}>
									<strong>Skills</strong>
									{skills.map((skill) => (
										<a key={skill.slug} href={'/skills/' + skill.slug}>
											{skill.app && <AppMark id={skill.app} />}
											{skill.name}
										</a>
									))}
								</nav>
							)}
						</div>
					</div>
				</section>
			))}
		</>
	);
}
