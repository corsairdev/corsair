import { createCorsair } from 'corsair/core';
import { scispace } from './index';

const key = process.env.SCISPACE_API_KEY;
/** A search and two short runs cost about $0.05 together. */
const paid = key && process.env.SCISPACE_LIVE_PAID === '1';
if (!key)
	process.stderr.write(
		'Skipping the SciSpace live tests. Set SCISPACE_API_KEY to run them, and SCISPACE_LIVE_PAID=1 for the ones that cost money.\n',
	);

const { api } = createCorsair({
	plugins: [scispace({ key, permissions: { mode: 'open' } })],
}).scispace;
const text = (words: string) => ({
	base64: Buffer.from(words).toString('base64'),
});
const folder = `/Corsair live test/${Date.now()}`;

(key ? it : it.skip)(
	'keeps, replaces, moves and deletes a real file',
	async () => {
		const path = `${folder}/note é.txt`;
		const made = await api.files.upload({ path, file: text('one') });
		expect(made).toMatchObject({ path, name: 'note é.txt', size_bytes: 3 });
		expect(made.mime_type).toBe('text/plain');
		await expect(
			api.files.upload({ path, file: text('two') }),
		).rejects.toMatchObject({ status: 409 });
		expect(
			await api.files.replace({ path, file: text('three') }),
		).toMatchObject({ id: made.id, replaced: true });
		const new_path = `${folder}/moved/note é.md`;
		await api.files.move({ file_id: made.id, new_path });
		expect(await api.files.download({ file_id: made.id })).toMatchObject({
			text: 'three',
			filename: 'note é.md',
		});
		const { data } = await api.files.list({ path: folder });
		expect(data.map((file) => file.path)).toEqual([new_path]);
		await expect(
			api.files.delete({ file_id: made.id, path }),
		).rejects.toMatchObject({ status: 409 });
		await api.files.delete({ file_id: made.id, path: new_path });
		await expect(api.files.get({ file_id: made.id })).rejects.toMatchObject({
			status: 404,
		});
	},
	60_000,
);

(paid ? it : it.skip)(
	'searches papers, asks about a file and follows up',
	async () => {
		const found = await api.papers.search({
			query: 'effects of blue light on plant growth',
			filters: { year: { gte: 2020 }, is_open_access: true },
			page_size: 5,
		});
		expect(found.data).toHaveLength(5);

		const path = `${folder}/blue light.txt`;
		const file = await api.files.upload({
			path,
			file: text('In our trial, 12 of 40 plants grew faster with blue light.'),
		});
		const task = await api.tasks.create({
			input: { query: 'What share of the plants grew faster? One sentence.' },
			sources: [{ type: 'files', ids: [file.id] }],
		});
		const ended = async () => {
			let last: number | undefined;
			for (let i = 0; i < 8; i++) {
				const seen = await api.tasks.listEvents({
					task_id: task.id,
					last_event_id: last,
					wait_seconds: 15,
				});
				if (seen.finished) return;
				last = seen.last_event_id;
			}
			throw new Error('The task took more than two minutes.');
		};
		await ended();
		const answered = await api.tasks.get({ task_id: task.id });
		expect(answered.status).toBe('completed');
		expect(answered.runs.data[0]?.output?.text).toContain('30');

		await api.tasks.followUp({
			task_id: task.id,
			input: { query: 'Now write a long history of plant lamps.' },
		});
		expect(await api.tasks.stop({ task_id: task.id })).toMatchObject({
			status: 'cancelled',
		});
	},
	180_000,
);

// Leaves nothing behind, also when a test stopped half way.
afterAll(async () => {
	if (!key) return;
	const { data } = await api.files
		.list({ path: folder })
		.catch(() => ({ data: [] }));
	for (const { id, path } of data)
		await api.files.delete({ file_id: id, path });
});
