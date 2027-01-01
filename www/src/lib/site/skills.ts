import type { GatewaySkill } from '@/lib/gateway-content';
import { getGatewayContent } from '@/lib/gateway-content';

// The starter skills, from Hub's gateway content (the same list lug.dev and
// Hub's onboarding use), refreshed at most hourly.

export type Skill = GatewaySkill;

export async function getSkills() {
	const { skills, skillCategories, builtIns } = await getGatewayContent();
	return { skills, categories: skillCategories, builtIns };
}

export function skillBySlug(
	skills: readonly Skill[],
	slug: string,
): Skill | undefined {
	return skills.find((s) => s.slug === slug);
}

/** Issues, CRM, Files, Postgres: apps every URL has. */
export function builtInNames(
	skill: Skill,
	builtIns: Readonly<Record<string, string>>,
): string[] {
	return skill.builtIn.map((b) => builtIns[b] ?? b);
}

/** "Google Calendar", "Gmail and Exa", "Gmail, Slack and Linear". */
export function listNames(names: readonly string[]): string {
	if (names.length <= 1) return names.join('');
	return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}
