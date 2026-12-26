import { notFound } from 'next/navigation';
import { unavailable } from '@/components/site/integrations/unavailable';
import { meta } from '@/components/site/shell/metadata';
import {
	clientPageParams,
	clientPageTitle,
	getClientPage,
	isIndexableClientPage,
} from '@/lib/client-pages';

type Params = { slug: string; client: string };
type Props = { params: Promise<Params> };
const valid = clientPageParams().filter((p) => !unavailable.has(p.slug));
export const dynamicParams = false;
export function generateStaticParams() {
	return valid;
}
async function lookup({ slug: id, client }: Params) {
	if (!valid.some((p) => p.slug === id && p.client === client)) notFound();
	const page = await getClientPage(id, client);
	if (!page) notFound();
	return page;
}
export async function generateMetadata({ params }: Props) {
	const { app, client, pair, clientId } = await lookup(await params);
	const metadata = meta(
		'/integrations/' + app.id + '/' + clientId,
		clientPageTitle(pair, app.name, client.name),
		pair.desc,
	);
	return isIndexableClientPage(app.id, clientId)
		? metadata
		: { ...metadata, robots: { index: false, follow: true } };
}
export default async function Page({ params }: Props) {
	const page = await lookup(await params);
	const { default: ClientGuide } = await import('./guide');
	return <ClientGuide {...page} />;
}
