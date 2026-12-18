import { meta } from '@/components/site/lab/home/metadata';
import { pages } from '@/components/site/lab/home/product-copy';
import { ProductPage } from '@/components/site/lab/home/product-page';
import { products } from '@/components/site/lab/home/products';

export const metadata = meta(
	'/agents',
	products.agents.name + ' · ' + pages.agents.title.join(' '),
	pages.agents.intro,
);
export default function Page() {
	return <ProductPage product="agents" />;
}
