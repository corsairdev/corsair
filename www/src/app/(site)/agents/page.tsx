import { Guides } from '@/components/site/connect/guides';
import { pages } from '@/components/site/products/product-copy';
import { ProductPage } from '@/components/site/products/product-page';
import { Folio } from '@/components/site/shell/folio';
import { meta } from '@/components/site/shell/metadata';
import { products } from '@/components/site/shell/products';
import { getGatewayContent } from '@/lib/gateway-content';

export const metadata = meta(
	'/agents',
	products.agents.name + ' · ' + pages.agents.title.join(' '),
	pages.agents.intro,
);
export default async function Page() {
	const content = await getGatewayContent().catch(() => null);
	return (
		<ProductPage product="agents">
			<Folio
				band
				id="connect"
				stop="Set up"
				title="Setup guides"
				lead="Choose the app where you use your agent. Each guide shows where to add Corsair and how to sign in."
			>
				{content ? (
					<Guides clients={content.clients} />
				) : (
					<a className="as-link" href="/mcp-gateway">
						Open the MCP setup instructions
					</a>
				)}
			</Folio>
		</ProductPage>
	);
}
