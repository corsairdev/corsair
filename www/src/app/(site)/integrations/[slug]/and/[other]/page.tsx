import { notFound, redirect } from 'next/navigation';
import { samples } from '@/components/site/integrations/access';
import type { App } from '@/components/site/integrations/data';
import { integration } from '@/components/site/integrations/data';
import { pairExample } from '@/components/site/integrations/pair-examples';
import { pairQuestions } from '@/components/site/integrations/pair-questions';
import { loadPair, pairKeys } from '@/components/site/integrations/pairs';
import { PermissionTable } from '@/components/site/integrations/permission-table';
import { signInLine } from '@/components/site/integrations/sign-in';
import { FirstTask } from '@/components/site/integrations/views';
import { Answer, Call, Cards, Facts, Steps } from '@/components/site/kit/kit';
import { clean } from '@/components/site/kit/plain-text';
import {
	Chapter,
	Coupler,
	Edition,
	meta,
} from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { cases } from '@/components/site/use-cases/cases';
import { isIndexableCombo } from '@/lib/combo-types';
import { fitMetaDescription } from '@/lib/page-seo';
import { claimHref } from '@/lib/site-links';
import { getUseCase } from '@/lib/use-cases';

type Props = { params: Promise<{ slug: string; other: string }> };
function summary(lead: string) {
	return clean(lead.split(' Typed API,')[0]);
}

function PairAccess({ app, context }: { app: App; context: string }) {
	// Prefer resources named in the workflow. These are permission examples,
	// not a claim that a specific sequence of calls implements the workflow.
	const words = new Set(
		context
			.toLowerCase()
			.split(/[^a-z0-9]+/)
			.map((w) => w.replace(/s$/, '')),
	);
	const relevant = app.groups.filter((g) =>
		g.resourceLabel
			.toLowerCase()
			.split(/\s+/)
			.some((w) => w.length > 3 && words.has(w.replace(/s$/, ''))),
	);
	const ops = relevant.flatMap((g) => g.actions);
	const examples = samples(ops.length ? { ops } : app);
	return (
		<div>
			<h3>{app.name}</h3>
			<PermissionTable
				app={{ id: app.id, name: app.name }}
				operations={examples}
			/>
			<a className="as-link" href={'/integrations/' + app.id + '#operations'}>
				All {app.name} operations
			</a>
		</div>
	);
}
export async function generateStaticParams() {
	return (await pairKeys()).map(({ slugA, slugB }) => ({
		slug: slugA,
		other: slugB,
	}));
}
export async function generateMetadata({ params }: Props) {
	const { slug: id, other } = await params;
	const data = await loadPair(id, other);
	if (!data) notFound();
	return {
		...meta(
			data.path,
			clean(data.title).replace(/^Create your own /, ''),
			// The full text when it fits a search result, else what the pair is for.
			fitMetaDescription(clean(data.lead), summary(data.lead)),
		),
		...(data.combo && isIndexableCombo(data.combo)
			? {}
			: { robots: { index: false, follow: true } }),
	};
}
export default async function Page({ params }: Props) {
	const { slug: id, other } = await params;
	const data = await loadPair(id, other);
	if (!data) notFound();
	if (data.path !== '/integrations/' + id + '/and/' + other)
		redirect(data.path);
	const [a, b] = await Promise.all([integration(id), integration(other)]);
	if (!a || !b || a.sdkOnly || b.sdkOnly) notFound();
	const title = a.name + ' and ' + b.name;
	const related = cases.filter(
		(c) => c.apps.includes(id) && c.apps.includes(other),
	);
	const pairId = id + '-' + other;
	const example = pairExample(pairId, data.combo?.workflows[0]);
	const workflow =
		data.combo?.workflows.map((w) => [clean(w.title), clean(w.description)]) ??
		related
			.filter((job) => job.apps.length === 2)
			.flatMap(
				(c) =>
					getUseCase(c.slug)?.operations.map((o) => [
						o.why,
						o.app + '.' + o.id,
					]) ?? [],
			);
	if (example && pairId === 'airtable-mailchimp') {
		workflow[0] = [
			'Check marketing consent before adding attendees',
			'For the Events audience, match each attendee by email. Require a separate marketing opt-in and check existing subscription status. Skip anyone who unsubscribed or whose consent is unclear.',
		];
	}
	if (example && pairId === 'github-neon') {
		workflow[0] = [
			'Plan a preview branch for a pull request',
			'Name the branch after the PR. Keep credentials and connection strings out of comments.',
		];
	}
	const recipe = related.find((j) => j.apps.length === 2);
	const first = data.combo
		? workflow[0]
		: [recipe?.name ?? data.title, recipe?.summary ?? data.lead];
	const preview = (body: string) =>
		'Plan this workflow for ' +
		title +
		' using one fictional example. “' +
		body +
		'” Show the proposed result. Stop on ambiguous matches, missing permissions or unverified consent. Do not call either app, send messages, spend credits or schedule a run.';
	const prompt =
		first &&
		preview(
			first[1] +
				(example
					? ' Test this key and input — ' +
						example.key +
						' · ' +
						example.input +
						'. Test this conflict — ' +
						(example.conflict ??
							'Two saved mappings point to destinations 17 and 42.') +
						' Show how to avoid repeating an action after one confirmed success.'
					: ' Identify a matching field. Test zero, one and two matches, then repeat the same input without duplicating a completed action.'),
		);
	const context = [summary(data.lead), first?.join(' ')].join(' ');
	return (
		<Edition
			title={title + ' integration'}
			trail={[
				['Integrations', '/integrations'],
				[a.name, '/integrations/' + id],
				[b.name, data.path],
			]}
			lead={summary(data.lead)}
			art={<Coupler ids={[id, other]} />}
			actions={
				<a className="as-start" href={claimHref({ apps: [id, other] })}>
					Set up both apps
				</a>
			}
		>
			{first && prompt && (
				<FirstTask
					id="first-task"
					stop="Example"
					title={first[0]}
					lead={
						<>
							<p>{first[1]}</p>
							<p>Start with made-up data. This prompt calls neither app.</p>
						</>
					}
					prompt={
						'Plan this workflow for ' +
						title +
						' with one made-up example. Show the result, and stop if a match is not clear.'
					}
					copy={prompt}
					note="What you copy also has the test data and the rules below."
				>
					{example ? (
						<Answer
							title={title}
							kind="Example plan"
							rows={[
								['Match on', example.key + ' · ' + example.input],
								[
									'Result',
									<>
										{example.output}
										{example.link && (
											<>
												{' '}
												<a className="as-link" href={example.link.href}>
													{example.link.label}
												</a>
											</>
										)}
									</>,
								],
								[
									'If two match',
									example.conflict ??
										'The same key appears in two saved mappings, one for destination 17 and one for 42. Your agent stops and asks which one is right.',
								],
								[
									'On a second run',
									pairId === 'slack-github'
										? 'It saved the Slack message ID, so the same webhook posts nothing twice.'
										: 'It saved the key and the result, so the same request does nothing twice.',
								],
							]}
						/>
					) : null}
				</FirstTask>
			)}
			<Chapter
				band
				title="Connect the accounts."
				stop="Connect"
				intro={<p>You connect each app one time. Both are on the same link.</p>}
			>
				<Steps
					steps={[
						...(await Promise.all(
							[a, b].map(async (x) => ({
								title: 'Connect ' + x.name,
								body: (await signInLine(x.id, x.name, x.authTypes)).line,
							})),
						)),
						{
							title: 'Check both accounts in your agent',
							body: 'Ask your agent to list both accounts. Keep your link on Read while you check them.',
						},
					]}
				/>
			</Chapter>
			{workflow.length > 1 && (
				<Chapter
					stop={data.combo ? 'More ways' : 'Calls'}
					title={
						data.combo
							? 'More ways to use both apps.'
							: 'The calls in this workflow.'
					}
					intro={
						<p>
							{data.combo
								? 'These are examples. To run one by itself, give it a trigger or a schedule.'
								: 'Check which account your agent uses for each call.'}
						</p>
					}
				>
					<Facts
						facts={workflow
							.slice(data.combo ? 1 : 0)
							.map(
								([name, body]) =>
									[
										name,
										data.combo ? (
											body
										) : (
											<Call
												app={body.split('.')[0]}
												call={body.slice(body.indexOf('.') + 1)}
											/>
										),
									] as const,
							)}
					/>
				</Chapter>
			)}
			<Chapter
				band
				title="Decide what it may do in both."
				stop="Rules"
				intro={
					<>
						<p>
							Keep the source account on Read. For the destination, use Strict
							to review each write. Check the target record and changed fields
							before you approve.
						</p>
						<a className="as-link" href={'/approvals'}>
							How approvals work
						</a>
					</>
				}
			>
				<div className="k-stack vw-both">
					<PairAccess app={a} context={context} />
					<PairAccess app={b} context={context} />
				</div>
			</Chapter>
			{related.length > 0 && (
				<Folio
					title="Ready-made tasks."
					stop="Tasks"
					lead="Open one to see the prompt, the calls and an example answer."
					link={['All use cases', '/use-cases']}
				>
					<Cards
						wide
						cards={related.map((job) => ({
							href: '/use-cases/' + job.slug,
							title: job.name,
							line: job.summary,
							apps: job.apps,
						}))}
					/>
				</Folio>
			)}
			<FAQ
				groups={{
					[title]: pairQuestions(
						a,
						b,
						data.combo ? workflow.map(([name]) => name) : [],
					),
				}}
			/>
		</Edition>
	);
}
