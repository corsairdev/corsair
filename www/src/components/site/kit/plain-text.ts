export function clean(s: string) {
	return s
		.replace(/<\/?(?:code|b|strong|em|i)>/gi, '')
		.replaceAll(/\s*\u2192\s*/g, ', ')
		.replaceAll('\\n', ' ');
}
