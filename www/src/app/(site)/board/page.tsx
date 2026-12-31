import { pages } from '@/components/site/products/product-copy';
import { ProductPage } from '@/components/site/products/product-page';
import { meta } from '@/components/site/shell/metadata';
import { products } from '@/components/site/shell/products';

export const metadata = meta(
	'/board',
	products.board.name + ' · ' + pages.board.title.join(' '),
	pages.board.intro,
);
export default function Page() {
	return <ProductPage product="board" />;
}
