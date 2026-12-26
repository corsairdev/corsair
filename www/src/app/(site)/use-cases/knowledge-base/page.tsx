import { guideMetadata } from '@/components/site/developers/guides';
import { KnowledgeBase } from '@/components/site/developers/guides/knowledge-base';

export const metadata = guideMetadata('knowledge-base');

export default function Page() {
	return <KnowledgeBase />;
}
