import { ArrowRight } from '@phosphor-icons/react/dist/ssr';

import { hubMcpConnectUrl, hubWwwPluginLoginUrl } from '@/lib/site-links';

export function IntegrationHubCta({
	pluginId,
	displayName,
}: {
	pluginId: string;
	displayName: string;
}) {
	return (
		<section className="pb-4 md:pb-5">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<a
					href={hubMcpConnectUrl(pluginId)}
					target="_blank"
					rel="noopener noreferrer"
					className="group flex flex-col gap-4 rounded-lg border border-foreground/10 bg-card px-6 py-6 no-underline shadow-[0_8px_32px_rgba(28,28,28,0.06)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_12px_40px_rgba(74,56,245,0.12)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-7"
				>
					<div className="min-w-0">
						<p className="text-balance text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
							Use {displayName} in Claude, ChatGPT, Cursor or another MCP client
						</p>
						<p className="mt-2 text-base leading-relaxed text-muted-foreground">
							Connect {displayName} once in Corsair, then add one MCP address to
							your agent.
						</p>
					</div>
					<span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors group-hover:bg-primary/85 sm:px-7 sm:py-4 sm:text-base">
						<span>
							<span>Connect</span> <span translate="no">{displayName}</span>
						</span>
						<ArrowRight size={18} weight="bold" aria-hidden />
					</span>
				</a>
				<div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-muted-foreground">
					<a
						href="#connect"
						className="font-medium text-primary no-underline hover:underline"
					>
						Setup steps for Claude, ChatGPT, Cursor and Claude Code
					</a>
					<p>
						Building your own app on the Corsair SDK?{' '}
						<a
							href={hubWwwPluginLoginUrl(pluginId)}
							target="_blank"
							rel="noopener noreferrer"
							className="font-medium text-primary no-underline hover:underline"
						>
							Get API keys
						</a>
					</p>
				</div>
			</div>
		</section>
	);
}
