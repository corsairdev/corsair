import { notFound } from 'next/navigation';
import { SkillsDrawing } from '@/components/site/drawing/page-drawings';
import { Cards, Facts, Steps } from '@/components/site/kit/kit';
import {
	Chapter,
	Coupler,
	Edition,
	meta,
} from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { skillGuide } from '@/components/site/skills/skill-guides';
import { skillCard, skillNeeds } from '@/components/site/skills/skill-links';
import {
	AppSwitches,
	TryApps,
	TryResult,
} from '@/components/site/skills/try-apps';
import { getGatewayContent } from '@/lib/gateway-content';
import {
	appName,
	listNames,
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
// The routine on the page, as steps that a search engine can read.
const routine = (
	name: string,
	{ summary, steps }: ReturnType<typeof skillGuide>,
) => ({
	'@type': 'HowTo',
	name: name + ' with your AI agent',
	description: summary,
	step: steps.map((text, i) => ({
		'@type': 'HowToStep',
		position: i + 1,
		text,
	})),
});

export default async function Page(props: Props) {
	const { skill: s, skills, appNames, builtIns } = await lookup(props);
	const guide = skillGuide(s);
	const adds = (guide.adds ?? []).map(({ on = false, ...app }) => ({
		...app,
		on,
		name: appName(appNames, app.id),
	}));
	const database = !s.required.length && s.builtIn.includes('pg');
	const needs = skillNeeds(s, appNames);
	// Without a required app or database, any one of the optional apps will do.
	const anyApp = !s.required.length && !database;
	const included = s.builtIn
		.filter((id) => id !== 'pg')
		.map((id) => 'Corsair ' + (builtIns[id] ?? id));
	const more = [
		...skills.filter((other) => other.category === s.category),
		...skills,
	].filter((other, i, all) => other !== s && all.indexOf(other) === i);
	return (
		<Edition
			extra={{ mainEntity: routine(s.name, guide) }}
			title={s.name}
			lead={guide.summary}
			trail={[
				['Skills', '/skills'],
				[s.name, '/skills/' + s.slug],
			]}
			art={
				database ? (
					<SkillsDrawing report />
				) : (
					<Coupler ids={[...s.required, ...s.optional].slice(0, 3)} />
				)
			}
			actions={
				<>
					<a
						href={claimHref({ apps: s.required, skill: s.slug })}
						className="as-start"
					>
						Set up this skill
					</a>
					<a className="as-copy" href={hubMeSkillUrl(s.slug)}>
						Open in Hub
					</a>
				</>
			}
		>
			<TryApps id="try" stop="Try it" apps={adds}>
				<Chapter
					band
					id="try"
					title="Try one run."
					intro={
						<>
							<p>
								Connect{' '}
								{anyApp
									? 'one of these apps'
									: database
										? 'your Postgres database'
										: needs}
								, then paste the prompt into your agent’s chat. Replace the
								sample details with your own.
							</p>
							{adds.length > 0 && (
								<AppSwitches
									label={anyApp ? 'Your apps' : 'Optional apps'}
									hint={
										anyApp
											? 'One app is enough. Turn on another to see what it adds.'
											: 'Turn one on to see what it adds to the answer.'
									}
								/>
							)}
							<a className="as-link" href="/agents#connect">
								Connect an agent
							</a>
						</>
					}
				>
					<TryResult example={guide.example} />
				</Chapter>
			</TryApps>
			<Chapter
				title="What you need."
				stop="What you need"
				intro={
					<p>
						If an app is missing in the chat, check that it is connected. Then
						reconnect Corsair in your agent.
					</p>
				}
			>
				<Facts
					facts={[
						[
							'Required',
							(anyApp ? 'One of the optional apps' : needs) +
								'.' +
								(included.length
									? ' ' +
										new Intl.ListFormat('en').format(included) +
										(included.length > 1 ? ' are' : ' is') +
										' built in.'
									: ''),
						],
						[
							'Optional',
							s.optional.length
								? listNames(appNames, s.optional) +
									'.' +
									(guide.extra ? ' ' + guide.extra : '')
								: 'Nothing else. ' + needs + ' is enough.',
						],
						[
							'Your agent',
							'Claude, ChatGPT, Cursor or any agent that accepts an MCP URL.',
						],
						[
							s.schedule ? 'Save it or schedule it' : 'Save it',
							'Connect a GitHub repo and check that repo access is on.',
						],
					]}
				/>
			</Chapter>
			<Chapter
				band
				title="Full routine."
				stop="Routine"
				intro={
					<>
						<p>
							Choose Set up this skill, then copy the setup prompt from Hub into
							your agent’s chat.
						</p>
						<p>
							{s.schedule ? (
								<>
									Example schedule: {s.schedule}. Check the time zone and the
									destination first.
								</>
							) : (
								'It runs when you ask.'
							)}
						</p>
					</>
				}
			>
				<Steps steps={guide.steps.map((title) => ({ title }))} />
			</Chapter>
			<Chapter
				title="Check the result."
				stop="Check it"
				intro={<p>Read the first run before you save or schedule the skill.</p>}
			>
				<Facts facts={guide.checks} />
			</Chapter>
			<Folio
				band
				title="Try another skill."
				stop="More skills"
				lead="Each one shows the apps it needs and an example answer."
				link={['Browse all skills', '/skills']}
			>
				<Cards wide cards={more.slice(0, 3).map(skillCard)} />
			</Folio>
		</Edition>
	);
}
