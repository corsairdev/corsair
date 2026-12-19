import { z } from 'zod';

// Registry names and versions are single path segments, never URLs.
export const gemName = z
	.string()
	.min(1)
	.max(128)
	.regex(/^[A-Za-z0-9_.-]+$/)
	.regex(/[A-Za-z]/);
export const version = z
	.string()
	.max(255)
	.regex(/^\d+(?:\.[A-Za-z0-9]+)*(?:-[A-Za-z0-9.-]+)?$/);
const gem = z.strictObject({ name: gemName });
const owner = z.strictObject({
	handle: z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9_.-]*$/),
});
const page = z.int().positive().optional();
const lookup = z.strictObject({ query: z.string().trim().min(1).max(256) });
const release = gem.extend({
	version,
	platform: z
		.string()
		.regex(/^[A-Za-z0-9_.-]+$/)
		.optional(),
	ruby_abi: z.string().min(1).optional(),
});
const fullName = z.strictObject({
	full_name: z.string().regex(/^[a-zA-Z0-9_.-]+-[0-9][a-zA-Z0-9_.-]*$/),
});
const empty = z.strictObject({});
const subscription = z.strictObject({
	gem_name: z.union([gemName, z.literal('*')]),
	url: z
		.url({ protocol: /^https$/ })
		.max(255)
		.refine((value) => {
			try {
				const url = new URL(value);
				return !url.username && !url.password && !url.hash;
			} catch {
				return false;
			}
		}),
});
export const rubygemsEndpointInputSchemas = {
	'gems.get': gem,
	'gems.search': lookup.extend({ page }),
	'gems.autocomplete': lookup,
	'gems.reverseDependencies': gem.extend({
		only: z.enum(['runtime', 'development']).optional(),
	}),
	'gems.mine': empty,
	'versions.list': gem,
	'versions.latest': gem,
	'versions.get': release,
	'versions.contents': release,
	'versions.attestations': fullName,
	'versions.reverseDependencies': gem,
	'versions.timeframe': z
		.strictObject({
			from: z.iso.datetime({ offset: true }),
			to: z.iso.datetime({ offset: true }).optional(),
			page,
		})
		.refine(({ from, to }) => {
			const span = (to ? Date.parse(to) : Date.now()) - Date.parse(from);
			return span >= 0 && span <= 7 * 86400000;
		}),
	'downloads.total': empty,
	'downloads.version': fullName,
	'downloads.top': empty,
	'owners.list': gem,
	'owners.gems': owner,
	'profiles.get': owner,
	'activity.latest': empty,
	'activity.updated': empty,
	'subscriptions.list': empty,
	'subscriptions.create': subscription,
	'subscriptions.remove': subscription,
	'subscriptions.fire': subscription,
};

const text = z.string().nullish();
const count = z.int().nonnegative();
const metadata = z.record(z.string(), z.string().nullable()).nullish();
const dependencies = z.array(
	z.object({ name: z.string(), requirements: z.string().nullish() }),
);
const artifact = {
	authors: text,
	platform: text,
	ruby_abi: text,
	licenses: z.array(z.string().nullable()).nullish(),
	metadata,
	sha: text,
	spec_sha: text,
};
const gemDetails = z.object({
	name: z.string().min(1),
	version: z.string().min(1),
	...artifact,
	downloads: count.nullish(),
	version_created_at: text,
	version_downloads: count.nullish(),
	info: text,
	yanked: z.boolean().nullish(),
	project_uri: text,
	gem_uri: text,
	homepage_uri: text,
	wiki_uri: text,
	documentation_uri: text,
	mailing_list_uri: text,
	source_code_uri: text,
	bug_tracker_uri: text,
	changelog_uri: text,
	funding_uri: text,
	dependencies: z
		.object({ runtime: dependencies, development: dependencies })
		.nullish(),
});
const versionFields = {
	number: z.string().min(1),
	built_at: text,
	created_at: text,
	description: text,
	downloads_count: count.nullish(),
	summary: text,
	prerelease: z.boolean().nullish(),
	ruby_version: text,
	rubygems_version: text,
	requirements: z.array(z.string()).nullish(),
};
const versionInfo = z.object({ ...artifact, ...versionFields });
const releaseInfo = gemDetails.extend(versionFields);
const user = z.object({
	id: z.int().positive(),
	handle: z.string().min(1).nullable(),
	email: text,
});
const names = z.array(z.string().min(1));
const gems = z.array(gemDetails);
// RubyGems returns arbitrary gem-specific metadata under these keys.
const jsonObject = z.record(z.string(), z.unknown());
const hooks = z.record(
	z.string().min(1),
	z.array(z.object({ failure_count: count })),
);
export const rubygemsEndpointOutputSchemas = {
	'gems.get': gemDetails,
	'gems.search': gems,
	'gems.autocomplete': names,
	'gems.reverseDependencies': names,
	'gems.mine': gems,
	'versions.list': z.array(versionInfo),
	'versions.latest': z.object({ version: z.string().min(1) }),
	'versions.get': releaseInfo,
	'versions.contents': z.record(
		z.string(),
		z.object({ sha256: z.string().regex(/^[a-fA-F0-9]{64}$/) }),
	),
	'versions.attestations': z.array(
		z.object({
			mediaType: z.string().min(1),
			messageSignature: jsonObject.optional(),
			dsseEnvelope: jsonObject.optional(),
			verificationMaterial: jsonObject,
		}),
	),
	'versions.reverseDependencies': names,
	'versions.timeframe': z.array(releaseInfo),
	'downloads.total': z.object({ total: count }),
	'downloads.version': z.object({
		total_downloads: count,
		version_downloads: count,
	}),
	'downloads.top': z.object({
		gems: z.array(
			z.tuple([
				versionInfo.extend({
					full_name: z.string().min(1),
					size: count.nullish(),
				}),
				count,
			]),
		),
	}),
	'owners.list': z.array(user.extend({ role: text })),
	'owners.gems': gems,
	'profiles.get': user,
	'activity.latest': gems,
	'activity.updated': gems,
	'subscriptions.list': hooks,
	'subscriptions.create': z.object({ action: z.literal('created') }),
	'subscriptions.remove': z.object({ action: z.literal('removed') }),
	'subscriptions.fire': z.object({ action: z.literal('deployed') }),
};
