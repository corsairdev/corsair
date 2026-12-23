import Link from 'next/link';

import { ReadingSection } from '@/components/site/reading/reading-frame';
import { CopyPromptButton } from '@/components/use-cases/copy-prompt-button';
import { UseCaseAppIcons } from '@/components/use-cases/use-case-parts';
import { integrationAsks } from '@/lib/integration-asks';
import { useCasesForApp } from '@/lib/use-cases';

const MAX_SHOWN = 4;

function PromptRow({
	name,
	href,
	prompt,
	apps,
	runs,
}: {
	name?: string;
	href?: string;
	prompt: string;
	apps?: string[];
	runs?: string;
}) {
	return (
		<li className="grid gap-x-8 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
			<div className="min-w-0">
				{name && href ? (
					<h3 className="reading-h3 text-[16px]">
						<Link
							href={href}
							className="text-inherit no-underline hover:underline"
						>
							{name}
						</Link>
					</h3>
				) : null}
				<p className="reading-copy mt-1.5 text-[var(--read-ink)]">
					&ldquo;{prompt}&rdquo;
				</p>
				<p className="reading-note mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
					{apps?.length ? <UseCaseAppIcons apps={apps} size={18} /> : null}
					<span>
						{runs ? `Runs on its own: ${runs}` : 'Runs once, when you ask'}
					</span>
				</p>
			</div>
			<CopyPromptButton
				prompt={prompt}
				className="h-10 self-start border border-[var(--read-line)] bg-transparent text-foreground hover:border-foreground/45 hover:bg-transparent"
			/>
		</li>
	);
}

/** Prompts to paste once the app is connected, from the use cases with it. */
export function IntegrationUseCasesSection({
	integrationId,
	displayName,
}: {
	integrationId: string;
	displayName: string;
}) {
	const useCases = useCasesForApp(integrationId).slice(0, MAX_SHOWN);
	// Written use cases first; an app's own example requests fill the rest.
	// Neither: no section. A generic "show me what you can do" prompt said
	// nothing about the app and pushed the tools further down.
	const asks = integrationAsks(integrationId).slice(
		0,
		MAX_SHOWN - useCases.length,
	);
	if (useCases.length + asks.length === 0) return null;

	return (
		<ReadingSection
			id="use-cases"
			title={`Try these with ${displayName}`}
			intro={
				<>
					Connect {displayName}, then paste a prompt into Claude, ChatGPT or
					Cursor. A prompt that says when to run becomes a routine Corsair runs
					for you. <Link href="/use-cases">All use cases</Link>
				</>
			}
		>
			<ul className="reading-rows">
				{useCases.map((useCase) => (
					<PromptRow
						key={useCase.slug}
						name={useCase.name}
						href={`/use-cases/${useCase.slug}`}
						prompt={useCase.prompt}
						apps={useCase.apps}
						runs={
							useCase.runs
								? `${useCase.runs.charAt(0).toLowerCase()}${useCase.runs.slice(1)}`
								: undefined
						}
					/>
				))}
				{asks.map((ask) => (
					<PromptRow key={ask} prompt={ask} />
				))}
			</ul>
		</ReadingSection>
	);
}
