import Link from 'next/link';
import type { ReactNode } from 'react';

const linkClassName =
	'text-foreground underline decoration-foreground/20 underline-offset-2 transition-colors hover:decoration-foreground';

export function LegalDocument({
	title,
	lastUpdated,
	children,
	relatedLink,
	eyebrow = 'Legal',
}: {
	title: string;
	lastUpdated: string;
	children: ReactNode;
	relatedLink?: { href: string; label: string };
	eyebrow?: string;
}) {
	return (
		<main className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
			<div className="mb-10">
				<p className="mb-2 font-[family-name:var(--font-code)] text-[11px] font-semibold uppercase tracking-wider text-foreground/40">
					{eyebrow}
				</p>
				<h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
					{title}
				</h1>
				<p className="text-sm text-foreground/40">
					Last updated: {lastUpdated}
				</p>
			</div>

			<article className="space-y-10 text-base leading-relaxed text-muted-foreground">
				{children}
			</article>

			{relatedLink ? (
				<p className="mt-12 border-t border-border pt-8 text-sm text-foreground/40">
					See also:{' '}
					<Link href={relatedLink.href} className={linkClassName}>
						{relatedLink.label}
					</Link>
				</p>
			) : null}
		</main>
	);
}

export function LegalSection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="space-y-4">
			<h2 className="text-xl font-semibold tracking-tight text-foreground">
				{title}
			</h2>
			{children}
		</section>
	);
}

export function LegalSubsection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="space-y-4">
			<h3 className="text-lg font-semibold text-foreground">{title}</h3>
			{children}
		</div>
	);
}

export function LegalDivider() {
	return <hr className="border-border" />;
}

export const legalLinkClassName = linkClassName;
