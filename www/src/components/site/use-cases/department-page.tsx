import { claimHref } from '@/lib/site-links';
import { gatewayContent } from '../catalog/snapshots';
import { Answer, Cards, Facts, Prompt } from '../kit/kit';
import { Chapter, Edition, meta } from '../shell/edition';
import { Folio } from '../shell/folio';
import { skillCard } from '../skills/skill-links';
import { AppSwitches, TryApps, TryResult } from '../skills/try-apps';
import { DepartmentArt } from './department-art';
import { guides } from './department-guides';
import type { Department } from './departments';
import { departments, exampleIds } from './departments';
import { taskCard } from './library';
import './department.css';

export function departmentMetadata(slug: Department['slug']) {
	const department = departments.find((d) => d.slug === slug);
	return meta(
		'/use-cases/' + slug,
		department?.name + ' AI agent use cases',
		guides[slug].lead,
	);
}
export function DepartmentPage({ slug }: { slug: Department['slug'] }) {
	const department = departments.find((d) => d.slug === slug);
	if (!department) return null;
	const { name, examples } = department;
	const guide = guides[slug];
	const { apps, next } = guide;
	const skills = gatewayContent.skills.filter((skill) =>
		(department.skills as readonly string[]).includes(skill.slug),
	);
	return (
		<Edition
			title={guide.title}
			lead={guide.lead}
			trail={[
				['Use cases', '/use-cases'],
				[name, '/use-cases/' + slug],
			]}
			art={<DepartmentArt slug={slug} />}
			actions={
				<>
					<a
						className="as-start"
						href={claimHref({ apps: apps.map(({ id }) => id) })}
					>
						Connect these apps
					</a>
					<a className="as-copy" href="#prompt">
						Get the prompt
					</a>
				</>
			}
		>
			<TryApps id={exampleIds[0]} stop={guide.stop} apps={apps}>
				<Chapter
					band
					id={exampleIds[0]}
					title={examples[0][1] + '.'}
					intro={
						<>
							<p>{guide.setup}</p>
							<AppSwitches
								label="What your agent can read"
								hint="Turn one off to see what the answer loses."
							/>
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
				id={exampleIds[1]}
				stop={guide.nextStop}
				title={examples[1][1] + '.'}
				intro={<p>{guide.when}</p>}
			>
				<div className="k-stack">
					<Prompt text={next.prompt} note={next.note} />
					<Answer
						app={next.app}
						title={next.title}
						calls={next.calls}
						rows={next.rows.map(({ label, value }) => [label, value] as const)}
					/>
				</div>
			</Chapter>
			<Chapter
				band
				title="Check the answer."
				stop="Check it"
				intro={
					<p>Your agent can be wrong. Look at these points before you act.</p>
				}
			>
				<Facts facts={guide.checks} />
			</Chapter>
			<Folio
				title="Try another task."
				stop="More tasks"
				lead="Open a finished task, or a skill your agent can run again."
				link={['All use cases', '/use-cases']}
			>
				<div className="k-stack">
					<Cards cards={guide.related.flatMap(taskCard)} />
					<Cards wide={skills.length === 3} cards={skills.map(skillCard)} />
				</div>
			</Folio>
		</Edition>
	);
}
