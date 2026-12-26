import type { ReactNode } from 'react';

// The address of a section, from its title.
export const slug = (title: string) =>
	title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export function Folio({
	id,
	title,
	lead,
	link,
	band = false,
	children,
}: {
	id?: string;
	title: string;
	lead: string;
	link?: [label: string, href: string];
	band?: boolean;
	// Its name in the page's tabs, when the title is too long for them.
	stop?: string;
	children: ReactNode;
}) {
	return (
		<section id={id ?? slug(title)} className={band ? 'as-band' : undefined}>
			<div className="as-width folio">
				<div className="folio-head">
					<div>
						<h2>{title}</h2>
						<p>{lead}</p>
					</div>
					{link && (
						<a className="as-link" href={link[1]}>
							{link[0]}
						</a>
					)}
				</div>
				{children}
			</div>
		</section>
	);
}
