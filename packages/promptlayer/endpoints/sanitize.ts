function maskHeaders(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || Array.isArray(value)) {
		return value == null ? value : '***';
	}
	return Object.fromEntries(Object.keys(value).map((name) => [name, '***']));
}

/** Mask credentials in stored ENDPOINT and MCP configurations, including write echoes. */
export function maskPromptLayerConfiguration(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskPromptLayerConfiguration);
	if (typeof value !== 'object' || value === null) return value;
	const fields = value as Record<string, unknown>;
	const type = fields.node_type ?? fields.column_type ?? fields.type;
	const endpoint =
		typeof type === 'string' && type.toUpperCase() === 'ENDPOINT';
	return Object.fromEntries(
		Object.entries(fields).map(([key, child]) => {
			if (
				((endpoint && (key === 'configuration' || key === 'config')) ||
					(type === 'mcp' && key === 'config')) &&
				typeof child === 'object' &&
				child !== null &&
				!Array.isArray(child)
			) {
				const config = Object.fromEntries(
					Object.entries(child).map(([name, item]) => {
						if (name.toLowerCase() === 'headers')
							return [name, maskHeaders(item)];
						if (
							type === 'mcp' &&
							/^(authorization|authorization_token)$/i.test(name)
						) {
							return [name, item == null ? item : '***'];
						}
						return [name, maskPromptLayerConfiguration(item)];
					}),
				);
				return [key, config];
			}
			return [key, maskPromptLayerConfiguration(child)];
		}),
	);
}
