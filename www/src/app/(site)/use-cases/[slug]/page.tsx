import { notFound } from 'next/navigation';
import { StoryArt } from '@/components/site/drawing/prints/illustration';
import { hasResult, ResultScene } from '@/components/site/drawing/scenes';
import { integration } from '@/components/site/integrations/data';
import { Cards, Facts } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { cases } from '@/components/site/use-cases/cases';
import { taskCard } from '@/components/site/use-cases/library';
import { TaskCalls } from '@/components/site/use-cases/task-calls';
import { checks } from '@/components/site/use-cases/task-checks';
import { TaskPrompt } from '@/components/site/use-cases/task-prompt';
import { tasks } from '@/components/site/use-cases/tasks';
import { claimHref } from '@/lib/site-links';
import { getUseCase, USE_CASES, useCaseAppName } from '@/lib/use-cases';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return USE_CASES.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
	const u = getUseCase((await params).slug);
	if (!u) notFound();
	return meta('/use-cases/' + u.slug, u.metaTitle, u.summary);
}
export default async function Page({ params }: Props) {
	const u = getUseCase((await params).slug);
	if (!u) notFound();
	const apps = await Promise.all(u.apps.map(integration));
	const names = u.apps.map(useCaseAppName);
	const related = cases
		.filter(
			(c) => c.slug !== u.slug && c.apps.some((id) => u.apps.includes(id)),
		)
		.slice(0, 2);
	const corrections: Record<string, string> = {
		'gmail-every-day':
			'With routines enabled, set a daily schedule and check the batch size before saving.',
		'thread-linear-auto':
			'Check which Slack events are available for routines in your workspace before relying on a reaction to trigger ticket creation.',
		'pr-digest-dm':
			'Confirm the review status and match each author to a Slack account before approving private reminders.',
		'gmail-send-approval':
			'Select Strict to review writes, including sending mail, or Read to prevent changes. This prompt asks for drafts only.',
		'routine-runs-when':
			'No. With routines enabled, Corsair can run the task while your chat is closed. Review the schedule before enabling the routine.',
		'routine-time-zone':
			'If your account has routines, include your city or time zone. The examples use New York time, including daylight saving changes.',
	};
	const faq: [string, string][] = u.faqs.map((f) => [
		f.question,
		corrections[f.id] ??
			(/routine/i.test(f.answer)
				? f.answer.replace(/^Yes\./, 'Yes, with routines enabled.')
				: f.answer),
	]);
	return (
		<Edition
			title={u.title}
			kicker={u.kicker}
			lead={cases.find((c) => c.slug === u.slug)?.summary ?? u.summary}
			trail={[
				['Use cases', '/use-cases'],
				[u.name, '/use-cases/' + u.slug],
			]}
			layout={hasResult(u.slug) ? 'scene' : undefined}
			art={
				hasResult(u.slug) ? (
					<ResultScene slug={u.slug} />
				) : (
					<StoryArt slug={u.slug} small={false} />
				)
			}
			actions={
				<>
					<a className="as-start" href={claimHref({ apps: u.apps })}>
						Connect {names.length === 1 ? names[0] : 'these apps'}
					</a>
					<a className="as-copy" href="#prompt">
						Get the prompt
					</a>
				</>
			}
		>
			<Chapter
				band
				id="prompt"
				stop="The prompt"
				title={
					u.slug === 'draft-gmail-replies-with-claude'
						? 'Draft a reply without sending it.'
						: 'Prepare your prompt.'
				}
				intro={
					<>
						<p>
							Connect {new Intl.ListFormat('en').format(names)}. Add your
							details, then copy the prompt into your agent’s chat.
						</p>
						{u.slug === 'draft-gmail-replies-with-claude' && (
							<p>This page prepares the prompt. It can’t read your inbox.</p>
						)}
						<a className="as-link" href="/agents#connect">
							Connect an agent
						</a>
					</>
				}
			>
				<TaskPrompt task={tasks[u.slug]} runs={u.runs} />
			</Chapter>
			<Chapter
				id="which-operations-run"
				stop="What runs"
				title="What runs, and what asks first?"
				intro={
					<>
						<p>
							You choose the mode for each app. Pick one to see what your agent
							can do without you.
						</p>
						<a className="as-link" href="/approvals">
							How approvals work
						</a>
					</>
				}
			>
				<TaskCalls
					calls={u.operations.map(({ app, id, why }) => ({
						app,
						name: useCaseAppName(app),
						call: id,
						why,
						risk: apps
							.find((a) => a?.id === app)
							?.ops.find((op) => op.id === id)?.riskLevel,
					}))}
				/>
			</Chapter>
			<Folio
				band
				title="Adjust the prompt."
				stop="Adjust it"
				lead="Change these parts to fit the way you work."
			>
				<Facts facts={u.notes.map(({ title, body }) => [title, body])} />
			</Folio>
			<Chapter
				title="What to check first."
				stop="Check it"
				intro={<p>Read this before you run it on real work.</p>}
			>
				<Facts
					facts={
						checks[u.slug] ??
						u.limits.map((limit, i) => ['Limit ' + (i + 1), limit] as const)
					}
				/>
			</Chapter>
			{related.length > 0 && (
				<Folio
					band
					title="More tasks to try."
					stop="More tasks"
					lead="Each one has a prompt and an example answer."
					link={['All use cases', '/use-cases']}
				>
					<Cards cards={related.flatMap(({ slug }) => taskCard(slug))} />
				</Folio>
			)}
			<FAQ groups={{ [u.name]: faq }} />
		</Edition>
	);
}
