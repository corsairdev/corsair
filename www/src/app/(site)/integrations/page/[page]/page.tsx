import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { AppCard, size, task } from '@/components/site/integrations/app-card';
import { directory } from '@/components/site/integrations/data';
import { Pager } from '@/components/site/integrations/pager';
import { number } from '@/components/site/kit/numbers';
import { Edition, meta } from '@/components/site/shell/edition';
import '@/components/site/integrations/directory.css';
import {
	INTEGRATIONS_PAGE_SIZE,
	integrationsPageCount,
	integrationsPageItems,
	integrationsPagePath,
	parseIntegrationsPage,
} from '@/lib/integrations-listing';

type Props = { params: Promise<{ page: string }> };

/** Pages 2 and up; page 1 is /integrations. Later pages render on their first visit. */
export async function generateStaticParams() {
	const { rows } = await directory();
	return Array.from(
		{ length: integrationsPageCount(rows.length) - 1 },
		(_, i) => ({ page: String(i + 2) }),
	);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const page = parseIntegrationsPage((await params).page);
	const { rows } = await directory();
	if (!page || page === 1 || page > integrationsPageCount(rows.length))
		return {};
	return meta(
		integrationsPagePath(page),
		`Integrations · Page ${page}`,
		`Page ${page} of Corsair’s integrations for AI agents. Connect each app to Claude, ChatGPT, Cursor or Codex through one MCP server.`,
	);
}

export default async function Page({ params }: Props) {
	const page = parseIntegrationsPage((await params).page);
	if (!page) notFound();
	// next.config.ts redirects page 1 first, keeping the query; this is the fallback.
	if (page === 1) permanentRedirect('/integrations');
	const { rows } = await directory();
	if (page > integrationsPageCount(rows.length)) notFound();
	const items = integrationsPageItems(rows, page);
	const from = (page - 1) * INTEGRATIONS_PAGE_SIZE + 1;
	return (
		<Edition
			kicker="MCP servers for AI agents"
			title={'Integrations, page ' + page + '.'}
			kind="CollectionPage"
			compact
			trail={[
				['Integrations', '/integrations'],
				['Page ' + page, integrationsPagePath(page)],
			]}
			lead={
				'Apps ' +
				number(from) +
				' to ' +
				number(from + items.length - 1) +
				' of ' +
				number(rows.length) +
				', from ' +
				items[0].name +
				' to ' +
				items[items.length - 1].name +
				'.'
			}
			facts={
				<a className="as-link" href="/integrations">
					Search all integrations
				</a>
			}
		>
			<section className="as-width directory-page" aria-label="Apps">
				<div className="ae-directory">
					{items.map((row) => (
						<AppCard
							key={row.id}
							id={row.id}
							name={row.name}
							line={task(row) ?? (row.summary || row.category)}
							note={size(row)}
						/>
					))}
				</div>
			</section>
			<Pager page={page} total={rows.length} />
		</Edition>
	);
}
