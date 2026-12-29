import { useCasesForApp } from '@/lib/use-cases';
import { Cards } from '../kit/kit';
import { count } from '../kit/numbers';
import { Folio } from '../shell/folio';
import { RelatedSkills } from '../skills/skill-links';
import { cases } from '../use-cases/cases';
import type { App } from './data';
import { directory } from './data';
import { pairKeys } from './pairs';
import published from './published-pairs.json';
import { Pairings } from './views';

const path = '/integrations/';

/** The pages that go with an app: pairs, finished tasks and apps like it. */
export async function relatedTo({
	id,
	name,
	category,
}: Pick<App, 'id' | 'name' | 'category'>) {
	const [{ rows }, keys] = await Promise.all([directory(), pairKeys()]);
	const jobs = useCasesForApp(id).flatMap((job) =>
		cases.filter((c) => c.slug === job.slug),
	);
	// The finished task that uses this app and one other, and no more.
	const taskWith = (other: string) =>
		jobs.find((job) => job.apps.length === 2 && job.apps.includes(other));
	const order = new Map(rows.map((row, i) => [row.id, i]));
	const pairs = keys
		.filter((pair) => pair.slugA === id || pair.slugB === id)
		.map(({ slugA, slugB }) => {
			const other = slugA === id ? slugB : slugA;
			const task = taskWith(other);
			const recipe = published.find(
				(pair) => pair.slugA === slugA && pair.slugB === slugB,
			);
			return {
				href: path + slugA + '/and/' + slugB,
				title:
					name +
					' and ' +
					(rows.find((row) => row.id === other)?.name ?? other),
				apps: [id, other],
				line: task?.summary ?? recipe?.workflows[0]?.title,
				tested: Boolean(task),
				rank: order.get(other) ?? 0,
			};
		})
		// Pairs with a tested task first, then the apps most people use.
		.sort(
			(a, b) =>
				Number(b.tested) - Number(a.tested) ||
				Number(Boolean(b.line)) - Number(Boolean(a.line)) ||
				a.rank - b.rank,
		);
	const similar = rows
		.filter((row) => row.id !== id && row.category === category)
		.slice(0, 6);
	return { pairs, jobs, similar };
}
export type Related = Awaited<ReturnType<typeof relatedTo>>;

export function RelatedPages({
	app: { id, name, category, sdkOnly },
	related: { pairs, jobs, similar },
}: {
	app: App;
	related: Related;
}) {
	return (
		<>
			{pairs.length > 0 && (
				<Pairings
					name={name}
					cards={pairs.slice(0, 3).map(({ href, title, apps, line }) => ({
						href,
						title,
						apps,
						line: line ?? 'See what both apps can do together.',
					}))}
					rest={pairs
						.slice(3)
						.map(({ href, title }) => ({ href, name: title }))}
				/>
			)}
			{!sdkOnly && <RelatedSkills app={id} />}
			{jobs.length > 0 && (
				<Folio
					band
					title={'Tasks that use ' + name + '.'}
					lead="Open one to see the prompt, the calls and an example answer."
					link={['All use cases', '/use-cases']}
				>
					<Cards
						wide
						cards={jobs.slice(0, 6).map((job) => ({
							href: '/use-cases/' + job.slug,
							title: job.name,
							line: job.summary,
							apps: job.apps,
						}))}
					/>
				</Folio>
			)}
			{similar.length > 0 && (
				<Folio
					id={pairs.length > 0 ? undefined : 'similar'}
					title={'More in ' + category + '.'}
					lead="They connect the same way."
					link={['All integrations', '/integrations']}
				>
					<Cards
						wide
						cards={similar.map((row) => ({
							href: path + row.id,
							title: row.name,
							apps: [row.id],
							note: count(row.count, 'operation'),
						}))}
					/>
				</Folio>
			)}
		</>
	);
}
