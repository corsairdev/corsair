// Generated from Linode's OpenAPI spec (https://raw.githubusercontent.com/linode/linode-api-openapi/main/openapi.json,
// fetched 2026-12-11); linode-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type LinodeJsonValue =
	| null
	| boolean
	| number
	| string
	| LinodeJsonValue[]
	| { [key: string]: LinodeJsonValue | undefined };

export const LINODE_OPERATION_IDS = [
	'disks.get',
	'disks.list',
	'events.get',
	'events.list',
	'images.get',
	'images.list',
	'instances.delete',
	'instances.get',
	'instances.list',
	'instances.listVolumes',
	'instances.rename',
	'plans.get',
	'plans.list',
	'regions.get',
	'regions.list',
	'tags.delete',
	'tags.list',
	'volumes.attach',
	'volumes.delete',
	'volumes.detach',
	'volumes.get',
	'volumes.list',
	'volumes.rename',
	'volumes.resize',
] as const;

export type LinodeOperationId = (typeof LINODE_OPERATION_IDS)[number];

export type LinodeOperationInputs = {
	'disks.get': {
		/** ID of the Linode to look up. */
		linodeId: number;
		/** ID of the Disk to look up. */
		diskId: number;
	};
	'disks.list': {
		/** ID of the Linode to look up. */
		linodeId: number;
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'events.get': {
		/** The ID of the Event. */
		eventId: number;
	};
	'events.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'images.get': {
		/** The unique identifier assigned to the image after creation. */
		imageId: string;
	};
	'images.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'instances.delete': {
		/** ID of the Linode to look up. */
		linodeId: number;
	};
	'instances.get': {
		/** ID of the Linode to look up. */
		linodeId: number;
	};
	'instances.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'instances.listVolumes': {
		/** ID of the Linode to look up. */
		linodeId: number;
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'instances.rename': {
		/** ID of the Linode to look up. */
		linodeId: number;
		/** __Filterable__ Provides a name for the Linode. If not provided, the API generates one for it. A Linode label has some constraints: Provides a name for the Linode. If not provided, the API generates one for it. A Linode label has some constraints: - It needs to begin and end with an alphanumeric… */
		label: string;
	};
	'plans.get': {
		/** The unique `id` for the Linode type to look up. Run the [List types](https://techdocs.akamai.com/linode-api/reference/get-linode-types) operation to see each Linode type `class` available on your account, and store its associated `id`. */
		typeId: string;
	};
	'plans.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'regions.get': {
		/** The abbreviated value ("slug") for the applicable data center. Run the [List regions](https://techdocs.akamai.com/linode-api/reference/get-regions) operation to view the slug for each data center. */
		regionId: string;
	};
	'regions.list': Record<string, never>;
	'tags.delete': {
		/** The `label` of the tag to access. */
		tagLabel: string;
	};
	'tags.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'volumes.attach': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
		/** The unique identifier assigned to the Linode configuration where you want to include this volume. Run the [List configuration profiles](https://techdocs.akamai.com/linode-api/reference/get-linode-configs) operation and store the `id` for the target configuration. > 📘 > > - The configuration… */
		config_id?: number;
		/** The unique identifier assigned to the Linode where you want to attach the volume. Run the [List Linodes](https://techdocs.akamai.com/linode-api/reference/get-linode-instances) operation and store the `id` for the target Linode. */
		linode_id: number;
		/** If set to `false`, the volume won't be attached to the Linode configuration. In this case, more than eight volumes may be attached to a Linode if a Linode has 16GB of RAM or more. The number of volumes you can attach is equal to the number of GB of RAM that the Linode has, up to a maximum of 64.… */
		persist_across_boots?: boolean;
	};
	'volumes.delete': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
	};
	'volumes.detach': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
	};
	'volumes.get': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
	};
	'volumes.list': {
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		page_size?: number;
	};
	'volumes.rename': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
		/** The name of the volume. A `label` can be up to 32 characters long and contain alphanumeric characters, dashes, and underscores. This value is also used in the volume's `filesystem_path`. */
		label: string;
	};
	'volumes.resize': {
		/** The unique identifier for the target volume. Run the [List volumes](https://techdocs.akamai.com/linode-api/reference/get-volumes) operation and store the `id` for the target volume as your `volumeId`. */
		volumeId: number;
		/** __Filterable__ The volume's size, in gigabytes. */
		size: number;
	};
};

type LinodeProviderOutputs = {
	'disks.get': {
		id?: number | null;
		size?: number | null;
		label?: string | null;
		status?: string | null;
		filesystem?: string | null;
		created?: string | null;
		updated?: string | null;
	};
	'disks.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			id?: number | null;
			size?: number | null;
			label?: string | null;
			status?: string | null;
			filesystem?: string | null;
			created?: string | null;
			updated?: string | null;
		}> | null;
	};
	'events.get': {
		action?: string | null;
		created?: string | null;
		status?: string | null;
		time_remaining?: string | null;
		id?: number | null;
		percent_complete?: number | null;
		entity?: {
			id?: (number | string) | null;
			type?: string | null;
			label?: string | null;
		} | null;
		secondary_entity?: {
			id?: string | null;
			type?: string | null;
			label?: string | null;
		} | null;
	};
	'events.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			action?: string | null;
			created?: string | null;
			status?: string | null;
			time_remaining?: string | null;
			id?: number | null;
			percent_complete?: number | null;
			entity?: {
				id?: (number | string) | null;
				type?: string | null;
				label?: string | null;
			} | null;
			secondary_entity?: {
				id?: string | null;
				type?: string | null;
				label?: string | null;
			} | null;
		}> | null;
	};
	'images.get': {
		id?: string | null;
		label?: string | null;
		description?: string | null;
		type?: string | null;
		vendor?: string | null;
		status?: string | null;
		created?: string | null;
		updated?: string | null;
		eol?: string | null;
		expiry?: string | null;
		size?: number | null;
		total_size?: number | null;
		is_public?: boolean | null;
		is_shared?: (boolean | string) | null;
		deprecated?: boolean | null;
		tags?: Array<string> | null;
		capabilities?: Array<string> | null;
	};
	'images.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			id?: string | null;
			label?: string | null;
			description?: string | null;
			type?: string | null;
			vendor?: string | null;
			status?: string | null;
			created?: string | null;
			updated?: string | null;
			eol?: string | null;
			expiry?: string | null;
			size?: number | null;
			total_size?: number | null;
			is_public?: boolean | null;
			is_shared?: (boolean | string) | null;
			deprecated?: boolean | null;
			tags?: Array<string> | null;
			capabilities?: Array<string> | null;
		}> | null;
	};
	'instances.delete': Record<string, LinodeJsonValue>;
	'instances.get': {
		label?: string | null;
		status?: string | null;
		type?: string | null;
		region?: string | null;
		image?: string | null;
		created?: string | null;
		updated?: string | null;
		hypervisor?: string | null;
		interface_generation?: string | null;
		site_type?: string | null;
		disk_encryption?: string | null;
		id?: number | null;
		lke_cluster_id?: number | null;
		tags?: Array<string> | null;
		specs?: {
			disk?: number | null;
			memory?: number | null;
			vcpus?: number | null;
			transfer?: number | null;
		} | null;
		has_user_data?: boolean | null;
	};
	'instances.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			label?: string | null;
			status?: string | null;
			type?: string | null;
			region?: string | null;
			image?: string | null;
			created?: string | null;
			updated?: string | null;
			hypervisor?: string | null;
			interface_generation?: string | null;
			site_type?: string | null;
			disk_encryption?: string | null;
			id?: number | null;
			lke_cluster_id?: number | null;
			tags?: Array<string> | null;
			specs?: {
				disk?: number | null;
				memory?: number | null;
				vcpus?: number | null;
				transfer?: number | null;
			} | null;
			has_user_data?: boolean | null;
		}> | null;
	};
	'instances.listVolumes': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			label?: string | null;
			status?: string | null;
			region?: string | null;
			created?: string | null;
			updated?: string | null;
			encryption?: string | null;
			id?: number | null;
			size?: number | null;
			linode_id?: number | null;
			tags?: Array<string> | null;
		}> | null;
	};
	'instances.rename': {
		label?: string | null;
		status?: string | null;
		type?: string | null;
		region?: string | null;
		image?: string | null;
		created?: string | null;
		updated?: string | null;
		hypervisor?: string | null;
		interface_generation?: string | null;
		site_type?: string | null;
		disk_encryption?: string | null;
		id?: number | null;
		lke_cluster_id?: number | null;
		tags?: Array<string> | null;
		specs?: {
			disk?: number | null;
			memory?: number | null;
			vcpus?: number | null;
			transfer?: number | null;
		} | null;
		has_user_data?: boolean | null;
	};
	'plans.get': {
		id?: string | null;
		label?: string | null;
		class?: string | null;
		disk?: number | null;
		memory?: number | null;
		transfer?: number | null;
		vcpus?: number | null;
		network_out?: number | null;
		price?: {
			hourly?: number | null;
			monthly?: number | null;
		} | null;
	};
	'plans.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			id?: string | null;
			label?: string | null;
			class?: string | null;
			disk?: number | null;
			memory?: number | null;
			transfer?: number | null;
			vcpus?: number | null;
			network_out?: number | null;
			price?: {
				hourly?: number | null;
				monthly?: number | null;
			} | null;
		}> | null;
	};
	'regions.get': {
		id?: string | null;
		label?: string | null;
		country?: string | null;
		status?: string | null;
		site_type?: string | null;
		capabilities?: Array<string> | null;
		resolvers?: {
			ipv4?: string | null;
			ipv6?: string | null;
		} | null;
	};
	'regions.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			id?: string | null;
			label?: string | null;
			country?: string | null;
			status?: string | null;
			site_type?: string | null;
			capabilities?: Array<string> | null;
			resolvers?: {
				ipv4?: string | null;
				ipv6?: string | null;
			} | null;
		}> | null;
	};
	'tags.delete': Record<string, LinodeJsonValue>;
	'tags.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			label?: string | null;
		}> | null;
	};
	'volumes.attach': {
		label?: string | null;
		status?: string | null;
		region?: string | null;
		created?: string | null;
		updated?: string | null;
		encryption?: string | null;
		id?: number | null;
		size?: number | null;
		linode_id?: number | null;
		tags?: Array<string> | null;
	};
	'volumes.delete': Record<string, LinodeJsonValue>;
	'volumes.detach': Record<string, LinodeJsonValue>;
	'volumes.get': {
		label?: string | null;
		status?: string | null;
		region?: string | null;
		created?: string | null;
		updated?: string | null;
		encryption?: string | null;
		id?: number | null;
		size?: number | null;
		linode_id?: number | null;
		tags?: Array<string> | null;
	};
	'volumes.list': {
		page?: number | null;
		pages?: number | null;
		results?: number | null;
		data?: Array<{
			label?: string | null;
			status?: string | null;
			region?: string | null;
			created?: string | null;
			updated?: string | null;
			encryption?: string | null;
			id?: number | null;
			size?: number | null;
			linode_id?: number | null;
			tags?: Array<string> | null;
		}> | null;
	};
	'volumes.rename': {
		label?: string | null;
		status?: string | null;
		region?: string | null;
		created?: string | null;
		updated?: string | null;
		encryption?: string | null;
		id?: number | null;
		size?: number | null;
		linode_id?: number | null;
		tags?: Array<string> | null;
	};
	'volumes.resize': Record<string, LinodeJsonValue>;
};

export type LinodeOperationOutputs = {
	[Id in keyof LinodeProviderOutputs]:
		| LinodeProviderOutputs[Id]
		| { ok: true; status: number };
};
