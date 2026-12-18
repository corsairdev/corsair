import { notFound } from 'next/navigation';
import { cases } from '@/components/site/lab/home/cases';
import { Copy } from '@/components/site/lab/home/controls';
import { StoryArt } from '@/components/site/lab/home/drawings/illustration';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { Cases, FAQ } from '@/components/site/lab/home/frame';
import { integration } from '@/components/site/lab/home/integrations/data';
import { home } from '@/components/site/lab/home/products';
import { claimHref } from '@/lib/site-links';
import { getUseCase, USE_CASES, useCaseAppName } from '@/lib/use-cases';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return USE_CASES.map(({ slug }) => ({ slug }));
}
const schedule =
	'Scheduled and event-based runs require access to routines. For a single run, leave out the timing or trigger and ask for the task now.';
export async function generateMetadata({ params }: Props) {
	const u = getUseCase((await params).slug);
	if (!u) notFound();
	return meta(
		'/use-cases/' + u.slug,
		u.metaTitle,
		cases.find((c) => c.slug === u.slug)?.summary ?? u.summary,
	);
}
export default async function Page({ params }: Props) {
	const u = getUseCase((await params).slug);
	if (!u) notFound();
	const apps = await Promise.all(u.apps.map(integration));
	const related = cases
		.filter(
			(c) => c.slug !== u.slug && c.apps.some((id) => u.apps.includes(id)),
		)
		.slice(0, 2);
	const corrections: Record<string, string> = {
		'gmail-send-approval':
			'New links start Open. Select Strict to review writes, including sending mail, or Read to prevent changes. This prompt asks for drafts only.',
		'routine-runs-when':
			'No. With routines enabled, Corsair can run the task while your chat is closed. Ask your agent to check, pause or remove the routine.',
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
			lead={cases.find((c) => c.slug === u.slug)?.summary ?? u.summary}
			trail={[
				['Use cases', '/use-cases'],
				[u.name, '/use-cases/' + u.slug],
			]}
			art={<StoryArt slug={u.slug} small={false} />}
			actions={
				<>
					<a className="as-start" href={claimHref({ apps: u.apps })}>
						Connect{' '}
						{u.apps.length === 1 ? useCaseAppName(u.apps[0]) : 'these apps'}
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
				title="Try the prompt."
				intro={
					<>
						<p>
							Connect {u.apps.map(useCaseAppName).join(', ')} to one link. Paste
							this into your agent and replace the example details with your
							own.
						</p>
						{u.runs && <p>{schedule}</p>}
					</>
				}
			>
				<blockquote className="ae-prompt">{u.prompt}</blockquote>
				<Copy label="Copy prompt" text={u.prompt} />
			</Chapter>
			<Chapter
				title="What your agent calls."
				intro={
					<>
						<p>
							New links start Open. Choose Strict to review writes before they
							run.
						</p>
						<a className="as-link" href={home + '/approvals'}>
							Approval modes
						</a>
					</>
				}
			>
				<ol className="ae-steps">
					{u.operations.map((o) => {
						const risk = apps
							.find((a) => a?.id === o.app)
							?.ops.find((op) => op.id === o.id)?.riskLevel;
						return (
							<li key={o.app + o.id}>
								<strong>{o.why}</strong>
								<p>
									<a href={home + '/integrations/' + o.app + '#operations'}>
										{useCaseAppName(o.app)}
									</a>{' '}
									· <code>{o.id}</code>
									{risk ? ' · ' + risk : ''}
								</p>
							</li>
						);
					})}
				</ol>
			</Chapter>
			<Chapter band title="Make it yours.">
				<div className="ae-rows">
					{u.notes.map((note) => (
						<div key={note.title}>
							<strong>{note.title}</strong>
							<p>{note.body}</p>
						</div>
					))}
				</div>
			</Chapter>
			<Chapter title="What to check first.">
				{u.limits.map((limit) => (
					<p key={limit}>{limit}</p>
				))}
			</Chapter>
			{related.length > 0 && <Cases jobs={related} band />}
			<FAQ groups={{ [u.name]: faq }} />
		</Edition>
	);
}
