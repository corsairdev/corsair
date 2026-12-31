import type { GatewaySkill } from '@/lib/gateway-skills';
import {
	categorySlug,
	USE_CASE_APP_NAMES,
	USE_CASES,
	useCaseAppName,
	useCasesByCategory,
} from '@/lib/use-cases';
import { hasResult, ResultScene } from '../drawing/scenes';
import type { CardLink } from '../kit/kit';
import { cases } from './cases';
import { DepartmentArt } from './department-art';
import { guides } from './department-guides';
import type { Department } from './departments';
import { departments, exampleIds } from './departments';
import { TeamBrowser } from './filters';
import './library.css';

const doors = [
	{
		id: 'use-cases',
		href: '/use-cases',
		name: 'Use cases by team',
		line: 'See a finished task and its answer, then try it with your data.',
		who: 'For anyone with an agent',
		icon: 'M4 20V9l8-5l8 5v11ZM9 20v-6h6v6M9 10.500h6',
	},
	{
		id: 'skills',
		href: '/skills',
		name: 'Ready-to-use skills',
		line: 'Copy a routine your agent can run again, such as a morning brief.',
		who: 'For anyone with an agent',
		icon: 'M6 3h9l4 4v14H6ZM15 3v4h4M9 11h7M9 14.500h7M9 18h4',
	},
	{
		id: 'build',
		href: '/use-cases/build',
		name: 'Build with the SDK',
		line: 'Follow a guide with code and put it in your own product.',
		who: 'For developers',
		icon: 'M9 7l-5 5l5 5M15 7l5 5l-5 5M13 5l-2 14',
	},
] as const;

// The same three doors, in the same place, on all three pages.
export function LibraryNav({
	active,
}: {
	active: (typeof doors)[number]['id'];
}) {
	return (
		<nav aria-label="Use cases, skills and guides" className="as-width doors">
			{doors.map(({ id, href, name, line, who, icon }) => (
				<a
					key={id}
					href={href}
					aria-current={id === active ? 'page' : undefined}
				>
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path d={icon} />
					</svg>
					<span>
						<strong>{name}</strong>
						{line}
						<small>{who}</small>
					</span>
				</a>
			))}
		</nav>
	);
}

// Links to the older categories of this page still land on their first task.
const anchors = new Map(
	useCasesByCategory().map((group) => [
		group.useCases[0]?.slug,
		categorySlug(group.category),
	]),
);
const appNames = (apps: readonly string[]) =>
	apps.map(useCaseAppName).join(' + ');

// A finished task as a card, the same on every page that links to it.
export function taskCard(slug: string): CardLink[] {
	return USE_CASES.filter((u) => u.slug === slug).map((u) => ({
		href: '/use-cases/' + slug,
		title: u.name,
		line: cases.find((c) => c.slug === slug)?.summary ?? u.summary,
		apps: u.apps,
		note: appNames(u.apps),
		art: hasResult(slug) && <ResultScene slug={slug} />,
	}));
}

// The two examples on a team's own page.
function exampleCards({ slug, examples }: Department): CardLink[] {
	const { apps, next } = guides[slug];
	const uses = [
		apps.map(({ id }) => id),
		Array.from(new Set(next.calls.map(({ app }) => app))),
	];
	return examples.map(([, title, line], i) => ({
		href: '/use-cases/' + slug + '#' + exampleIds[i],
		title,
		line,
		apps: uses[i],
		note: appNames(uses[i]),
	}));
}

// Every team, with what they can open. Tasks that no team claims are everyday
// tasks.
export function TeamLibrary({ skills }: { skills: readonly GatewaySkill[] }) {
	const claimed: readonly string[] = departments.flatMap((d) => d.jobs);
	const everyday = {
		id: 'everyday',
		name: 'Everyday tasks',
		summary: 'Start the day, clear the inbox and keep one page up to date.',
		jobs: USE_CASES.map((u) => u.slug).filter((job) => !claimed.includes(job)),
		skills: [
			'morning-brief',
			'inbox-cleanup',
			'document-inbox',
			'revenue-digest',
		],
	};
	const teams = [
		...departments.map((d) => ({
			id: d.slug as string,
			href: '/use-cases/' + d.slug,
			art: <DepartmentArt slug={d.slug} />,
			examples: exampleCards(d),
			...{ name: d.name, summary: d.summary, jobs: d.jobs, skills: d.skills },
		})),
		{ ...everyday, href: undefined, art: undefined, examples: [] },
	];
	return (
		<TeamBrowser
			apps={Object.entries(USE_CASE_APP_NAMES).map(([id, name]) => ({
				id,
				name,
			}))}
			teams={teams.map(({ jobs, examples, skills: slugs, ...team }) => ({
				...team,
				anchors: jobs.flatMap((job) => anchors.get(job) ?? []),
				cards: [...examples, ...jobs.flatMap(taskCard)],
				skills: skills
					.filter((s) => (slugs as readonly string[]).includes(s.slug))
					.map(({ slug, name, required }) => ({
						slug,
						name,
						app: required[0],
					})),
			}))}
		/>
	);
}
