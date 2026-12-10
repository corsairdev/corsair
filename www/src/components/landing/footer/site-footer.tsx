'use client';

import { DiscordLogo, GithubLogo, TwitterLogo } from '@phosphor-icons/react';
import Image from 'next/image';
import Link from 'next/link';
import {
	CONSOLE_URL,
	DISCORD_URL,
	DOCS_URL,
	GITHUB_ISSUES_URL,
	GITHUB_LICENSE_URL,
	GITHUB_URL,
	TWITTER_URL,
} from '@/lib/site-links';

const PRODUCT_LINKS = [
	{ href: '/mcp-gateway', label: 'Lug MCP gateway' },
	{ href: '/developers', label: 'Hub for developers' },
	{ href: '/pricing', label: 'Pricing' },
	{ href: '/connect', label: 'Connect an agent' },
	{ href: '/skills', label: 'Skills' },
	{ href: '/integrations', label: 'Integrations' },
	{ href: '/use-cases', label: 'Use cases' },
] as const;

export function SiteFooter({
	showPeerPushLink = false,
}: {
	showPeerPushLink?: boolean;
}) {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full border-t border-[#1c1c1c1a] bg-[#f4f4f4] py-12 md:py-16">
			<div className="mx-auto max-w-[1440px] px-4 md:px-10">
				<div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-12">
					{/* Brand Column */}
					<div className="col-span-2 flex flex-col items-start gap-4 md:col-span-3 lg:col-span-1">
						<Link
							href="/"
							aria-label="Corsair home"
							className="inline-flex items-center gap-2.5 no-underline"
						>
							<Image
								src="/corsair-logo.png"
								alt=""
								width={32}
								height={32}
								className="rounded-sm"
							/>
							<span className="font-[family-name:var(--landing-font-sans)] text-lg font-medium tracking-[-0.02em] text-[#1c1c1c]">
								Corsair
							</span>
						</Link>
						<p className="text-sm leading-relaxed text-[#1c1c1c99]">
							One MCP URL for every app and every agent, built on open-source
							integrations.
						</p>
					</div>

					{/* Product Column */}
					<div className="flex flex-col gap-3">
						<h3 className="font-[family-name:var(--landing-font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1c1c1c66]">
							Products
						</h3>
						<ul className="flex flex-col gap-2 p-0 list-none">
							{PRODUCT_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
									>
										{link.label}
									</Link>
								</li>
							))}
							<li>
								<a
									href={DOCS_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Documentation
								</a>
							</li>
						</ul>
					</div>

					{/* Compare Column */}
					<div className="flex flex-col gap-3">
						<h3 className="font-[family-name:var(--landing-font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1c1c1c66]">
							Compare
						</h3>
						<ul className="flex flex-col gap-2 p-0 list-none">
							<li>
								<Link
									href="/compare/nango"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									vs Nango
								</Link>
							</li>
							<li>
								<Link
									href="/compare/composio"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									vs Composio
								</Link>
							</li>
							<li>
								<Link
									href="/compare"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									All comparisons
								</Link>
							</li>
						</ul>
					</div>

					{/* Resources Column */}
					<div className="flex flex-col gap-3">
						<h3 className="font-[family-name:var(--landing-font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1c1c1c66]">
							Developers
						</h3>
						<ul className="flex flex-col gap-2 p-0 list-none">
							<li>
								<Link
									href="/developers"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Corsair SDK
								</Link>
							</li>
							<li>
								<a
									href={CONSOLE_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Developer console
								</a>
							</li>
							<li>
								<Link
									href="/blog"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Blog
								</Link>
							</li>
							<li>
								<Link
									href="/built-with"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Built with Corsair
								</Link>
							</li>
							<li>
								<Link
									href="/oss"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Contribute
								</Link>
							</li>
							<li>
								<a
									href={GITHUB_ISSUES_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									Issues
								</a>
							</li>
							<li>
								<a
									href={GITHUB_LICENSE_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm text-[#1c1c1c99] no-underline transition-colors hover:text-[#1c1c1c]"
								>
									License (Apache 2.0)
								</a>
							</li>
						</ul>
					</div>

					{/* Connect Column */}
					<div className="flex flex-col gap-3">
						<h3 className="font-[family-name:var(--landing-font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1c1c1c66]">
							Community
						</h3>
						<div className="flex items-center gap-4">
							<a
								href={GITHUB_URL}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="GitHub"
								className="text-[#1c1c1c66] transition-colors hover:text-[#1c1c1c]"
							>
								<GithubLogo size={20} />
							</a>
							<a
								href={DISCORD_URL}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Discord"
								className="text-[#1c1c1c66] transition-colors hover:text-[#1c1c1c]"
							>
								<DiscordLogo size={20} />
							</a>
							<a
								href={TWITTER_URL}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Twitter"
								className="text-[#1c1c1c66] transition-colors hover:text-[#1c1c1c]"
							>
								<TwitterLogo size={20} />
							</a>
						</div>
						{showPeerPushLink && (
							<a
								href="https://peerpush.com/p/corsair-kniz"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-[#1c1c1cb3] no-underline transition-colors hover:text-[#1c1c1c]"
							>
								Corsair on PeerPush
							</a>
						)}
					</div>
				</div>

				<div className="mt-12 border-t border-[#1c1c1c0d] pt-8">
					<div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
						<p className="text-center text-xs text-[#1c1c1c66] sm:text-left">
							&copy; {currentYear} Corsair. All rights reserved.
						</p>
						<div className="flex items-center gap-4">
							<Link
								href="/security"
								className="text-xs text-[#1c1c1c66] no-underline transition-colors hover:text-[#1c1c1c]"
							>
								Security
							</Link>
							<Link
								href="/privacy-policy"
								className="text-xs text-[#1c1c1c66] no-underline transition-colors hover:text-[#1c1c1c]"
							>
								Privacy Policy
							</Link>
							<Link
								href="/terms-of-service"
								className="text-xs text-[#1c1c1c66] no-underline transition-colors hover:text-[#1c1c1c]"
							>
								Terms of Service
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
