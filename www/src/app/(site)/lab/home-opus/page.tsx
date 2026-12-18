import type { Metadata } from 'next';
import { HomeOpus } from '@/components/site/lab/home-opus/home';

export const metadata: Metadata = {
	title: 'One MCP gateway for your apps and agents',
	description:
		'Connect AI agents to your apps with Corsair. Give them one MCP URL and choose which actions need your approval.',
	robots: { index: false, follow: false },
};
export default HomeOpus;
