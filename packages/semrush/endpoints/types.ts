import { z } from 'zod';

const FORBIDDEN_PROJECT_NAME_CHARS_RE = /[~`!#%'^&*=[\]\\/{}|":<>?]/;

export const ProjectIdSchema = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/, 'project_id must be a positive integer'),
]);

export type ProjectId = z.infer<typeof ProjectIdSchema>;

export const ProjectScopeSchema = z.enum(['OWN', 'ALL', 'SHARED', 'CORPORATE']);

export type ProjectScope = z.infer<typeof ProjectScopeSchema>;

const ProjectNameSchema = z
	.string()
	.trim()
	.min(1, 'project_name must not be empty')
	.refine(
		(name) => !FORBIDDEN_PROJECT_NAME_CHARS_RE.test(name),
		'project_name cannot contain ~, `, !, #, %, \', ^, &, *, =, [, ], \\, /, {, }, |, ", :, <, >, or ?',
	);

const ProjectDomainSchema = z
	.string()
	.trim()
	.min(1, 'domain must not be empty')
	.refine(
		(domain) => !/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(domain),
		'domain must be provided without a protocol (e.g. example.com)',
	);

export const SemrushProjectPermissionsSchema = z.looseObject({
	read: z.boolean(),
	edit: z.boolean(),
	delete: z.boolean(),
	share: z.boolean(),
	downgraded: z.boolean(),
});

export type SemrushProjectPermissions = z.infer<
	typeof SemrushProjectPermissionsSchema
>;

export const SemrushProjectToolSchema = z.looseObject({
	name: z.string(),
});

export type SemrushProjectTool = z.infer<typeof SemrushProjectToolSchema>;

export const SemrushProjectSchema = z.looseObject({
	project_id: z.number().int(),
	project_name: z.string(),
	domain: z.string(),
	domain_unicode: z.string(),
	owner_id: z.number().int(),
	permissions: SemrushProjectPermissionsSchema,
	tools: z.array(SemrushProjectToolSchema),
});

export type SemrushProject = z.infer<typeof SemrushProjectSchema>;

export const SemrushResponseMetaSchema = z.looseObject({
	request_id: z.string(),
	status_code: z.number().int(),
	success: z.boolean(),
});

export type SemrushResponseMeta = z.infer<typeof SemrushResponseMetaSchema>;

export const SemrushProjectsListMetaSchema = SemrushResponseMetaSchema.extend({
	scope: ProjectScopeSchema,
	limit: z.number().int(),
	offset: z.number().int(),
	total_count: z.number().int(),
});

export type SemrushProjectsListMeta = z.infer<
	typeof SemrushProjectsListMetaSchema
>;

export const ProjectsListInputSchema = z.object({
	scope: ProjectScopeSchema.optional(),
	limit: z.number().int().min(1).max(1000).optional(),
	offset: z.number().int().min(0).optional(),
});

export type ProjectsListInput = z.infer<typeof ProjectsListInputSchema>;

export const ProjectsListOutputSchema = z.looseObject({
	meta: SemrushProjectsListMetaSchema,
	data: z.array(SemrushProjectSchema),
});

export type ProjectsListOutput = z.infer<typeof ProjectsListOutputSchema>;

export const ProjectsGetInputSchema = z.object({
	project_id: ProjectIdSchema,
});

export type ProjectsGetInput = z.infer<typeof ProjectsGetInputSchema>;

export const ProjectsGetOutputSchema = z.looseObject({
	meta: SemrushResponseMetaSchema,
	data: SemrushProjectSchema,
});

export type ProjectsGetOutput = z.infer<typeof ProjectsGetOutputSchema>;

export const ProjectsCreateInputSchema = z.object({
	domain: ProjectDomainSchema,
	project_name: ProjectNameSchema,
});

export type ProjectsCreateInput = z.infer<typeof ProjectsCreateInputSchema>;

export const ProjectsCreateOutputSchema = z.looseObject({
	meta: SemrushResponseMetaSchema,
	data: SemrushProjectSchema,
});

export type ProjectsCreateOutput = z.infer<typeof ProjectsCreateOutputSchema>;

export const ProjectsUpdateInputSchema = z.object({
	project_id: ProjectIdSchema,
	project_name: ProjectNameSchema.optional(),
});

export type ProjectsUpdateInput = z.infer<typeof ProjectsUpdateInputSchema>;

export const ProjectsUpdateOutputSchema = z.looseObject({
	meta: SemrushResponseMetaSchema,
	data: SemrushProjectSchema,
});

export type ProjectsUpdateOutput = z.infer<typeof ProjectsUpdateOutputSchema>;

export const ProjectsDeleteInputSchema = z.object({
	project_id: ProjectIdSchema,
});

export type ProjectsDeleteInput = z.infer<typeof ProjectsDeleteInputSchema>;

export const ProjectsDeleteOutputSchema = z.looseObject({
	meta: SemrushResponseMetaSchema,
	data: z.looseObject({
		project_id: z.number().int(),
	}),
});

export type ProjectsDeleteOutput = z.infer<typeof ProjectsDeleteOutputSchema>;

export const SemrushEndpointInputSchemas = {
	projectsList: ProjectsListInputSchema,
	projectsGet: ProjectsGetInputSchema,
	projectsCreate: ProjectsCreateInputSchema,
	projectsUpdate: ProjectsUpdateInputSchema,
	projectsDelete: ProjectsDeleteInputSchema,
} as const;

export const SemrushEndpointOutputSchemas = {
	projectsList: ProjectsListOutputSchema,
	projectsGet: ProjectsGetOutputSchema,
	projectsCreate: ProjectsCreateOutputSchema,
	projectsUpdate: ProjectsUpdateOutputSchema,
	projectsDelete: ProjectsDeleteOutputSchema,
} as const;

export type SemrushEndpointInputs = {
	[K in keyof typeof SemrushEndpointInputSchemas]: z.infer<
		(typeof SemrushEndpointInputSchemas)[K]
	>;
};

export type SemrushEndpointOutputs = {
	[K in keyof typeof SemrushEndpointOutputSchemas]: z.infer<
		(typeof SemrushEndpointOutputSchemas)[K]
	>;
};
