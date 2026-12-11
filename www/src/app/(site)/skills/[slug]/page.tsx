import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
	Body,
	EndCta,
	GatewayLayout,
	JsonLd,
	PageHero,
	pageJsonLd,
	Section,
	SITE_URL,
	Steps,
} from '@/components/gateway/gateway-ui';
import { SkillAppIcon, SkillGrid } from '@/components/skills/skill-card';
import type { GatewayContent } from '@/lib/gateway-content';
import { getGatewayContent } from '@/lib/gateway-content';
import type { GatewaySkill } from '@/lib/gateway-skills';
import {
	appName,
	builtInNames,
	listNames,
	skillApps,
	skillBySlug,
	skillMeta,
} from '@/lib/gateway-skills';
import { claimHref, hubMeSkillUrl } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

/** "Every Monday at 10:00" → "every Monday at 10:00": day names keep their capital. */
function lowerFirst(text: string): string {
	return text.charAt(0).toLowerCase() + text.slice(1);
}

type Params = { params: Promise<{ slug: string }> };

// Skills Hub adds after this build render on first visit; notFound() still rejects unknown slugs.
export const dynamicParams = true;

export async function generateStaticParams() {
	const { skills } = await getGatewayContent();
	return skills.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
	const { skills } = await getGatewayContent();
	const skill = skillBySlug(skills, (await params).slug);
	if (!skill) return {};
	const path = `/skills/${skill.slug}`;
	const { title, description } = skillMeta(skill);
	return {
		title,
		description,
		alternates: { canonical: path },
		...socialMetadata({ title, description, path }),
	};
}

type Names = Record<string, string>;

function setupSteps(
	skill: GatewaySkill,
	names: Names,
): { title: string; body: string }[] {
	const { required, optional } = skill;
	const connect = required.length
		? `Connect ${listNames(names, required)}.${
				optional.length
					? ` ${listNames(names, optional)} ${optional.length > 1 ? 'add' : 'adds'} to it if you use ${optional.length > 1 ? 'them' : 'it'}.`
					: ''
			}`
		: `Connect the apps you use: ${listNames(names, optional)}.`;
	return [
		{
			title: 'Claim your URL',
			body: "Pick a handle and get yourname.lug.dev. It's free.",
		},
		{
			title: 'Connect its apps',
			body: `${connect} You sign in to each app once.`,
		},
		{
			title: 'Paste the prompt into your agent',
			body: skill.schedule
				? `Corsair gives you one prompt for Claude, ChatGPT, Cursor or Codex. The agent runs it once. With a Corsair repo it also saves the skill and schedules it: ${lowerFirst(skill.schedule)}.`
				: 'Corsair gives you one prompt for Claude, ChatGPT, Cursor or Codex. The agent runs it once, and saves the skill if you have a Corsair repo. Ask for it again any time.',
		},
	];
}

const listHeading =
	'font-[family-name:var(--font-code)] text-xs tracking-[-0.02em] text-muted-foreground';

function AppRow({
	id,
	names,
	note,
}: {
	id: string;
	names: Names;
	note?: string;
}) {
	return (
		<li className="flex items-center gap-3 text-[15px] text-foreground">
			<SkillAppIcon id={id} names={names} size={28} />
			<span>{appName(names, id)}</span>
			{note ? (
				<span className="ml-auto text-xs text-muted-foreground">{note}</span>
			) : null}
		</li>
	);
}

function AppsPanel({
	skill,
	content,
}: {
	skill: GatewaySkill;
	content: GatewayContent;
}) {
	const names = content.appNames;
	return (
		<aside className="flex flex-col gap-6 border border-border bg-card p-5 md:p-6">
			{skill.required.length ? (
				<div>
					<h3 className={listHeading}>Needs</h3>
					<ul className="mt-2.5 flex flex-col gap-2.5">
						{skill.required.map((id) => (
							<AppRow key={id} id={id} names={names} />
						))}
					</ul>
				</div>
			) : null}
			{skill.optional.length ? (
				<div>
					<h3 className={listHeading}>
						{skill.required.length ? 'Adds to it when connected' : 'Works with'}
					</h3>
					<ul className="mt-2.5 flex flex-col gap-2.5">
						{skill.optional.map((id) => (
							<AppRow key={id} id={id} names={names} note="optional" />
						))}
					</ul>
				</div>
			) : null}
			{skill.builtIn.length ? (
				<div>
					<h3 className={listHeading}>Built into Corsair</h3>
					<ul className="mt-2.5 flex flex-col gap-2.5">
						{builtInNames(content.builtIns, skill).map((name) => (
							<li
								key={name}
								className="flex items-center gap-3 text-[15px] text-foreground"
							>
								<img
									src="/corsair-logo.png"
									alt=""
									width={28}
									height={28}
									className="size-7 rounded-sm border border-border bg-card object-contain p-1"
								/>
								<span>{name}</span>
								<span className="ml-auto text-xs text-muted-foreground">
									{name === 'Postgres'
										? 'add a database URL'
										: 'nothing to connect'}
								</span>
							</li>
						))}
					</ul>
				</div>
			) : null}
		</aside>
	);
}

export default async function SkillPage({ params }: Params) {
	const content = await getGatewayContent();
	const skill = skillBySlug(content.skills, (await params).slug);
	if (!skill) notFound();
	const path = `/skills/${skill.slug}`;
	const category = content.skillCategories.find(
		(cat) => cat.id === skill.category,
	);
	const related = content.skills
		.filter((s) => s.category === skill.category && s.slug !== skill.slug)
		.slice(0, 3);
	const setup = claimHref({
		apps: skillApps(skill).slice(0, 8),
		skill: skill.slug,
	});
	const signIn = hubMeSkillUrl(skill.slug);
	const steps = setupSteps(skill, content.appNames);
	const howTo = {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		'@id': `${SITE_URL}${path}#setup`,
		name: `Set up ${skill.name} with Corsair`,
		step: steps.map((s, i) => ({
			'@type': 'HowToStep',
			position: i + 1,
			name: s.title,
			text: s.body,
		})),
	};

	return (
		<GatewayLayout>
			<JsonLd
				data={pageJsonLd({
					path,
					title: skill.name,
					description: skill.summary,
					crumbs: [
						{ name: 'Skills', path: '/skills' },
						{ name: skill.name, path },
					],
				})}
			/>
			<JsonLd data={howTo} />

			<PageHero
				eyebrow={
					<>
						<a href="/skills" className="hover:text-foreground">
							Skills
						</a>
						{category ? (
							<>
								{' / '}
								<a
									href={`/skills#${category.id}`}
									className="hover:text-foreground"
								>
									{category.name}
								</a>
							</>
						) : null}
					</>
				}
				title={skill.name}
				lede={skill.summary}
				ctas={[
					{ label: `Set up ${skill.name}`, href: setup },
					{ label: 'Already have an MCP URL? Sign in', href: signIn },
				]}
			>
				<p className="mt-5 font-[family-name:var(--font-code)] text-[13px] text-muted-foreground">
					{skill.schedule
						? `Runs ${lowerFirst(skill.schedule)}`
						: 'Runs when you ask'}
				</p>
			</PageHero>

			<Section id="does" title="What it does" width="wide">
				<div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
					<div>
						<ol className="flex list-decimal flex-col gap-2.5 pl-6 marker:font-[family-name:var(--font-code)] marker:text-[13px] marker:text-primary">
							{skill.steps.map((s) => (
								<li
									key={s}
									className="text-[15px] leading-[1.65] text-muted-foreground md:text-base"
								>
									{s}
								</li>
							))}
						</ol>
						<p className="mt-6 max-w-[62ch] border-l-2 border-primary bg-card px-4 py-3.5 text-base leading-[1.55] text-foreground">
							{skill.result}
						</p>
						{skill.notes?.length ? (
							<>
								<h3 className={`mt-7 ${listHeading}`}>Good to know</h3>
								<ul className="mt-2.5 flex max-w-[62ch] list-disc flex-col gap-2 pl-5 marker:text-primary">
									{skill.notes.map((n) => (
										<li key={n}>
											<Body>{n}</Body>
										</li>
									))}
								</ul>
							</>
						) : null}
					</div>
					<AppsPanel skill={skill} content={content} />
				</div>
			</Section>

			<Section id="setup" title="Set it up in three steps" width="wide">
				<Steps steps={steps} />
			</Section>

			{related.length && category ? (
				<Section
					id="more"
					title={`More in ${category.name.toLowerCase()}`}
					width="wide"
				>
					<SkillGrid skills={related} names={content.appNames} />
				</Section>
			) : null}

			<EndCta
				title={`Put ${skill.name.toLowerCase()} to work.`}
				ctas={[
					{ label: `Set up ${skill.name}`, href: setup },
					{ label: 'All skills', href: '/skills' },
				]}
			/>
		</GatewayLayout>
	);
}
