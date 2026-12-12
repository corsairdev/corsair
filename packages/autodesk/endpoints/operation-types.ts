// Generated from Autodesk's OpenAPI spec (https://raw.githubusercontent.com/autodesk-platform-services/aps-sdk-openapi/main/datamanagement/datamanagement.yaml,
// fetched 2026-12-11); autodesk-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type AutodeskJsonValue =
	| null
	| boolean
	| number
	| string
	| AutodeskJsonValue[]
	| { [key: string]: AutodeskJsonValue | undefined };

export const AUTODESK_OPERATION_IDS = [
	'folders.create',
	'folders.get',
	'folders.getParent',
	'folders.listContents',
	'folders.listTopLevel',
	'folders.rename',
	'folders.searchContents',
	'hubs.get',
	'hubs.list',
	'items.get',
	'items.getParent',
	'items.rename',
	'projects.get',
	'projects.getHub',
	'projects.list',
	'versions.get',
	'versions.getItem',
	'versions.getTip',
	'versions.list',
] as const;

export type AutodeskOperationId = (typeof AUTODESK_OPERATION_IDS)[number];

export type AutodeskOperationInputs = {
	'folders.create': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		jsonapi: {
			version: '1.0';
		};
		data: {
			type: 'folders';
			attributes: {
				/** The name of the new folder (1-255 characters). Avoid using the following reserved characters in the name: ``<``, ``>``, ``:``, ``"``, ``/``, ``\``, ``|``, ``?``, ``*``, `, ``\n``, ``\r``, ``\t``, ``\0``, ``\f``, ``¢``, ``™``, ``$``, ``®``. If you assign the name of a deleted folder to this… */
				name: string;
				extension: {
					/** The type of the extension. For BIM 360 Docs folders, use ``folders:autodesk.bim360:Folder``. For all other services, use ``folders:autodesk.core:Folder``. */
					type: string;
					/** The version of the type. The current version is ``1.0``. */
					version: string;
				};
			};
			relationships: {
				parent: {
					data: {
						/** The type of the resource. Possible values are ``folders``. */
						type: 'folders';
						/** The URN of the parent folder. For information on how to find the URN, see the initial steps of the [Download a File](/en/docs/data/v2/tutorials/download-file/) tutorial. Note that for BIM 360 Docs, new folders must be created within an existing folder (e.g., the Plans or Project Files folders),… */
						id: string;
					};
				};
			};
		};
	};
	'folders.get': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of a folder. */
		folder_id: string;
	};
	'folders.getParent': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of a folder. */
		folder_id: string;
	};
	'folders.listContents': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of a folder. */
		folder_id: string;
		/** Specifies what page to return. Page numbers are 0-based (the first page is page 0). */
		pageNumber?: number;
		/** Specifies the maximum number of elements to return in the page. The default value is 200. The min value is 1. The max value is 200. */
		pageLimit?: number;
		/** ``true``: Response will contain items and folders that were deleted from BIM 360 Docs projects. ``false``: (Default): Response will not contain items and folders that were deleted from BIM 360 Docs projects. To return only items and folders that were deleted from BIM 360 Docs projects, see the… */
		includeHidden?: boolean;
	};
	'folders.listTopLevel': {
		/** The unique identifier of a hub. */
		hub_id: string;
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** Specifies whether deleted folders are excluded from the response for BIM 360 Docs and Forma Data Management projects, when user context is provided. - ``true``: Response excludes deleted folders. - ``false``: (Default) Response will not exclude deleted folders. */
		excludeDeleted?: boolean;
		/** Specifies whether only the Project Files folder and its subfolders are returned for BIM 360 Docs and Forma Data Management projects, when user context is provided. - ``true``: Response will be restricted to folder and subfolders containing project files. - ``false``: (Default) Response will… */
		projectFilesOnly?: boolean;
	};
	'folders.rename': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of a folder. */
		folder_id: string;
		jsonapi: {
			version: '1.0';
		};
		data: {
			type: 'folders';
			/** The URN of the folder. For information on how to find the URN, see the initial steps of the [Download a File](/en/docs/data/v2/tutorials/download-file/) tutorial. Note that this should NOT be URL-encoded. */
			id: string;
			attributes: {
				/** The new folder name (1-255 characters). Avoid using the following reserved characters in the name: ``<``, ``>``, ``:``, ``"``, ``/``, ``\``, ``|``, ``?``, ``*``, `, ``\n``, ``\r``, ``\t``, ``\0``, ``\f``, ``¢``, ``™``, ``$``, ``®``. When a deleted folder is restored, it keeps its original name.… */
				name: string;
			};
		};
	};
	'folders.searchContents': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of a folder. */
		folder_id: string;
		/** Specifies what page to return. Page numbers are 0-based (the first page is page 0). */
		pageNumber?: number;
	};
	'hubs.get': {
		/** The unique identifier of a hub. */
		hub_id: string;
	};
	'hubs.list': Record<string, never>;
	'items.get': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of an item. */
		item_id: string;
		/** Specify whether to return ``pathInProject`` attribute in response for BIM 360 Docs projects. ``pathInProject`` is the relative path of the item starting from project’s root folder. - ``true``: Response will include the ``pathInProject`` attribute for BIM 360 Docs projects. - ``false``: (Default)… */
		includePathInProject?: boolean;
	};
	'items.getParent': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of an item. */
		item_id: string;
	};
	'items.rename': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of an item. */
		item_id: string;
		jsonapi: {
			version: '1.0';
		};
		data: {
			type: 'items';
			/** The ID of the item to be patched. */
			id: string;
			attributes: {
				/** A human friendly name to identify an item. **Note:** For BIM 360 projects this attribute is reserved for future releases and should not be used. For such items use a version's ``attributes.name`` as the item's name. */
				displayName: string;
			};
		};
	};
	'projects.get': {
		/** The unique identifier of a hub. */
		hub_id: string;
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
	};
	'projects.getHub': {
		/** The unique identifier of a hub. */
		hub_id: string;
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
	};
	'projects.list': {
		/** The unique identifier of a hub. */
		hub_id: string;
		/** Specifies what page to return. Page numbers are 0-based (the first page is page 0). */
		pageNumber?: number;
		/** Specifies the maximum number of elements to return in the page. The default value is 200. The min value is 1. The max value is 200. */
		pageLimit?: number;
	};
	'versions.get': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** Pass the raw version URN, including its ?version= suffix. The plugin encodes it for the path. */
		version_id: string;
	};
	'versions.getItem': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** Pass the raw version URN, including its ?version= suffix. The plugin encodes it for the path. */
		version_id: string;
	};
	'versions.getTip': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of an item. */
		item_id: string;
	};
	'versions.list': {
		/** The unique identifier of a project. For BIM 360 or Forma Project IDs, prefix them with ``b.`` to convert them to a Data Management Project ID. For example, a BIM 360 or Forma Project ID of ``c8b0c73d-3ae9`` translates to a Data Management Project ID of ``b.c8b0c73d-3ae9``. */
		project_id: string;
		/** The unique identifier of an item. */
		item_id: string;
		/** Specifies what page to return. Page numbers are 0-based (the first page is page 0). */
		pageNumber?: number;
		/** Specifies the maximum number of elements to return in the page. The default value is 200. The min value is 1. The max value is 200. */
		pageLimit?: number;
	};
};

type AutodeskProviderOutputs = {
	'folders.create': {
		data?: {
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'folders.get': {
		data?: {
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'folders.getParent': {
		data?: {
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'folders.listContents': {
		/** The properties of an item or folder, as the case may be. */
		data?: Array<
			| {
					/** The type of the resource. Possible values are ``folders``. */
					type?: string | null;
					/** The unique identifier of the folder. */
					id?: string | null;
					attributes?: {
						/** The name of the folder. */
						name?: string | null;
						/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
						displayName?: string | null;
						/** The number of objects inside the folder. */
						objectCount?: number | null;
						/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
						createTime?: string | null;
						/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
						lastModifiedTime?: string | null;
						/** The date and time the folder or any of its children were last updated. */
						lastModifiedTimeRollup?: string | null;
						/** The folder’s current visibility state. */
						hidden?: boolean | null;
					} | null;
					relationships?: {
						parent?: {
							data?: {
								/** The URN of the resource. */
								id?: string | null;
								/** The type of the resource. */
								type?: string | null;
							} | null;
						} | null;
					} | null;
			  }
			| {
					/** The type of the resource. Possible values are ``items``. */
					type?: string | null;
					/** The unique identifier of the item. */
					id?: string | null;
					attributes?: {
						/** A human friendly name to identify the item. Note that for BIM 360 projects, this attribute is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
						displayName?: string | null;
						/** The time that the resource was created at. */
						createTime?: string | null;
						/** The time that the version was last modified. */
						lastModifiedTime?: string | null;
						/** The date and time the item or any of its child versions were last updated. */
						lastModifiedTimeRollup?: string | null;
						/** ``true``: The file has been deleted. ``false``: The file has not been deleted. */
						hidden?: boolean | null;
						/** ``true``: The file is locked. ``false`` The file is not locked. **Note:** You can lock BIM 360 Project Files folder files and A360 files, but you cannot lock BIM 360 Plans Folder files. */
						reserved?: boolean | null;
						/** The time the item was reserved in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
						reservedTime?: string | null;
						/** The relative path of the item starting from project’s root folder. */
						pathInProject?: string | null;
					} | null;
					relationships?: {
						parent?: {
							data?: {
								/** The URN of the resource. */
								id?: string | null;
								/** The type of the resource. */
								type?: string | null;
							} | null;
						} | null;
						tip?: {
							data?: {
								/** The URN of the resource. */
								id?: string | null;
								/** The type of the resource. */
								type?: string | null;
							} | null;
						} | null;
					} | null;
			  }
		> | null;
		links?: {
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'folders.listTopLevel': {
		/** Array of objects where each object represents a top-level folder. */
		data?: Array<{
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		}> | null;
	};
	'folders.rename': {
		data?: {
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'folders.searchContents': {
		/** The object containing information on this resource. */
		data?: Array<{
			/** The type of the resource. Possible values are ``versions``. */
			type?: string | null;
			/** URN of the version object. */
			id?: string | null;
			attributes?: {
				/** The file name to be used when synced to local disk. */
				name?: string | null;
				/** A human friendly name to identify the version. Note that for BIM 360 projects, this field is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The MIME type of the content of the version. */
				mimeType?: string | null;
				/** Version number of this versioned file. */
				versionNumber?: number | null;
				/** File type, only present if this version represents a file. */
				fileType?: string | null;
				/** File size in bytes, only present if this version represents a file. */
				storageSize?: number | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
			} | null;
			relationships?: {
				item?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'hubs.get': {
		data?: {
			/** The type of the resource. Possible values are ``hubs``. */
			type?: string | null;
			/** The hub ID, which uniquely identifies the hub. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the hub. */
				name?: string | null;
				extension?: {
					/** The Type ID of the schema that defines the structure of the ``extension.data`` object. */
					type?: string | null;
					/** The version of the schema that applies to the ``extension.data`` object. */
					version?: string | null;
				} | null;
				/** Specifies where the hub is stored. Possible values are: - ``US`` - Data center for the US region. - ``EMEA`` - Data center for the European Union, Middle East, and Africa regions. - ``AUS`` - Data center for the Australia region. - ``CAN`` - Data center for the Canada region. - ``DEU`` - Data… */
				region?: string | null;
			} | null;
		} | null;
	};
	'hubs.list': {
		/** An array of objects where each object represents a hub. */
		data?: Array<{
			/** The type of the resource. Possible values are ``hubs``. */
			type?: string | null;
			/** The hub ID, which uniquely identifies the hub. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the hub. */
				name?: string | null;
				extension?: {
					/** The Type ID of the schema that defines the structure of the ``extension.data`` object. */
					type?: string | null;
					/** The version of the schema that applies to the ``extension.data`` object. */
					version?: string | null;
				} | null;
				/** Specifies where the hub is stored. Possible values are: - ``US`` - Data center for the US region. - ``EMEA`` - Data center for the European Union, Middle East, and Africa regions. - ``AUS`` - Data center for the Australia region. - ``CAN`` - Data center for the Canada region. - ``DEU`` - Data… */
				region?: string | null;
			} | null;
		}> | null;
	};
	'items.get': {
		data?: {
			/** The type of the resource. Possible values are ``items``. */
			type?: string | null;
			/** The unique identifier of the item. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the item. Note that for BIM 360 projects, this attribute is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
				/** The date and time the item or any of its child versions were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** ``true``: The file has been deleted. ``false``: The file has not been deleted. */
				hidden?: boolean | null;
				/** ``true``: The file is locked. ``false`` The file is not locked. **Note:** You can lock BIM 360 Project Files folder files and A360 files, but you cannot lock BIM 360 Plans Folder files. */
				reserved?: boolean | null;
				/** The time the item was reserved in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				reservedTime?: string | null;
				/** The relative path of the item starting from project’s root folder. */
				pathInProject?: string | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
				tip?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'items.getParent': {
		data?: {
			/** The type of the resource. Possible values are ``folders``. */
			type?: string | null;
			/** The unique identifier of the folder. */
			id?: string | null;
			attributes?: {
				/** The name of the folder. */
				name?: string | null;
				/** Reserved for future Use. Do not use. Use ``attributes.name`` for the folder name. */
				displayName?: string | null;
				/** The number of objects inside the folder. */
				objectCount?: number | null;
				/** The time the folder was created, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				createTime?: string | null;
				/** The last time the folder was modified, in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				lastModifiedTime?: string | null;
				/** The date and time the folder or any of its children were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** The folder’s current visibility state. */
				hidden?: boolean | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'items.rename': {
		data?: {
			/** The type of the resource. Possible values are ``items``. */
			type?: string | null;
			/** The unique identifier of the item. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the item. Note that for BIM 360 projects, this attribute is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
				/** The date and time the item or any of its child versions were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** ``true``: The file has been deleted. ``false``: The file has not been deleted. */
				hidden?: boolean | null;
				/** ``true``: The file is locked. ``false`` The file is not locked. **Note:** You can lock BIM 360 Project Files folder files and A360 files, but you cannot lock BIM 360 Plans Folder files. */
				reserved?: boolean | null;
				/** The time the item was reserved in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				reservedTime?: string | null;
				/** The relative path of the item starting from project’s root folder. */
				pathInProject?: string | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
				tip?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'projects.get': {
		data?: {
			/** The type of the resource. Possible values are ``projects``. */
			type?: string | null;
			/** The ID that uniquely identifies the project. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the project. */
				name?: string | null;
				extension?: {
					/** The Type ID of the schema that defines the structure of the ``extension.data`` object. */
					type?: string | null;
					/** The version of the schema that applies to the ``extension.data`` object. */
					version?: string | null;
				} | null;
			} | null;
			relationships?: {
				hub?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
				rootFolder?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'projects.getHub': {
		data?: {
			/** The type of the resource. Possible values are ``hubs``. */
			type?: string | null;
			/** The hub ID, which uniquely identifies the hub. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the hub. */
				name?: string | null;
				extension?: {
					/** The Type ID of the schema that defines the structure of the ``extension.data`` object. */
					type?: string | null;
					/** The version of the schema that applies to the ``extension.data`` object. */
					version?: string | null;
				} | null;
				/** Specifies where the hub is stored. Possible values are: - ``US`` - Data center for the US region. - ``EMEA`` - Data center for the European Union, Middle East, and Africa regions. - ``AUS`` - Data center for the Australia region. - ``CAN`` - Data center for the Canada region. - ``DEU`` - Data… */
				region?: string | null;
			} | null;
		} | null;
	};
	'projects.list': {
		/** An array of objects where each object represents a project. */
		data?: Array<{
			/** The type of the resource. Possible values are ``projects``. */
			type?: string | null;
			/** The ID that uniquely identifies the project. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the project. */
				name?: string | null;
				extension?: {
					/** The Type ID of the schema that defines the structure of the ``extension.data`` object. */
					type?: string | null;
					/** The version of the schema that applies to the ``extension.data`` object. */
					version?: string | null;
				} | null;
			} | null;
			relationships?: {
				hub?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
				rootFolder?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
	'versions.get': {
		data?: {
			/** The type of the resource. Possible values are ``versions``. */
			type?: string | null;
			/** URN of the version object. */
			id?: string | null;
			attributes?: {
				/** The file name to be used when synced to local disk. */
				name?: string | null;
				/** A human friendly name to identify the version. Note that for BIM 360 projects, this field is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The MIME type of the content of the version. */
				mimeType?: string | null;
				/** Version number of this versioned file. */
				versionNumber?: number | null;
				/** File type, only present if this version represents a file. */
				fileType?: string | null;
				/** File size in bytes, only present if this version represents a file. */
				storageSize?: number | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
			} | null;
			relationships?: {
				item?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'versions.getItem': {
		data?: {
			/** The type of the resource. Possible values are ``items``. */
			type?: string | null;
			/** The unique identifier of the item. */
			id?: string | null;
			attributes?: {
				/** A human friendly name to identify the item. Note that for BIM 360 projects, this attribute is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
				/** The date and time the item or any of its child versions were last updated. */
				lastModifiedTimeRollup?: string | null;
				/** ``true``: The file has been deleted. ``false``: The file has not been deleted. */
				hidden?: boolean | null;
				/** ``true``: The file is locked. ``false`` The file is not locked. **Note:** You can lock BIM 360 Project Files folder files and A360 files, but you cannot lock BIM 360 Plans Folder files. */
				reserved?: boolean | null;
				/** The time the item was reserved in the following format: ``YYYY-MM-DDThh:mm:ss.sz``. */
				reservedTime?: string | null;
				/** The relative path of the item starting from project’s root folder. */
				pathInProject?: string | null;
			} | null;
			relationships?: {
				parent?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
				tip?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'versions.getTip': {
		data?: {
			/** The type of the resource. Possible values are ``versions``. */
			type?: string | null;
			/** URN of the version object. */
			id?: string | null;
			attributes?: {
				/** The file name to be used when synced to local disk. */
				name?: string | null;
				/** A human friendly name to identify the version. Note that for BIM 360 projects, this field is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The MIME type of the content of the version. */
				mimeType?: string | null;
				/** Version number of this versioned file. */
				versionNumber?: number | null;
				/** File type, only present if this version represents a file. */
				fileType?: string | null;
				/** File size in bytes, only present if this version represents a file. */
				storageSize?: number | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
			} | null;
			relationships?: {
				item?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		} | null;
	};
	'versions.list': {
		/** An array of objects, where each object represents a version. */
		data?: Array<{
			/** The type of the resource. Possible values are ``versions``. */
			type?: string | null;
			/** URN of the version object. */
			id?: string | null;
			attributes?: {
				/** The file name to be used when synced to local disk. */
				name?: string | null;
				/** A human friendly name to identify the version. Note that for BIM 360 projects, this field is reserved for future releases and should not be used. Use a version's ``attributes.name`` for the file name. */
				displayName?: string | null;
				/** The MIME type of the content of the version. */
				mimeType?: string | null;
				/** Version number of this versioned file. */
				versionNumber?: number | null;
				/** File type, only present if this version represents a file. */
				fileType?: string | null;
				/** File size in bytes, only present if this version represents a file. */
				storageSize?: number | null;
				/** The time that the resource was created at. */
				createTime?: string | null;
				/** The time that the version was last modified. */
				lastModifiedTime?: string | null;
			} | null;
			relationships?: {
				item?: {
					data?: {
						/** The URN of the resource. */
						id?: string | null;
						/** The type of the resource. */
						type?: string | null;
					} | null;
				} | null;
			} | null;
		}> | null;
		links?: {
			next?: {
				href?: string | null;
			} | null;
		} | null;
	};
};

export type AutodeskOperationOutputs = {
	[Id in keyof AutodeskProviderOutputs]:
		| AutodeskProviderOutputs[Id]
		| { ok: true; status: number };
};
