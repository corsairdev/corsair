import { notFound, redirect } from 'next/navigation';
import { appMeta } from '@/components/site/integrations/app-meta';
import {
	ClosedApp,
	closedMeta,
} from '@/components/site/integrations/closed-app';
import { integration } from '@/components/site/integrations/data';
import { Detail } from '@/components/site/integrations/detail';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';
import { shutDownApp } from '@/lib/shut-down-apps';

type Props = { params: Promise<{ slug: string }> };
async function resolveApp(slug: string) {
	if (slug === 'corsairpeople') redirect('/paid-tools/people');
	if (slug === 'corsairphone') redirect('/paid-tools/phone');
	if (slug === 'corsairsocial') redirect('/paid-tools/social');
	return integration(slug);
}

export function generateStaticParams() {
	return POPULAR_INTEGRATION_IDS.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
	const { slug } = await params;
	const closed = shutDownApp(slug);
	if (closed) return closedMeta(slug, closed);
	const app = await resolveApp(slug);
	if (!app) notFound();
	return appMeta(app);
}
export default async function Page({ params }: Props) {
	const { slug } = await params;
	const closed = shutDownApp(slug);
	if (closed) return <ClosedApp id={slug} app={closed} />;
	const app = await resolveApp(slug);
	if (!app) notFound();
	return <Detail app={app} />;
}
