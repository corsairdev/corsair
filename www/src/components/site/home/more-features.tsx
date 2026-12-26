import { Tile } from '../kit/tile';
import { features } from '../products/features';
import { Section } from '../shell/frame';
import './more-features.css';

import { getGatewayContent } from '@/lib/gateway-content';
import { listNames } from '@/lib/gateway-skills';
import { gatewayContent } from '../catalog/snapshots';
import { Cards } from '../kit/kit';
import { skillGuide } from '../skills/skill-guides';

const gateway = {
	name: 'MCP gateway',
	path: '/mcp-gateway',
	line: 'See how one URL reaches every app.',
	icon: 'M3 6h4c4 0 2 6 5 6s1-6 5-6h4M3 18h4c4 0 2-6 5-6M12 12c3 0 1 6 5 6h4M3 12h18',
};
export async function MoreFeatures() {
	const skills = (await getGatewayContent().catch(() => null))?.skills ?? [];
	const featured = ['morning-brief', 'revenue-digest', 'team-standup'].flatMap(
		(slug) => skills.filter((s) => s.slug === slug),
	);
	return (
		<Section id="also" className="b-more">
			{skills.length > 0 && (
				<>
					<div className="folio-head">
						<div>
							<h2 id="more-features">Try a skill with your apps.</h2>
							<p>
								A skill is a routine you copy once. Your agent can run it again.
							</p>
						</div>
						<a className="as-link" href="/skills">
							Browse all skills
						</a>
					</div>
					<Cards
						wide
						cards={(featured.length ? featured : skills.slice(0, 3)).map(
							(skill) => ({
								href: '/skills/' + skill.slug,
								title: skill.name,
								line: skillGuide(skill).summary,
								apps: skill.required,
								note: listNames(gatewayContent.appNames, skill.required),
							}),
						)}
					/>
				</>
			)}
			<h3 className="b-also">Also in Corsair</h3>
			<nav aria-label="Also in Corsair">
				{[...features.filter((f) => f.path !== '/skills'), gateway].map(
					({ path, name, line, icon }) => (
						<a key={path} href={path}>
							<Tile icon={icon} />
							<strong>{name}</strong>
							<span>{line}</span>
						</a>
					),
				)}
			</nav>
		</Section>
	);
}
