import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { Plate } from '@/components/site/lab/home/plates';
import { home } from '@/components/site/lab/home/products';
import { getGatewayContent } from '@/lib/gateway-content';

const title = 'Skills for your agent.';
const lead =
	'Pick a job, connect the apps it needs and paste the prompt into your agent. Saving a skill or scheduling a repeat run requires a Corsair repo.';
export const metadata = meta('/skills', title, lead);
export default async function Page() {
	const { skills, skillCategories } = await getGatewayContent();
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Skills', '/skills']]}
			art={<Plate product="board" live />}
			kind="CollectionPage"
		>
			{skillCategories.map((c, i) => (
				<Chapter
					key={c.id}
					title={c.name}
					band={i % 2 === 0}
					intro={<p>{c.blurb}</p>}
				>
					<div className="ae-rows">
						{skills
							.filter((s) => s.category === c.id)
							.map((s) => (
								<a key={s.slug} href={home + '/skills/' + s.slug}>
									<div>
										<strong>{s.name}</strong>
										<p>{s.summary}</p>
									</div>
								</a>
							))}
					</div>
				</Chapter>
			))}
		</Edition>
	);
}
