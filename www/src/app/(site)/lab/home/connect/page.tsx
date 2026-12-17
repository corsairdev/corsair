import { Copy } from '@/components/site/lab/home/controls';
import { Chapter, Edition, meta } from '@/components/site/lab/home/edition';
import { clean } from '@/components/site/lab/home/plain-text';
import { Plate } from '@/components/site/lab/home/plates';
import { getGatewayContent } from '@/lib/gateway-content';
import { CHATGPT_LISTING_URL, MCP_URL } from '@/lib/site-links';

const title = 'Connect your AI agent.';
const lead =
	'Add Corsair as a remote MCP server, sign in and select your link. For a client that uses a key, replace the examples below with the details from Hub.';
export const metadata = meta(
	'/connect',
	'Set up Corsair in Claude, ChatGPT, Cursor and Codex',
	lead,
);
const methods = {
	'sign-in': 'Sign in',
	key: 'API key',
	both: 'Sign in or use an API key',
	'secret-url': 'Secret URL',
};
export default async function Page() {
	const { clients } = await getGatewayContent();
	return (
		<Edition
			title={title}
			lead={lead}
			kind="CollectionPage"
			trail={[['Connect', '/connect']]}
			art={<Plate product="agents" live />}
			actions={
				<>
					<a className="as-start" href={CHATGPT_LISTING_URL}>
						Add to ChatGPT
					</a>
					<Copy text={MCP_URL} label="Copy MCP URL" />
				</>
			}
		>
			<Chapter
				band
				title="Find your client."
				intro={
					<p>
						{clients.length} guides from Corsair Hub. Treat a secret URL like a
						password.
					</p>
				}
			>
				<nav className="ae-jumps" aria-label="Client guides">
					{clients.map((c) => (
						<a key={c.id} href={'#' + c.id}>
							{c.name}
						</a>
					))}
				</nav>
			</Chapter>
			{clients.map(({ name, id, auth, guide }) => (
				<Chapter key={id} id={id} title={name} intro={<p>{methods[auth]}</p>}>
					{guide.install && (
						<a className="as-link" href={guide.install.href}>
							{clean(guide.install.label)}
						</a>
					)}
					{guide.snippet && <Copy text={guide.snippet.code} />}
					{guide.or && <p>{clean(guide.or)}</p>}
					{guide.steps.length > 0 && (
						<ol className="ae-steps">
							{guide.steps.map((s) => (
								<li key={clean(s.text)}>
									{clean(s.text)}
									{s.copy?.map((v) => (
										<div key={v.label}>
											{v.label}
											<Copy text={v.value} />
										</div>
									))}
									{s.or && <p>Or {clean(s.or)}</p>}
								</li>
							))}
						</ol>
					)}
					{guide.note && <p>{clean(guide.note)}</p>}
				</Chapter>
			))}
		</Edition>
	);
}
