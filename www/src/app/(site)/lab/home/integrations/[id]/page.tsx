import { notFound } from 'next/navigation';
import { integration } from '@/components/site/lab/home/integrations/data';
import {
	appMeta,
	Detail,
} from '@/components/site/lab/home/integrations/detail';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
	return POPULAR_INTEGRATION_IDS.map((id) => ({ id }));
}
export async function generateMetadata({ params }: Props) {
	const app = await integration((await params).id);
	if (!app) notFound();
	return appMeta(app);
}
export default async function Page({ params }: Props) {
	const app = await integration((await params).id);
	if (!app) notFound();
	return <Detail app={app} />;
}
