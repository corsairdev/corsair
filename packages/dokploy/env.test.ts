import { edit, names } from './env';

const text = `# keep me
REGION=eu
export TOKEN='made up' # the token
MULTI="a
b"
EMPTY=
REGION=us
`;

test('reads the names, each once, and none of a comment', () => {
	expect(names(text)).toEqual(['REGION', 'TOKEN', 'MULTI', 'EMPTY']);
	expect(names('# A=1\n\nB: 2\nC=x # D=1')).toEqual(['B', 'C']);
	expect(names('')).toEqual([]);
});

test('changes one variable and leaves every other line as it is', () => {
	expect(edit(text, { MULTI: 'c' }, [])).toBe(text.replace('"a\nb"', 'c'));
	expect(edit(text, {}, ['EMPTY'])).toBe(text.replace('EMPTY=\n', ''));
	expect(edit(text, { NEW: '1' }, [])).toBe(`${text}NEW=1`);
	expect(edit('A=1', { B: '2' }, [])).toBe('A=1\nB=2');
	expect(edit('', { A: '1' }, [])).toBe('A=1');
});

test('of two lines with one name the last one counts, so that one is left', () => {
	const changed = edit(text, { REGION: 'asia' }, []);
	expect(changed.match(/^REGION=.*/gm)).toEqual(['REGION=asia']);
	expect(changed).toContain("'made up'");
	expect(edit(text, {}, ['REGION'])).not.toContain('REGION');
});

test.each([
	'plain',
	'',
	'two words',
	' space around ',
	'a # b',
	'line one\nline two',
	"it's",
	"it's # fine",
	'say "hi"',
	'C:\\new\\',
	'$HOME ${{project.DB}} $1 $&',
	'back`tick',
	'{"a":[1,"b"]}',
	'constructor',
])('writes %j so that it is read back the same', (value) => {
	const changed = edit('A=1\nX=old\nZ=1', { X: value }, []);
	expect(names(changed)).toEqual(['A', 'X', 'Z']);
	// Writing it a second time finds the same place, so nothing doubles.
	expect(edit(changed, { X: 'old' }, [])).toBe('A=1\nX=old\nZ=1');
	expect(changed).toContain(value);
});

test('names of the language itself are ordinary names', () => {
	expect(edit('constructor=1\ntoString=2', { A: '1' }, [])).toBe(
		'constructor=1\ntoString=2\nA=1',
	);
});

test('refuses instead of guessing', () => {
	expect(() => edit(text, {}, ['NOPE'])).toThrow('no variable NOPE');
	expect(() => edit(text, { TOKEN: 'x' }, ['TOKEN'])).toThrow('in remove');
	expect(() => edit('', { A: `'"\`\n#` }, [])).toThrow('mixes quotes');
	expect(() => edit('enc:v1:AAAA', { A: '1' }, [])).toThrow(
		'could not be read',
	);
});
