import { notFound, redirect } from 'next/navigation';
import { cases } from '@/components/site/lab/home/cases';
import {
	Chapter,
	Coupler,
	Edition,
	meta,
} from '@/components/site/lab/home/edition';
import { Cases, FAQ } from '@/components/site/lab/home/frame';
import { integration } from '@/components/site/lab/home/integrations/data';
import {
	loadPair,
	pairKeys,
} from '@/components/site/lab/home/integrations/pairs';
import { clean } from '@/components/site/lab/home/plain-text';
import { home } from '@/components/site/lab/home/products';
import { claimHref } from '@/lib/site-links';
import { getUseCase } from '@/lib/use-cases';

type Props = { params: Promise<{ id: string; other: string }> };
export async function generateStaticParams() {
	return (await pairKeys()).map(({ slugA, slugB }) => ({
		id: slugA,
		other: slugB,
	}));
}
export async function generateMetadata({ params }: Props) {
	const { id, other } = await params;
	const data = await loadPair(id, other);
	if (!data) notFound();
	return meta(data.path, clean(data.title), clean(data.lead));
}
export default async function Page({ params }: Props) {
	const { id, other } = await params;
	const data = await loadPair(id, other);
	if (!data) notFound();
	if (data.path !== '/integrations/' + id + '/and/' + other)
		redirect(home + data.path);
	const [a, b] = await Promise.all([integration(id), integration(other)]);
	if (!a || !b || a.sdkOnly || b.sdkOnly) notFound();
	const title = a.name + ' and ' + b.name;
	const related = cases.filter(
		(c) => c.apps.includes(id) && c.apps.includes(other),
	);
	const workflow =
		data.combo?.workflows.map((w) => [clean(w.title), clean(w.description)]) ??
		related.flatMap(
			(c) =>
				getUseCase(c.slug)?.operations.map((o) => [
					o.why,
					o.app + '.' + o.id,
				]) ?? [],
		);
	return (
		<Edition
			title={title + ' integration.'}
			trail={[
				['Integrations', '/integrations'],
				[a.name, '/integrations/' + id],
				[b.name, data.path],
			]}
			lead={
				'Use ' +
				a.name +
				' and ' +
				b.name +
				' from the same agent. Connect both accounts to one Corsair link and choose the permissions for each.'
			}
			art={<Coupler ids={[id, other]} />}
			actions={
				<a className="as-start" href={claimHref({ apps: [id, other] })}>
					Set up both apps
				</a>
			}
		>
			<Chapter
				band
				title={clean(data.title)}
				intro={
					<p>
						These are example workflows. Automatic runs require access to
						routines on your account.
					</p>
				}
			>
				<div className="ae-rows">
					{workflow.map(([name, body]) => (
						<div key={name + body}>
							<strong>{name}</strong>
							<p>{body}</p>
						</div>
					))}
				</div>
			</Chapter>
			<Chapter title="Connect the accounts.">
				<ol className="ae-steps">
					{[a, b].map((x) => (
						<li key={x.id}>
							<strong>{x.name}</strong>
							<p>
								{x.auth} · {x.count.toLocaleString('en-US')} API operations
								{x.stamp ? ' · ' + x.stamp : ''}
							</p>
							<a className="as-link" href={home + '/integrations/' + x.id}>
								Explore {x.name}
							</a>
						</li>
					))}
					<li>
						<strong>Choose the same link in your agent</strong>
						<p>
							Start with a read from each app. New links start Open, so set
							permissions first.
						</p>
					</li>
				</ol>
			</Chapter>
			{related.length > 0 && <Cases jobs={related} band />}
			<FAQ
				groups={{
					Setup: [
						[
							'Do I need two MCP servers?',
							'No. Add one Corsair server to your agent and choose the link containing both accounts.',
						],
						[
							'Can I restrict just one app?',
							'Yes. Set its mode to Read. An account setting takes precedence over the app setting, and a Read link blocks writes everywhere.',
						],
					],
				}}
			/>
		</Edition>
	);
}
