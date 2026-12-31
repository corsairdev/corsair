import { SkillsDrawing } from '@/components/site/drawing/page-drawings';
import { Edition, meta } from '@/components/site/shell/edition';
import { itemList } from '@/components/site/shell/metadata';
import { skillCard } from '@/components/site/skills/skill-links';
import { SkillPrint } from '@/components/site/skills/skill-prints';
import { SkillBrowser } from '@/components/site/use-cases/filters';
import { LibraryNav } from '@/components/site/use-cases/library';
import { getGatewayContent } from '@/lib/gateway-content';

const title = 'Skills for your agent.';
const lead =
	'Choose a task to see which apps it needs, what to ask your agent and an example of the result.';
export const metadata = meta('/skills', title, lead);
export default async function Page() {
	const { skills, skillCategories } = await getGatewayContent();
	const groups = skillCategories.map((c) =>
		skills.filter((skill) => skill.category === c.id),
	);
	// All shows the first skill of each category, then the second of each.
	const items = groups.flatMap((group, index) =>
		group.map((skill, rank) => ({
			group: index,
			rank,
			card: { ...skillCard(skill), art: <SkillPrint slug={skill.slug} /> },
		})),
	);
	return (
		<Edition
			art={<SkillsDrawing />}
			compact
			title={title}
			lead={lead}
			trail={[['Skills', '/skills']]}
			kind="CollectionPage"
			extra={{
				mainEntity: itemList(
					skills.map(({ name, slug }) => ({ name, path: '/skills/' + slug })),
				),
			}}
		>
			<LibraryNav active="skills" />
			<SkillBrowser names={skillCategories.map((c) => c.name)} items={items} />
		</Edition>
	);
}
