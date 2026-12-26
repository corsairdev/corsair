import { guideMetadata } from '@/components/site/developers/guides';
import { AgentGuide } from '@/components/site/developers/guides/agent-guide';

export const metadata = guideMetadata('agents');

export default function Page() {
	return <AgentGuide />;
}
