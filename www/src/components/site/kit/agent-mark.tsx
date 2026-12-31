const agentImages: Record<string, string> = {
	claude: 'claude.svg',
	'claude-code': 'claude-code.svg',
	chatgpt: 'chatgpt.svg',
	cursor: 'cursor-light.svg',
	grok: 'grok.svg',
	'grok-build': 'grok-bot.svg',
	openclaw: 'openclaw.svg',
	codex: 'codex.svg',
	'devin-cli': 'marks/devin.png',
	'copilot-agent': 'marks/copilot.png',
	'copilot-cli': 'marks/copilot.png',
	'ai-sdk': 'marks/vercel.png',
	'openai-agents': 'chatgpt.svg',
};

// The file of an agent's logo, for drawings and pictures.
export const agentLogo = (id: string) =>
	'/clients/' + (agentImages[id] ?? 'marks/' + id + '.png');

export function AgentMark({ id }: { id: string }) {
	return (
		<>
			{id === 'windsurf' ? (
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
				>
					<path d="M2 6v8c0 6 10 6 10 0v-4c0-6 10-6 10 0v8" />
				</svg>
			) : (
				<img src={agentLogo(id)} alt="" />
			)}
		</>
	);
}
