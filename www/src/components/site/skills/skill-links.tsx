import type { GatewaySkill } from '@/lib/gateway-skills';
import { listNames, skillApps } from '@/lib/gateway-skills';
import { gatewayContent } from '../catalog/snapshots';
import type { CardLink } from '../kit/kit';
import { Cards } from '../kit/kit';
import { Chapter } from '../shell/edition';
import { skillGuide } from './skill-guides';

// The apps a skill can't run without, in words.
export function skillNeeds(
	{ required, builtIn }: Pick<GatewaySkill, 'required' | 'builtIn'>,
	names: Record<string, string> = gatewayContent.appNames,
) {
	if (required.length) return listNames(names, required);
	return builtIn.includes('pg') ? 'Postgres access' : 'Any one of these apps';
}

// A skill as a card, the same on every page that links to it.
export const skillCard = (skill: GatewaySkill): CardLink => ({
	href: '/skills/' + skill.slug,
	title: skill.name,
	line: skillGuide(skill).summary,
	apps:
		skill.required.length || skill.builtIn.includes('pg')
			? skill.required
			: skill.optional,
	note: skillNeeds(skill),
});

export function RelatedSkills({ app }: { app: string }) {
	const skills = gatewayContent.skills.filter((s) =>
		skillApps(s).includes(app),
	);
	if (!skills.length) return null;
	return (
		<Chapter
			title={'Skills for ' + listNames(gatewayContent.appNames, [app]) + '.'}
			intro={
				<>
					<p>
						Choose a skill to see the steps and connect the accounts it needs.
					</p>
					<a className="as-link" href="/skills">
						Browse all skills
					</a>
				</>
			}
		>
			<Cards cards={skills.map(skillCard)} />
		</Chapter>
	);
}
