import { notFound } from 'next/navigation';
import {
	Chapter,
	Coupler,
	Edition,
	meta,
} from '@/components/site/lab/home/edition';
import { getGatewayContent } from '@/lib/gateway-content';
import {
	builtInNames,
	listNames,
	skillApps,
	skillBySlug,
	skillMeta,
} from '@/lib/gateway-skills';
import { claimHref, hubMeSkillUrl } from '@/lib/site-links';

type Props = { params: Promise<{ slug: string }> };
async function lookup({ params }: Props) {
	const data = await getGatewayContent();
	const skill = skillBySlug(data.skills, (await params).slug);
	if (!skill) notFound();
	return { ...data, skill };
}
export async function generateMetadata(props: Props) {
	const { skill } = await lookup(props);
	const { title, description } = skillMeta(skill);
	return meta('/skills/' + skill.slug, title, description);
}
export default async function Page(props: Props) {
	const { skill: s, appNames, builtIns } = await lookup(props);
	const apps = skillApps(s);
	return (
		<Edition
			title={s.name}
			lead={s.summary}
			trail={[
				['Skills', '/skills'],
				[s.name, '/skills/' + s.slug],
			]}
			art={apps.length > 0 ? <Coupler ids={apps.slice(0, 3)} /> : null}
			actions={
				<>
					<a href={claimHref({ apps, skill: s.slug })} className="as-start">
						Set up this skill
					</a>
					<a className="as-copy" href={hubMeSkillUrl(s.slug)}>
						Open in Hub
					</a>
				</>
			}
		>
			<Chapter band title="What you need.">
				<dl className="ae-ledger">
					<div>
						<dt>Required apps</dt>
						<dd>{listNames(appNames, s.required) || 'None'}</dd>
					</div>
					{!!s.optional.length && (
						<div>
							<dt>Optional</dt>
							<dd>{listNames(appNames, s.optional)}</dd>
						</div>
					)}
					{!!s.builtIn.length && (
						<div>
							<dt>Built into Corsair</dt>
							<dd>{builtInNames(builtIns, s).join(', ')}</dd>
						</div>
					)}
				</dl>
				<p>
					Paste the setup prompt from Hub into your agent to run the skill once.
					Saving it or scheduling runs requires a Corsair repo.
				</p>
			</Chapter>
			<Chapter title="How it works." intro={<p>{s.result}</p>}>
				<ol className="ae-steps">
					{s.steps.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
				{s.notes?.map((note) => (
					<p key={note}>{note}</p>
				))}
			</Chapter>
		</Edition>
	);
}
