import { pages } from '@/components/site/products/product-copy';
import { ProductPage } from '@/components/site/products/product-page';
import { meta } from '@/components/site/shell/metadata';
import { products } from '@/components/site/shell/products';

export const metadata = meta(
	'/team',
	products.team.name + ' · ' + pages.team.title.join(' '),
	pages.team.intro,
);
export default function Page() {
	return <ProductPage product="team" />;
}
