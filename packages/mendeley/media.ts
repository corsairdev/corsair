// Mendeley versions each resource through content negotiation. Upload types come from the file.
export const media: Record<string, { accept?: string; contentType?: string }> =
	{
		'profiles.me': {
			accept: 'application/vnd.mendeley-profiles.1+json',
		},
		'profiles.get': {
			accept: 'application/vnd.mendeley-profiles.1+json',
		},
		'documents.get': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'documents.list': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'documents.bibtex': {
			accept: 'application/x-bibtex',
		},
		'documents.listBibtex': {
			accept: 'application/x-bibtex',
		},
		'documents.create': {
			accept: 'application/vnd.mendeley-document.1+json',
			contentType: 'application/vnd.mendeley-document.1+json',
		},
		'documents.createShared': {
			accept: 'application/vnd.mendeley-document.1+json',
			contentType: 'application/vnd.mendeley-document.1+json',
		},
		'documents.update': {
			accept: 'application/vnd.mendeley-document.1+json',
			contentType: 'application/vnd.mendeley-document.1+json',
		},
		'documents.edit': {
			accept: 'application/vnd.mendeley-document.1+json',
			contentType: 'application/vnd.mendeley-document.1+json',
		},
		'documents.trash': {},
		'documents.delete': {},
		'documents.deleted': {
			accept: 'application/vnd.mendeley-deleted-document.1+json',
		},
		'trash.get': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'trash.list': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'trash.restore': {},
		'trash.delete': {},
		'catalog.lookup': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'catalog.get': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'catalog.search': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'catalog.advancedSearch': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'documents.search': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'documents.advancedSearch': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'catalog.match': {
			accept: 'application/vnd.mendeley-document-lookup.1+json',
		},
		'annotations.list': {
			accept: 'application/vnd.mendeley-annotation.1+json',
		},
		'annotations.get': {
			accept: 'application/vnd.mendeley-annotation.1+json',
		},
		'annotations.create': {
			accept: 'application/vnd.mendeley-annotation.1+json',
			contentType: 'application/vnd.mendeley-annotation.1+json',
		},
		'annotations.share': {
			accept: 'application/vnd.mendeley-annotation.1+json',
			contentType: 'application/vnd.mendeley-annotation.1+json',
		},
		'annotations.update': {
			accept: 'application/vnd.mendeley-annotation.1+json',
			contentType: 'application/vnd.mendeley-annotation.1+json',
		},
		'annotations.delete': {},
		'folders.list': {
			accept: 'application/vnd.mendeley-folder.1+json',
		},
		'folders.create': {
			accept: 'application/vnd.mendeley-folder.1+json',
			contentType: 'application/vnd.mendeley-folder.1+json',
		},
		'folders.createSubfolder': {
			accept: 'application/vnd.mendeley-folder.1+json',
			contentType: 'application/vnd.mendeley-folder.1+json',
		},
		'folders.createShared': {
			accept: 'application/vnd.mendeley-folder.1+json',
			contentType: 'application/vnd.mendeley-folder.1+json',
		},
		'folders.update': {
			contentType: 'application/vnd.mendeley-folder.1+json',
		},
		'folders.delete': {},
		'folders.documents': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'folders.addDocument': {
			contentType: 'application/vnd.mendeley-document.1+json',
		},
		'folders.removeDocument': {},
		'files.list': {
			accept: 'application/vnd.mendeley-file.1+json',
		},
		'documents.importFile': {
			accept: 'application/vnd.mendeley-document.1+json',
		},
		'files.uploadContent': {
			accept: 'application/vnd.mendeley-content-ticket.1+json',
		},
		'files.upload': {
			accept: 'application/vnd.mendeley-file.1+json',
		},
		'files.link': {
			accept: 'application/vnd.mendeley-file.1+json',
			contentType: 'application/vnd.mendeley-file-link.1+json',
		},
		'files.download': {},
		'files.delete': {},
		'groups.list': {
			accept: 'application/vnd.mendeley-group.1+json',
		},
		'groups.get': {
			accept: 'application/vnd.mendeley-group.1+json',
		},
		'groups.members': {
			accept: 'application/vnd.mendeley-membership.1+json',
		},
		'groups.listV2': {
			accept: 'application/vnd.mendeley-group-list+json',
		},
		'groups.create': {
			accept: 'application/vnd.mendeley-group+json',
			contentType: 'application/vnd.mendeley-group+json',
		},
		'groups.update': {
			accept: 'application/vnd.mendeley-group+json',
			contentType: 'application/vnd.mendeley-group+json',
		},
		'groups.delete': {},
		'groups.details': {
			accept: 'application/vnd.mendeley-group+json',
		},
		'groups.listMembers': {
			accept: 'application/vnd.mendeley-group-member-list+json',
		},
		'groups.removeMember': {},
		'groups.setRole': {
			accept: 'application/vnd.mendeley-group-membership+json',
			contentType: 'application/vnd.mendeley-group-membership+json',
		},
		'groups.invite': {
			accept: 'application/vnd.mendeley-group-invitation-response-list+json',
			contentType: 'application/vnd.mendeley-group-invitation+json',
		},
		'invitations.list': {
			accept: 'application/vnd.mendeley-group-invitation-list+json',
		},
		'invitations.mine': {
			accept: 'application/vnd.mendeley-group-invitation-list+json',
		},
		'invitations.accept': {},
		'invitations.decline': {},
		'invitations.revoke': {},
		'invitations.resend': {},
		'datasets.list': {
			accept: 'application/vnd.mendeley-public-dataset.1+json',
		},
		'datasets.get': {
			accept: 'application/vnd.mendeley-public-dataset.1+json',
		},
		'drafts.list': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
		},
		'drafts.get': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
		},
		'drafts.create': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
			contentType: 'application/vnd.mendeley-dataset-creation-request.1+json',
		},
		'drafts.update': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
			contentType: 'application/vnd.mendeley-dataset-patch.1+json',
		},
		'drafts.addFile': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
			contentType: 'application/vnd.mendeley-dataset-patch.1+json',
		},
		'drafts.publish': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
			contentType: 'application/vnd.mendeley-draft-dataset.1+json',
		},
		'drafts.delete': {},
		'reference.academicStatuses': {
			accept: 'application/vnd.academic_status.1+json',
		},
		'reference.disciplines': {
			accept: 'application/vnd.mendeley-discipline.1+json',
		},
		'reference.identifiers': {
			accept: 'application/vnd.mendeley-document-identifier.1+json',
		},
		'reference.subjectAreas': {
			accept: 'application/vnd.mendeley-subject-area.1+json',
		},
		'reference.roles': {
			accept: 'application/vnd.mendeley-user-role.1+json',
		},
		'institutions.trees': {
			accept: 'application/vnd.mendeley-institution.1+json',
		},
		'institutions.tree': {
			accept: 'application/vnd.mendeley-institution.1+json',
		},
		'institutions.list': {
			accept: 'application/vnd.mendeley-institution.1+json',
		},
		'institutions.get': {
			accept: 'application/vnd.mendeley-institution.1+json',
		},
		'locations.suggest': {
			accept: 'application/vnd.mendeley-location.1+json',
		},
		'locations.get': {
			accept: 'application/vnd.mendeley-location.1+json',
		},
		'datasets.downloadFile': {
			accept: 'application/vnd.mendeley-public-dataset.1+json',
		},
		'drafts.downloadFile': {
			accept: 'application/vnd.mendeley-draft-dataset.1+json',
		},
	};
