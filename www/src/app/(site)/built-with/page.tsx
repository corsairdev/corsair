import type { Metadata } from 'next';
import { communityProjects } from '@/components/site/catalog/snapshots';
import { CompanyDrawing } from '@/components/site/drawing/company-drawings';
import { Cards, Steps } from '@/components/site/kit/kit';
import { Chapter, Edition } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import {
	BUILT_WITH_REPO,
	BUILT_WITH_SUBMIT,
	builtWithAppName,
	builtWithApps,
	builtWithByCategory,
	builtWithCategorySlug,
	builtWithMoreApps,
	builtWithUsesMcp,
	getBuiltWith,
} from '@/lib/built-with';
import { socialMetadata } from '@/lib/social-metadata';
import type { Project } from './projects';
import { Projects } from './projects';
import './built-with.css';

// Same window as the fetch in lib/built-with.ts (BUILT_WITH_REVALIDATE); Next needs a literal here.
export const revalidate = 3600;

const PATH = '/built-with';
const TITLE = 'Built with Corsair: apps and agents people made';

export async function generateMetadata(): Promise<Metadata> {
	const data = (await getBuiltWith()) ?? communityProjects;
	const count = data?.projects.length;
	const description = `${count ? `${count} apps` : 'Apps'}, agents and tools built on Corsair by developers outside the team: Gmail and Calendar assistants, workspaces and team automation, each with its code.`;
	return {
		title: TITLE,
		description,
		alternates: { canonical: PATH },
		...socialMetadata({ title: TITLE, description, path: PATH }),
	};
}

// Every project here has public code, and that is what the list links to.
const projectList = (projects: Project[]) => ({
	'@type': 'ItemList',
	numberOfItems: projects.length,
	itemListElement: projects.map(({ name, line, url, code }, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		item: {
			'@type': 'SoftwareSourceCode',
			name,
			description: line,
			url,
			codeRepository: code ?? url,
		},
	})),
});

export default async function BuiltWithPage() {
	const data = (await getBuiltWith()) ?? communityProjects;
	const groups = data ? builtWithByCategory(data) : [];
	const projects: Project[] = groups.flatMap(({ category, projects }) =>
		projects.map((one) => {
			const apps = builtWithApps(one);
			const code = `https://github.com/${one.repo}`;
			const more = builtWithMoreApps(one);
			return {
				id: one.id,
				name: one.name,
				category: builtWithCategorySlug(category.id),
				line: one.description,
				author: one.author,
				url: one.url,
				code: one.url.replace(/\/$/, '') === code ? undefined : code,
				live: one.hosted,
				apps: apps.slice(0, 5),
				uses: [
					...apps.map(builtWithAppName),
					...(more ? [`${more} more apps`] : []),
					...(builtWithUsesMcp(one) ? ['Corsair MCP'] : []),
				].join(', '),
				image: one.image,
			};
		}),
	);
	const live = projects.filter((one) => one.live).length;
	const neurosync = projects.some((one) => one.id === 'neurosync');
	return (
		<Edition
			title="Built with Corsair."
			lead="Apps and agents that other people made. Open one to try it, or read its code to see how it works."
			kind="CollectionPage"
			extra={{ mainEntity: projectList(projects) }}
			trail={[['Built with Corsair', PATH]]}
			art={<CompanyDrawing kind="projects" />}
			actions={
				<>
					<a className="as-start" href={BUILT_WITH_SUBMIT}>
						Submit a project
					</a>
					<a className="as-copy" href={BUILT_WITH_REPO}>
						View on GitHub
					</a>
				</>
			}
		>
			<Folio
				id="categories"
				band
				title={
					projects.length
						? `${projects.length} projects, ${live} you can open now.`
						: 'See the list on GitHub.'
				}
				lead="Each one has public code. People outside our team made them all."
				link={['The full list on GitHub', BUILT_WITH_REPO]}
			>
				{projects.length > 0 && (
					<Projects
						projects={projects}
						categories={groups.map(({ category }) => ({
							slug: builtWithCategorySlug(category.id),
							title: category.title,
							blurb: category.blurb,
						}))}
					/>
				)}
			</Folio>
			{neurosync && (
				<Chapter
					id="inside"
					title="How one of them reads an inbox."
					intro={
						<>
							<p>
								Neurosync turns a Gmail inbox into a list with summaries. Two
								calls do the work.
							</p>
							<a
								className="as-link"
								href="https://github.com/sharmadipalidev/neurosync/blob/3d5ad788e3ae2334e4035fd65cb69d9ffdfd6cf9/src/server/api/routers/gmail.ts"
							>
								Read this file on GitHub
							</a>
						</>
					}
				>
					<Steps
						steps={[
							{
								title: 'Find the messages',
								body: 'Gmail returns an ID for each one.',
								call: { app: 'gmail', name: 'Gmail', call: 'messages.list' },
							},
							{
								title: 'Open each message',
								body: 'The ID gives the sender, the subject and the text.',
								call: { app: 'gmail', name: 'Gmail', call: 'messages.get' },
							},
							{
								title: 'Try it with a test inbox',
								body: 'Send yourself an email with a subject you will know. Follow the project’s setup, then look for that subject in the list.',
							},
						]}
					/>
				</Chapter>
			)}
			<Folio
				id="build"
				band
				title="Make your own."
				lead="Start with an app you saw in a project. Connect one account and run your first call."
			>
				<Cards
					wide
					cards={[
						{
							href: '/integrations',
							title: 'Find an app',
							line: 'See what each app lets your code do.',
						},
						{
							href: '/developers',
							title: 'Developer guides',
							line: 'Connect an account and run a first call.',
						},
						{
							href: '/brand#badges',
							title: 'Add a project badge',
							line: 'Built with Corsair, for your README or site.',
						},
					]}
				/>
			</Folio>
		</Edition>
	);
}
