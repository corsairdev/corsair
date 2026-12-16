'use client';

import { useEffect, useState } from 'react';

const MCP_URL = 'https://mcp.corsair.dev/mcp';

/**
 * The rust face of the Block: the one URL. Hover presses it a little way down
 * its extrusion (DESIGN.md, hover and press); a click copies the URL.
 */
export function BlockFace() {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!copied) return;
		const t = window.setTimeout(() => setCopied(false), 1600);
		return () => window.clearTimeout(t);
	}, [copied]);
	return (
		<button
			type="button"
			className="blk-face"
			aria-label="Copy the MCP URL, mcp.corsair.dev/mcp"
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(MCP_URL);
					setCopied(true);
				} catch {
					/* the URL stays on the face to select */
				}
			}}
		>
			<span className="blk-face-url">mcp.corsair.dev/mcp</span>
			<span className="blk-face-hint" aria-live="polite">
				{copied ? 'Copied' : 'Copy URL'}
			</span>
		</button>
	);
}
