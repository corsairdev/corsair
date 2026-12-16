'use client';

import { CLAIM_CLIENTS } from '@/lib/claim-clients';
import { cn } from '@/lib/utils';

import { Check } from './pick-panel';
import { ClientIcon } from './start-icons';
import type { PassageApi } from './use-passage';

/** Step 3: the agents this URL goes into (as many as they use), and what the URL above is. */
export function ReviewPanel({ api }: { api: PassageApi }) {
	const { p, send } = api;
	return (
		<div className="border-t border-border px-5 pt-4 pb-5 text-[13px] text-muted-foreground sm:px-6">
			<div className="mb-3 flex items-baseline justify-between gap-3">
				<h2 className="text-[15px] font-medium text-foreground">
					Which agents will use it?
				</h2>
				<span className="shrink-0 text-[12px] text-foreground/40">
					Pick all you use
				</span>
			</div>
			<div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
				{CLAIM_CLIENTS.map((c) => {
					const on = p.clients.includes(c.id);
					return (
						<button
							key={c.id}
							type="button"
							aria-pressed={on}
							onClick={() => send({ type: 'toggleClient', id: c.id })}
							className={cn(
								'flex min-h-11 items-center gap-2 rounded-lg border px-3 py-1.5 text-left text-[14px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
								on
									? 'border-primary bg-primary/[0.05] text-foreground'
									: 'border-border bg-card text-muted-foreground hover:border-foreground/20',
							)}
						>
							<ClientIcon domain={c.domain} size={16} />
							<span className="min-w-0 flex-1" translate="no">
								{c.name}
							</span>
							{on ? (
								<Check />
							) : (
								<span
									aria-hidden
									className="size-4 shrink-0 rounded-[5px] border-[1.5px] border-foreground/20"
								/>
							)}
						</button>
					);
				})}
			</div>
			<div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-1.5">
				<p>
					That&apos;s your MCP URL. Rename{' '}
					<span className="ph-no-capture text-primary">
						/{p.link || 'work'}
					</span>{' '}
					if you like, such as /claude or /personal.
				</p>
				<button
					type="button"
					onClick={() => send({ type: 'goto', step: 'pick' })}
					className="ml-auto font-medium text-foreground underline-offset-4 hover:underline"
				>
					Change apps
				</button>
				<p className="w-full text-foreground/40">
					You&apos;ll sign in once. Then you connect each app with your own
					account.
				</p>
			</div>
		</div>
	);
}
