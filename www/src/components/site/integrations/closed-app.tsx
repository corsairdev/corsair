import type { ShutDownApp } from '@/lib/shut-down-apps';
import { hubMcpConnectUrl } from '@/lib/site-links';
import { Cards } from '../kit/kit';
import { Coupler, Edition } from '../shell/edition';
import { Folio } from '../shell/folio';
import { FAQ } from '../shell/frame';
import { meta } from '../shell/metadata';
import { TrackedLink } from '../tracked-link';

const pathOf = (id: string) => '/integrations/' + id;

export const closedMeta = (id: string, app: ShutDownApp) =>
	meta(pathOf(id), app.metaTitle, app.metaDescription);

/** The page of an app whose vendor closed: what happened and what to use. */
export function ClosedApp({ id, app }: { id: string; app: ShutDownApp }) {
	const { name, lede, replacement, more, options, faqs } = app;
	return (
		<Edition
			trail={[
				['Integrations', '/integrations'],
				[name, pathOf(id)],
			]}
			title={name + ' shut down: what to use instead'}
			lead={lede}
			facts={<p className="ig-account">{replacement.note}</p>}
			actions={
				<>
					<TrackedLink
						className="as-start"
						href={hubMcpConnectUrl(replacement.id)}
						cta={{ surface: 'integration_hero', plugin: replacement.id }}
					>
						Connect {replacement.name}
					</TrackedLink>
					<a className="as-link" href={more.href}>
						{more.label}
					</a>
				</>
			}
			layout="setup"
			art={<Coupler ids={[replacement.id]} />}
		>
			<Folio
				id="instead"
				title="Other options."
				lead={'What to use for the other work ' + name + ' did.'}
			>
				<Cards
					wide
					cards={options.map(({ name: title, href, text }) => ({
						title,
						href,
						line: text,
					}))}
				/>
			</Folio>
			<FAQ
				groups={{
					[name]: faqs.map(({ question, answer }) => [question, answer]),
				}}
			/>
		</Edition>
	);
}
