import '@/components/site/use-cases/department.css';
import { Coupler, Edition, meta } from '@/components/site/shell/edition';
import { LibraryNav, TeamLibrary } from '@/components/site/use-cases/library';
import { getGatewayContent } from '@/lib/gateway-content';
import { buildUseCaseHubJsonLd } from '@/lib/use-case-seo';
import { USE_CASES } from '@/lib/use-cases';

const title = 'AI agent use cases.';
const lead =
	'Choose a task to see an example result, connect the apps it needs and adapt the prompt for your agent.';
export const metadata = meta(
	'/use-cases',
	'AI agent use cases for Slack, Gmail and GitHub',
	lead,
);
export default async function Page() {
	const gatewayContent = await getGatewayContent().catch(() => null);
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['Use cases', '/use-cases']]}
			kind="CollectionPage"
			extra={{ mainEntity: buildUseCaseHubJsonLd(USE_CASES) }}
			art={<Coupler ids={['gmail', 'slack', 'linear']} />}
		>
			<LibraryNav active="use-cases" />
			<TeamLibrary skills={gatewayContent?.skills ?? []} />
		</Edition>
	);
}
