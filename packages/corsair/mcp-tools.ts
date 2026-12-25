/**
 * Corsair MCP tools - run a vendor's MCP tools as plugin operations
 *
 * Some apps let a person sign in only on their own MCP server, while an API key
 * works on their REST API. A plugin uses this module to be both: `mcpOperations`
 * turns a table of tools into operations, and `pickWay` gives the plugin the set
 * its connection can run.
 */
export * from './mcp-tools/index';
