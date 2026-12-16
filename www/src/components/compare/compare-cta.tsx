import { CONSOLE_URL, DOCS_URL } from '@/lib/site-links';

export function CompareCta() {
	return (
		<section className="border-t border-border bg-card py-16 md:py-20">
			<div className="mx-auto max-w-[640px] px-4 text-center sm:px-6 md:px-10">
				<h2 className="mb-4 text-2xl font-medium tracking-[-0.02em] text-foreground md:text-3xl">
					Ready to switch?
				</h2>
				<p className="mb-8 text-base leading-relaxed text-muted-foreground">
					Start with the hosted dashboard or self-host the open-source SDK. Your
					customers&apos; credentials stay in your database either way.
				</p>
				<div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
					<a
						href={CONSOLE_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-full touch-manipulation items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/85 sm:w-auto"
					>
						Go to console
					</a>
					<a
						href={DOCS_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-full touch-manipulation items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:bg-background sm:w-auto"
					>
						Read the docs
					</a>
				</div>
			</div>
		</section>
	);
}
