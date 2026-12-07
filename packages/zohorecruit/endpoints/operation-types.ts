// Generated from the Zoho Recruit API reference (https://www.zoho.com/recruit/developer-guide/apiv2/,
// fetched 2026-12-08); zohorecruit-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoRecruitJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoRecruitJsonValue[]
	| { [key: string]: ZohoRecruitJsonValue | undefined };

export const ZOHORECRUIT_OPERATION_IDS = [
	'attachments.delete',
	'attachments.download',
	'attachments.list',
	'attachments.upload',
	'customViews.get',
	'customViews.list',
	'fields.list',
	'modules.get',
	'noteTypes.list',
	'notes.create',
	'notes.delete',
	'notes.deleteMany',
	'notes.list',
	'notes.update',
	'notes.updateMany',
	'organizations.get',
	'profiles.get',
	'profiles.list',
	'records.create',
	'records.delete',
	'records.deleteMany',
	'records.get',
	'records.list',
	'records.listDeleted',
	'records.listRelated',
	'records.search',
	'records.update',
	'records.updateMany',
	'records.upsert',
	'relatedLists.list',
	'roles.get',
	'roles.list',
	'submissions.create',
	'tags.list',
	'users.list',
] as const;

export type ZohoRecruitOperationId = (typeof ZOHORECRUIT_OPERATION_IDS)[number];

export type ZohoRecruitOperationInputs = {
	'attachments.delete': {
		module_api_name: string;
		record_id: string;
		attachment_id: string;
	};
	'attachments.download': {
		module_api_name: string;
		record_id: string;
		attachment_id: string;
	};
	'attachments.list': {
		module_api_name: string;
		record_id: string;
		page?: number;
		per_page?: number;
	};
	'attachments.upload': {
		module_api_name: string;
		record_id: string;
		attachments_category?: string;
		attachments_category_id?: string;
		file?: FileInput;
		attachmentUrl?: string;
	};
	'customViews.get': {
		custom_view_id: string;
		module: string;
	};
	'customViews.list': {
		module: string;
	};
	'fields.list': {
		module: string;
	};
	'modules.get': {
		module_api_name: string;
	};
	'noteTypes.list': Record<string, never>;
	'notes.create': {
		data: Array<Record<string, ZohoRecruitJsonValue>>;
	};
	'notes.delete': {
		note_id: string;
	};
	'notes.deleteMany': {
		ids: string;
	};
	'notes.list': {
		page?: number;
		per_page?: number;
	};
	'notes.update': {
		note_id: string;
		data: Array<Record<string, ZohoRecruitJsonValue>>;
	};
	'notes.updateMany': {
		data: Array<Record<string, ZohoRecruitJsonValue>>;
	};
	'organizations.get': Record<string, never>;
	'profiles.get': {
		profile_id: string;
	};
	'profiles.list': Record<string, never>;
	'records.create': {
		module_api_name: string;
		data: Array<Record<string, ZohoRecruitJsonValue>>;
		trigger?: Array<'workflow' | 'approval' | 'blueprint'>;
		$state?: 'draft' | 'save';
	};
	'records.delete': {
		module_api_name: string;
		record_id: string;
	};
	'records.deleteMany': {
		module_api_name: string;
		ids: string;
	};
	'records.get': {
		module_api_name: string;
		record_id: string;
		fields?: string;
	};
	'records.list': {
		module_api_name: string;
		page?: number;
		per_page?: number;
		fields?: string;
		cvid?: string;
		sort_order?: 'asc' | 'desc';
		sort_by?: string;
	};
	'records.listDeleted': {
		module_api_name: string;
		page?: number;
		per_page?: number;
		type?: 'all' | 'recycle' | 'permanent';
	};
	'records.listRelated': {
		module_api_name: string;
		record_id: string;
		related_module: string;
		page?: number;
		per_page?: number;
		fields?: string;
	};
	'records.search': {
		module_api_name: string;
		page?: number;
		per_page?: number;
		criteria?: string;
		email?: string;
		phone?: string;
		word?: string;
	};
	'records.update': {
		module_api_name: string;
		record_id: string;
		data: Array<Record<string, ZohoRecruitJsonValue>>;
		trigger?: Array<'workflow' | 'approval' | 'blueprint'>;
	};
	'records.updateMany': {
		module_api_name: string;
		data: Array<Record<string, ZohoRecruitJsonValue>>;
		trigger?: Array<'workflow' | 'approval' | 'blueprint'>;
	};
	'records.upsert': {
		module_api_name: string;
		data: Array<Record<string, ZohoRecruitJsonValue>>;
		duplicate_check_fields?: Array<string>;
		trigger?: Array<'workflow' | 'approval' | 'blueprint'>;
	};
	'relatedLists.list': {
		module: string;
	};
	'roles.get': {
		role_id: string;
	};
	'roles.list': Record<string, never>;
	'submissions.create': {
		data: Array<Record<string, ZohoRecruitJsonValue>>;
	};
	'tags.list': {
		module: string;
	};
	'users.list': {
		page?: number;
		per_page?: number;
		type?:
			| 'AllUsers'
			| 'ActiveUsers'
			| 'DeactiveUsers'
			| 'ConfirmedUsers'
			| 'NotConfirmedUsers'
			| 'DeletedUsers'
			| 'ActiveConfirmedUsers'
			| 'AdminUsers'
			| 'ActiveConfirmedAdmins'
			| 'CurrentUser';
	};
};

export type ZohoRecruitOperationOutputs = {
	'attachments.delete': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'attachments.download': FileOutput;
	'attachments.list':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'attachments.upload': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'customViews.get':
		| {
				custom_views?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'customViews.list':
		| {
				custom_views?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'fields.list':
		| {
				fields?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'modules.get':
		| {
				modules?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'noteTypes.list':
		| {
				note_types?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'notes.create': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'notes.delete': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'notes.deleteMany': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'notes.list':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'notes.update': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'notes.updateMany': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'organizations.get':
		| {
				org?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'profiles.get':
		| {
				profiles?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'profiles.list':
		| {
				profiles?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.create': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'records.delete': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'records.deleteMany': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'records.get':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.list':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.listDeleted':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.listRelated':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.search':
		| {
				data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'records.update': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'records.updateMany': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'records.upsert': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'relatedLists.list':
		| {
				related_lists?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get':
		| {
				roles?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'roles.list':
		| {
				roles?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'submissions.create': {
		data?: Array<Record<string, ZohoRecruitJsonValue>> | null;
		info?: {
			page?: number | null;
			per_page?: number | null;
			count?: number | null;
			more_records?: boolean | null;
		} | null;
	};
	'tags.list':
		| {
				tags?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
	'users.list':
		| {
				users?: Array<Record<string, ZohoRecruitJsonValue>> | null;
				info?: {
					page?: number | null;
					per_page?: number | null;
					count?: number | null;
					more_records?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoRecruit accepted the call; it answered with no body. */ success: true;
		  };
};
