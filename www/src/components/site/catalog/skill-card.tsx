import Link from 'next/link';

import { AppLogo } from '@/components/site/catalog/app-logo';
import type { Skill } from '@/lib/site/skills';
import { skillWhen } from '@/lib/site/skills';

/** One skill: the apps it needs (optional ones dimmed), what it does and when it runs. */
export function SkillCard({
	skill,
	nameOf,
}: {
	skill: Skill;
	nameOf: (id: string) => string;
}) {
	return (
		<li>
			<Link href={`/skills/${skill.slug}`} className="icard skill-card">
				<div className="logos">
					{skill.required.map((id) => (
						<AppLogo key={id} id={id} name={nameOf(id)} size={28} />
					))}
					{skill.optional.slice(0, 4).map((id) => (
						<span key={id} className="opt">
							<AppLogo id={id} name={nameOf(id)} size={28} />
						</span>
					))}
				</div>
				<h3>{skill.name}</h3>
				<p>{skill.summary}</p>
				<span className="icard-meta">{skillWhen(skill)}</span>
			</Link>
		</li>
	);
}
