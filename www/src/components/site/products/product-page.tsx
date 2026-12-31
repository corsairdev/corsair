import type { ReactNode } from 'react';
import { CLAIM_HREF } from '@/lib/site-links';
import { PointScene } from '../drawing/scenes';
import { Edition } from '../shell/edition';
import { Folio } from '../shell/folio';
import { FAQ } from '../shell/frame';
import type { Product } from '../shell/products';
import { products } from '../shell/products';
import { AgentTrace } from './agent-trace';
import { BoardChapter } from './board-chapter';
import { productTrail } from './features';
import { HowTo, Limits, Tasks } from './page-parts';
import { pages } from './product-copy';
import { ProductDrawing } from './product-drawings';
import { SharePreview } from './share-preview';

const examples = {
	agents: ['activity', <AgentTrace key="agents" />],
	team: ['example', <SharePreview key="team" />],
	board: ['example', <BoardChapter key="board" />],
} as const;

export function ProductPage({
	product,
	children,
}: {
	// Integrations has its own page.
	product: Exclude<Product, 'apps'>;
	// How to set it up. A page that has this starts with it.
	children?: ReactNode;
}) {
	const page = pages[product];
	const [id, example] = examples[product];
	const { name } = products[product];
	return (
		<Edition
			title={page.title.join(' ')}
			lead={page.intro}
			trail={[[name, '/' + product]]}
			beside={productTrail}
			art={<ProductDrawing product={product} />}
			actions={
				<>
					<a
						className="as-start"
						href={product === 'agents' ? '#connect' : CLAIM_HREF}
					>
						{product === 'agents' ? 'Choose your agent' : 'Start free'}
					</a>
					<a className="as-copy" href={'#' + id}>
						See an example
					</a>
				</>
			}
		>
			{children}
			<Folio id={id} stop="Example" band={Boolean(children)} {...page.show}>
				{example}
			</Folio>
			{'how' in page && <HowTo id="how" stop="How to use it" how={page.how} />}
			<Limits
				id="limits"
				stop="Limits"
				limits={page.limits}
				pictures={[0, 1, 2].map((index) => (
					<PointScene key={index} product={product} index={index} />
				))}
			/>
			<Tasks id="tasks" stop="Tasks" tasks={page.tasks} />
			<FAQ groups={{ [name]: page.questions }} />
		</Edition>
	);
}
