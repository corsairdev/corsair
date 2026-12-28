# @corsair-dev/onshape

CAD of Onshape: documents, versions, parts, assemblies, drawings, bills of materials, metadata, exports, comments and releases.

## Install

```bash
pnpm add @corsair-dev/onshape
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `onshape.api.account.get` | `read` | Read who this connection acts for. |
| `account.getSettings` | `onshape.api.account.getSettings` | `read` | Read the settings of the user, such as units and materials. |
| `aliases.get` | `onshape.api.aliases.get` | `read` | Read an alias with all its members. |
| `aliases.list` | `onshape.api.aliases.list` | `read` | List the aliases of an enterprise. An alias is a named list of users and teams. |
| `aliases.listMembers` | `onshape.api.aliases.listMembers` | `read` | Search the members of an alias. |
| `assemblies.addFeature` | `onshape.api.assemblies.addFeature` | `write` | Add a mate or another feature to an assembly. Only the code of a custom feature may come from another document here: the namespace of the feature names it. Parts of another document come in with assemblies.insertInstanceFromDocument. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. |
| `assemblies.create` | `onshape.api.assemblies.create` | `write` | Create an assembly as a new tab. |
| `assemblies.createBomTab` | `onshape.api.assemblies.createBomTab` | `write` | Get the bill of materials of an assembly as a tab. It is made when there is none. |
| `assemblies.deleteFeature` | `onshape.api.assemblies.deleteFeature` | `destructive` | Delete a mate or another feature of an assembly. |
| `assemblies.deleteInstance` | `onshape.api.assemblies.deleteInstance` | `destructive` | Delete an instance from an assembly, with the mates that hold it. |
| `assemblies.export` | `onshape.api.assemblies.export` | `write` | Start the export of an assembly to another format. elements.listFormats names the formats. Follow it with translations.get, then get the file with translations.download. |
| `assemblies.exportGltf` | `onshape.api.assemblies.exportGltf` | `write` | Start the export of an assembly as glTF. Follow it with translations.get, then get the file with translations.download. |
| `assemblies.exportObj` | `onshape.api.assemblies.exportObj` | `write` | Start the export of an assembly as OBJ. Follow it with translations.get, then get the file with translations.download. |
| `assemblies.exportStep` | `onshape.api.assemblies.exportStep` | `write` | Start the export of an assembly as STEP. Follow it with translations.get, then get the file with translations.download. |
| `assemblies.get` | `onshape.api.assemblies.get` | `read` | Read an assembly: its instances, its parts, where each is and how they are mated. In meters. |
| `assemblies.getBom` | `onshape.api.assemblies.getBom` | `read` | Read the bill of materials of an assembly. |
| `assemblies.getBoundingBoxes` | `onshape.api.assemblies.getBoundingBoxes` | `read` | Read the size of the box around an assembly. |
| `assemblies.getMassProperties` | `onshape.api.assemblies.getMassProperties` | `read` | Read the mass, the volume and the center of mass of an assembly. Its parts need a material. |
| `assemblies.getMateValues` | `onshape.api.assemblies.getMateValues` | `read` | Read how far each mate of an assembly is moved or turned. |
| `assemblies.getShadedViews` | `onshape.api.assemblies.getShadedViews` | `read` | Get a picture of an assembly from a side, as base64 PNG. |
| `assemblies.insertInstance` | `onshape.api.assemblies.insertInstance` | `write` | Insert a part, a sketch, a whole Part Studio or an assembly into an assembly. For something from another document or a released part by its revision use assemblies.insertInstanceFromDocument. |
| `assemblies.insertInstanceFromDocument` | `onshape.api.assemblies.insertInstanceFromDocument` | `destructive` | Insert a part, a sketch, a whole Part Studio or an assembly of another document into an assembly, or a released part by its part number and revision. Another document needs its version too. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `assemblies.insertInstances` | `onshape.api.assemblies.insertInstances` | `write` | Insert several instances of this document at once, each at its place. For another document or a released part by its revision use assemblies.insertInstancesFromDocument. |
| `assemblies.insertInstancesFromDocument` | `onshape.api.assemblies.insertInstancesFromDocument` | `destructive` | Insert several instances of other documents at once, or a released part by its part number and revision, each at its place. Another document needs its version too. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `assemblies.listDisplayStates` | `onshape.api.assemblies.listDisplayStates` | `read` | List the display states of an assembly. |
| `assemblies.listExplodedViews` | `onshape.api.assemblies.listExplodedViews` | `read` | List the exploded views of an assembly. |
| `assemblies.listFeatures` | `onshape.api.assemblies.listFeatures` | `read` | List the mates and other features of an assembly. |
| `assemblies.listFeatureSpecs` | `onshape.api.assemblies.listFeatureSpecs` | `read` | List which features an assembly can have, with their parameters. |
| `assemblies.listNamedPositions` | `onshape.api.assemblies.listNamedPositions` | `read` | List the named positions of an assembly. |
| `assemblies.listNamedViews` | `onshape.api.assemblies.listNamedViews` | `read` | List the named views of an assembly. |
| `assemblies.modify` | `onshape.api.assemblies.modify` | `write` | Move, suppress and unsuppress instances of an assembly in one change. |
| `assemblies.moveInstances` | `onshape.api.assemblies.moveInstances` | `write` | Move or turn instances of an assembly. Lengths are in meters. |
| `assemblies.setDesignators` | `onshape.api.assemblies.setDesignators` | `write` | Set the reference designators of instances, such as R1 for a resistor. |
| `assemblies.setMateValues` | `onshape.api.assemblies.setMateValues` | `write` | Move or turn parts along their mates. A value that a mate does not allow is ignored, so compare the reply with what you sent. |
| `assemblies.updateFeature` | `onshape.api.assemblies.updateFeature` | `write` | Replace a mate or another feature of an assembly. Read it first and send all of it. Only the code of a custom feature may come from another document here: the namespace of the feature names it. Parts of another document come in with assemblies.insertInstanceFromDocument. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. |
| `comments.attachImage` | `onshape.api.comments.attachImage` | `write` | Attach a JPEG, PNG or GIF to a comment. |
| `comments.create` | `onshape.api.comments.create` | `destructive` | Comment on a document or a tab, or answer a comment. The people you name or assign can be notified. |
| `comments.delete` | `onshape.api.comments.delete` | `destructive` | Delete a comment. |
| `comments.deleteAttachments` | `onshape.api.comments.deleteAttachments` | `destructive` | Delete all attachments of a comment. |
| `comments.downloadAttachment` | `onshape.api.comments.downloadAttachment` | `read` | Download the attachment of a comment. |
| `comments.get` | `onshape.api.comments.get` | `read` | Read a comment. |
| `comments.list` | `onshape.api.comments.list` | `read` | List the comments of a document. Resolved ones come too unless resolved is false. |
| `comments.reopen` | `onshape.api.comments.reopen` | `write` | Open a resolved comment again. |
| `comments.resolve` | `onshape.api.comments.resolve` | `write` | Mark a comment as resolved. |
| `comments.update` | `onshape.api.comments.update` | `write` | Change the text of a comment. |
| `companies.findDocuments` | `onshape.api.companies.findDocuments` | `read` | Find documents of a company by their exact name. For company admins. |
| `companies.get` | `onshape.api.companies.get` | `read` | Read a company. |
| `companies.list` | `onshape.api.companies.list` | `read` | List the companies, classrooms and enterprises of the user. |
| `companies.listUsers` | `onshape.api.companies.listUsers` | `read` | List the members of a company. |
| `documents.copy` | `onshape.api.documents.copy` | `write` | Copy a workspace into a new private document. The plugin then reads the copy, which is one more call, and says so when it is public all the same, as on the Free plan. |
| `documents.copyPublic` | `onshape.api.documents.copyPublic` | `destructive` | Copy a workspace into a new document that everyone can open. Everyone can copy it, and making it private later does not take those copies back. On the Free plan the terms give everyone the right to use, change and sell what is in it. |
| `documents.copyToFolder` | `onshape.api.documents.copyToFolder` | `destructive` | Copy a workspace into a new document in a folder or a project. Everyone who can open that folder or project can open the copy too. For a folder folders.getAccess lists them, with the ID of the folder. The plugin has no call for a project, so look in Onshape who is in it. The copy is not public. The plugin reads it afterwards, which is one more call, and says so when it is public all the same. |
| `documents.create` | `onshape.api.documents.create` | `write` | Create a private document. When Onshape makes it public all the same, as on the Free plan, the operation says so with its ID. |
| `documents.createInFolder` | `onshape.api.documents.createInFolder` | `destructive` | Create a document in a folder or a project. Everyone who can open that folder or project can open the document too. For a folder folders.getAccess lists them, with the ID of the folder. The plugin has no call for a project, so look in Onshape who is in it. It is not public, and when Onshape makes it public all the same, as on the Free plan, the operation says so with its ID. |
| `documents.createPublic` | `onshape.api.documents.createPublic` | `destructive` | Create a document that everyone on the internet can open. Everyone can copy it, and making it private later does not take those copies back. On the Free plan the terms give everyone the right to use, change and sell what is in it. |
| `documents.delete` | `onshape.api.documents.delete` | `destructive` | Move a document to the trash. A user can take it out again in Onshape for 30 days, or 90 on Enterprise. Then it is deleted for good. |
| `documents.deleteForever` | `onshape.api.documents.deleteForever` | `destructive` | Delete a document for good, with all its versions and parts. |
| `documents.get` | `onshape.api.documents.get` | `read` | Read a document. defaultWorkspace has the ID of its main workspace. |
| `documents.getAccess` | `onshape.api.documents.getAccess` | `read` | List who can open a document, and with which rights. |
| `documents.getPermissions` | `onshape.api.documents.getPermissions` | `read` | List what the user may do with a document. |
| `documents.list` | `onshape.api.documents.list` | `read` | List documents, or find them by a part of their name. 20 at a time. Filter 4 is for public documents, which Onshape does not allow to collect in bulk. |
| `documents.search` | `onshape.api.documents.search` | `read` | Search documents by name, 20 at a time. type is the kind of owner. Onshape does not allow collecting public documents in bulk. |
| `documents.setLinkAccess` | `onshape.api.documents.setLinkAccess` | `destructive` | Let everyone who has the link open a document without signing in, or stop that. |
| `documents.setPublic` | `onshape.api.documents.setPublic` | `destructive` | Make a document public for everyone, or private. The plugin reads it afterwards when it should be private, which is one more call, because Free accounts have only public ones. While it is public everyone can copy it, and making it private later does not take those copies back. On the Free plan the terms give everyone the right to use, change and sell what is in it. |
| `documents.share` | `onshape.api.documents.share` | `destructive` | Give people, a team or a company access to a document. They get an email with your message and a link. For a team or a company every member does, and someone without an account gets an invitation. |
| `documents.unshare` | `onshape.api.documents.unshare` | `destructive` | Take the access to a document away from a user, a team or a company. |
| `documents.update` | `onshape.api.documents.update` | `write` | Change the name, the description or the tags of a document. |
| `documents.updateNotes` | `onshape.api.documents.updateNotes` | `write` | Replace the notes of a document. |
| `drawings.create` | `onshape.api.drawings.create` | `write` | Create a drawing as a new tab, empty or of a part or an assembly of this document. For another document or a released part by its revision use drawings.createFromDocument. A template of another document brings its logo and title block along, for everyone who can open this one. |
| `drawings.createFromDocument` | `onshape.api.drawings.createFromDocument` | `destructive` | Create a drawing as a new tab, of a part or an assembly of another document, or of a released part by its part number and revision. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `drawings.export` | `onshape.api.drawings.export` | `write` | Start the export of a drawing to another format. drawings.listFormats names the formats. Follow it with translations.get, then get the file with translations.download. |
| `drawings.getModification` | `onshape.api.drawings.getModification` | `read` | See if a change of a drawing is done. DONE does not mean that each part of it worked: output has a status for each. |
| `drawings.getViewGeometry` | `onshape.api.drawings.getViewGeometry` | `read` | Read the lines of a view of a drawing. |
| `drawings.listFormats` | `onshape.api.drawings.listFormats` | `read` | List the formats a drawing can be exported to. |
| `drawings.listViews` | `onshape.api.drawings.listViews` | `read` | List the views of a drawing. |
| `drawings.modify` | `onshape.api.drawings.modify` | `write` | Add or change notes, dimensions and other annotations of a drawing. It runs for a while: follow it with drawings.getModification. |
| `elements.copy` | `onshape.api.elements.copy` | `write` | Copy a tab of this document into this workspace, from any of its workspaces. For a tab of another document use elements.copyFromDocument. |
| `elements.copyFromDocument` | `onshape.api.elements.copyFromDocument` | `destructive` | Copy a tab from another document into this workspace. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `elements.decodeConfiguration` | `onshape.api.elements.decodeConfiguration` | `read` | Read the values in a configuration text. |
| `elements.delete` | `onshape.api.elements.delete` | `destructive` | Delete a tab. The last tab of a document cannot be deleted. |
| `elements.encodeConfiguration` | `onshape.api.elements.encodeConfiguration` | `read` | Turn values of configuration inputs into the text that other operations take as configuration. |
| `elements.getConfiguration` | `onshape.api.elements.getConfiguration` | `read` | Read the configuration table of a Part Studio, an assembly or a Variable Studio. |
| `elements.getContents` | `onshape.api.elements.getContents` | `read` | List the tabs of a document with the folders they are in. |
| `elements.getUnits` | `onshape.api.elements.getUnits` | `read` | Read the units and the precision of a document. |
| `elements.list` | `onshape.api.elements.list` | `read` | List the tabs of a document: Part Studios, assemblies, drawings and files. |
| `elements.listFormats` | `onshape.api.elements.listFormats` | `read` | List the formats a tab can be exported to. |
| `elements.listInsertables` | `onshape.api.elements.listInsertables` | `read` | List what can be inserted into an assembly from a document. Set at least one include field. |
| `elements.listLatestInsertables` | `onshape.api.elements.listLatestInsertables` | `read` | List what can be inserted from the latest version of a document. Of released parts only the newest revision shows. |
| `elements.move` | `onshape.api.elements.move` | `destructive` | Move tabs to another document. They are then gone from this one, and what uses them refers to the other document. Everyone who can open the other document can see them there. Look into the other document before you delete anything here. |
| `elements.replaceConfiguration` | `onshape.api.elements.replaceConfiguration` | `destructive` | Replace the configuration table of a tab. Read it with elements.getConfiguration, change it and send all of it: inputs you leave out are gone. |
| `elements.updateReferences` | `onshape.api.elements.updateReferences` | `write` | Let a tab use other parts, or another version or tab of a document that it links to already. Everyone who can open this document can then see that content too. For another document, a part number or a revision use elements.updateReferencesToDocument. |
| `elements.updateReferencesToDocument` | `onshape.api.elements.updateReferencesToDocument` | `destructive` | Let a tab use another document in place of the one it links to, or a released part by its part number and revision. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `elements.updateToLatest` | `onshape.api.elements.updateToLatest` | `write` | Let tabs use the latest version of every document they link to. Everyone who can open this document can then see what is new in those. The reply lists the tabs that changed. |
| `exportRules.getOptions` | `onshape.api.exportRules.getOptions` | `read` | List the values that names of exported files can be made of. |
| `featureStudios.create` | `onshape.api.featureStudios.create` | `write` | Create a Feature Studio as a new tab. |
| `featureStudios.get` | `onshape.api.featureStudios.get` | `read` | Read the FeatureScript code of a Feature Studio. |
| `featureStudios.listFeatureSpecs` | `onshape.api.featureStudios.listFeatureSpecs` | `read` | List the features that a Feature Studio defines, with their parameters. |
| `featureStudios.replace` | `onshape.api.featureStudios.replace` | `destructive` | Replace all the code of a Feature Studio. |
| `files.download` | `onshape.api.files.download` | `read` | Download the file of a file tab. |
| `files.export` | `onshape.api.files.export` | `write` | Start the export of a file tab, such as a STEP file, to another format. elements.listFormats names the formats. Follow it with translations.get, then get the file with translations.download. |
| `files.replace` | `onshape.api.files.replace` | `destructive` | Replace the file of a file tab. What uses the tab gets the new file. |
| `files.setUnits` | `onshape.api.files.setUnits` | `write` | Change the units in which a file tab with a mesh is read. |
| `files.upload` | `onshape.api.files.upload` | `write` | Upload any file of up to 100 MB as a tab of a document, as it is. To make parts from a CAD file use translations.import. |
| `folders.getAccess` | `onshape.api.folders.getAccess` | `read` | List who can open a folder. |
| `folders.share` | `onshape.api.folders.share` | `destructive` | Give people, a team or a company access to a folder and all that is in it. They get an email with your message and a link. For a team or a company every member does, and someone without an account gets an invitation. |
| `folders.unshare` | `onshape.api.folders.unshare` | `destructive` | Take the access to a folder away from a user, a team or a company. |
| `items.create` | `onshape.api.items.create` | `write` | Create an item without geometry. It stays pending: items.setState shows it to the company. |
| `items.delete` | `onshape.api.items.delete` | `destructive` | Delete an item. Only a pending one can be deleted. |
| `items.get` | `onshape.api.items.get` | `read` | Read an item. |
| `items.list` | `onshape.api.items.list` | `read` | List the items of a company that have no geometry, such as paint or screws. |
| `items.setState` | `onshape.api.items.setState` | `destructive` | Make an item active, inactive or pending. An active one is there for everyone in the company at once, and it can not be deleted any more. |
| `items.update` | `onshape.api.items.update` | `write` | Change the name of an item. |
| `materials.list` | `onshape.api.materials.list` | `read` | List the materials of a material library. |
| `materials.replaceLibrary` | `onshape.api.materials.replaceLibrary` | `destructive` | Replace a material library with the materials in a CSV file. |
| `metadata.getDocument` | `onshape.api.metadata.getDocument` | `read` | Read the properties of a workspace or a version. |
| `metadata.getElement` | `onshape.api.metadata.getElement` | `read` | Read the properties of a tab, such as its name and part number. |
| `metadata.getPart` | `onshape.api.metadata.getPart` | `read` | Read the properties of a part, with the propertyId that metadata.updatePart needs. |
| `metadata.listElements` | `onshape.api.metadata.listElements` | `read` | Read the properties of all tabs of a document. |
| `metadata.listParts` | `onshape.api.metadata.listParts` | `read` | Read the properties of all parts of a tab. |
| `metadata.listProperties` | `onshape.api.metadata.listProperties` | `read` | List the properties that parts, assemblies or drawings of an account can have. |
| `metadata.updateDocument` | `onshape.api.metadata.updateDocument` | `write` | Change properties of a workspace or a version. Those you leave out stay. |
| `metadata.updateElement` | `onshape.api.metadata.updateElement` | `write` | Change properties of a tab, such as its name. Those you leave out stay. |
| `metadata.updatePart` | `onshape.api.metadata.updatePart` | `write` | Change properties of a part, such as name, number or description. Those you leave out stay. |
| `partNumbers.next` | `onshape.api.partNumbers.next` | `read` | Get the next free part numbers. Give a company or one of its documents. |
| `parts.downloadGltf` | `onshape.api.parts.downloadGltf` | `read` | Download a part as binary glTF. |
| `parts.downloadParasolid` | `onshape.api.parts.downloadParasolid` | `read` | Download a part as Parasolid. |
| `parts.downloadStl` | `onshape.api.parts.downloadStl` | `read` | Download a part as STL. |
| `parts.getBendTable` | `onshape.api.parts.getBendTable` | `read` | Read the bend table of a sheet metal part. |
| `parts.getBodyDetails` | `onshape.api.parts.getBodyDetails` | `read` | Read the faces and edges of a part, with their size and place. In meters. |
| `parts.getBoundingBoxes` | `onshape.api.parts.getBoundingBoxes` | `read` | Read the size of the box around a part. |
| `parts.getMassProperties` | `onshape.api.parts.getMassProperties` | `read` | Read the mass, the volume and the center of mass of a part. It needs a material. |
| `parts.getShadedViews` | `onshape.api.parts.getShadedViews` | `read` | Get a picture of a part from a side, as base64 PNG. |
| `parts.list` | `onshape.api.parts.list` | `read` | List the parts of a document, with their names, numbers and materials. |
| `parts.listInElement` | `onshape.api.parts.listInElement` | `read` | List the parts of one Part Studio. |
| `parts.listTessellatedEdges` | `onshape.api.parts.listTessellatedEdges` | `read` | Read the edges of a part as points. In meters. |
| `parts.listTessellatedFaces` | `onshape.api.parts.listTessellatedFaces` | `read` | Read the faces of a part as triangles. In meters. |
| `parts.whereUsed` | `onshape.api.parts.whereUsed` | `read` | Find the assemblies and drawings that use a part. For Professional and Enterprise plans. |
| `partStudios.addFeature` | `onshape.api.partStudios.addFeature` | `write` | Add a feature to a Part Studio, such as a sketch or an extrude. It goes before the rollback bar. For something from another document, such as a derived part, use partStudios.addFeatureFromDocument. Only the code of a custom feature may come from another document here: the namespace of the feature names it. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. |
| `partStudios.addFeatureFromDocument` | `onshape.api.partStudios.addFeatureFromDocument` | `destructive` | Add a feature that takes something from another document, such as a derived part. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `partStudios.compare` | `onshape.api.partStudios.compare` | `read` | Show the differences between two states of a Part Studio. |
| `partStudios.create` | `onshape.api.partStudios.create` | `write` | Create a Part Studio as a new tab. |
| `partStudios.deleteFeature` | `onshape.api.partStudios.deleteFeature` | `destructive` | Delete a feature from a Part Studio. Features that build on it can break. |
| `partStudios.downloadGltf` | `onshape.api.partStudios.downloadGltf` | `read` | Download all parts of a Part Studio as binary glTF. |
| `partStudios.downloadParasolid` | `onshape.api.partStudios.downloadParasolid` | `read` | Download all parts of a Part Studio as Parasolid. |
| `partStudios.downloadStl` | `onshape.api.partStudios.downloadStl` | `read` | Download all parts of a Part Studio as STL. |
| `partStudios.evaluateFeatureScript` | `onshape.api.partStudios.evaluateFeatureScript` | `read` | Run a FeatureScript function on a Part Studio to measure something. It evaluates an expression and returns the result. |
| `partStudios.export` | `onshape.api.partStudios.export` | `write` | Start the export of a Part Studio to another format. elements.listFormats names the formats. Follow it with translations.get, then get the file with translations.download. |
| `partStudios.exportGltf` | `onshape.api.partStudios.exportGltf` | `write` | Start the export of a Part Studio as glTF. Follow it with translations.get, then get the file with translations.download. |
| `partStudios.exportObj` | `onshape.api.partStudios.exportObj` | `write` | Start the export of a Part Studio as OBJ. Follow it with translations.get, then get the file with translations.download. |
| `partStudios.exportStep` | `onshape.api.partStudios.exportStep` | `write` | Start the export of a Part Studio as STEP. Follow it with translations.get, then get the file with translations.download. |
| `partStudios.getBodyDetails` | `onshape.api.partStudios.getBodyDetails` | `read` | Read the faces and edges of all parts of a Part Studio, with their size and place. In meters. |
| `partStudios.getBoundingBoxes` | `onshape.api.partStudios.getBoundingBoxes` | `read` | Read the size of the box around all parts of a Part Studio. It is not exact. |
| `partStudios.getFeatureScript` | `onshape.api.partStudios.getFeatureScript` | `read` | Read a Part Studio as FeatureScript code. |
| `partStudios.getMassProperties` | `onshape.api.partStudios.getMassProperties` | `read` | Read the mass, the volume and the center of mass of all parts of a Part Studio. Parts need a material. |
| `partStudios.getShadedViews` | `onshape.api.partStudios.getShadedViews` | `read` | Get a picture of all parts of a Part Studio from a side, as base64 PNG. |
| `partStudios.getTable` | `onshape.api.partStudios.getTable` | `read` | Compute a table for a Part Studio, such as a cut list or a hole table. |
| `partStudios.listFeatures` | `onshape.api.partStudios.listFeatures` | `read` | List the features of a Part Studio in order, such as sketches and extrudes, with their parameters. |
| `partStudios.listFeatureSpecs` | `onshape.api.partStudios.listFeatureSpecs` | `read` | List which features a Part Studio can have, with their parameters. |
| `partStudios.listNamedViews` | `onshape.api.partStudios.listNamedViews` | `read` | List the named views of a Part Studio. |
| `partStudios.listTessellatedEdges` | `onshape.api.partStudios.listTessellatedEdges` | `read` | Read the edges of all parts of a Part Studio as points. In meters. |
| `partStudios.listTessellatedFaces` | `onshape.api.partStudios.listTessellatedFaces` | `read` | Read the faces of all parts of a Part Studio as triangles. In meters. |
| `partStudios.setRollback` | `onshape.api.partStudios.setRollback` | `write` | Move the rollback bar in the list of features. Features below it are not built. |
| `partStudios.translateIds` | `onshape.api.partStudios.translateIds` | `read` | Find the IDs that faces, edges and parts of an earlier microversion have now. |
| `partStudios.updateFeature` | `onshape.api.partStudios.updateFeature` | `write` | Replace a feature of a Part Studio. Read it first and send all of it. For something from another document, such as a derived part, use partStudios.updateFeatureFromDocument. Only the code of a custom feature may come from another document here: the namespace of the feature names it. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. |
| `partStudios.updateFeatureFromDocument` | `onshape.api.partStudios.updateFeatureFromDocument` | `destructive` | Replace a feature that takes something from another document, such as a derived part. Read it first and send all of it. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. Everyone who can open this document can then see it, also people who cannot open the other one. documents.getAccess lists who can open a document. |
| `partStudios.updateFeatures` | `onshape.api.partStudios.updateFeatures` | `write` | Change parameters of several features at once. Parameters you leave out stay. Only the featureStatus OK in the reply means that it works. With ERROR it is saved but broken. Features that take something from another document go with partStudios.updateFeatureFromDocument. |
| `publications.addItems` | `onshape.api.publications.addItems` | `destructive` | Add tabs to a publication. Everyone it is shared with sees them at once. |
| `publications.create` | `onshape.api.publications.create` | `write` | Create a publication, a set of tabs from fixed versions to show to others. |
| `publications.delete` | `onshape.api.publications.delete` | `destructive` | Move a publication to the trash. Onshape empties the trash of documents after 30 days, or 90 on Enterprise, and most likely this one too. |
| `publications.listItems` | `onshape.api.publications.listItems` | `read` | List what is in a publication. |
| `publications.removeItem` | `onshape.api.publications.removeItem` | `destructive` | Take a tab out of a publication. |
| `publications.update` | `onshape.api.publications.update` | `write` | Change the name or the description of a publication. |
| `releases.addItems` | `onshape.api.releases.addItems` | `write` | Add items to a release candidate. |
| `releases.create` | `onshape.api.releases.create` | `write` | Create a release candidate for parts, assemblies or drawings of a version. This does not release them. Keep the ID in the reply for the next steps: it is hard to find later. |
| `releases.createObsoletion` | `onshape.api.releases.createObsoletion` | `write` | Create a candidate that makes a revision obsolete. This does not make it obsolete yet. Keep the ID in the reply for the next steps. |
| `releases.get` | `onshape.api.releases.get` | `read` | Read a release candidate: its items, its properties and which steps are open in workflow.actions. |
| `releases.removeItems` | `onshape.api.releases.removeItems` | `write` | Take items out of a release candidate. |
| `releases.transition` | `onshape.api.releases.transition` | `destructive` | Take the next step with a release candidate: submit, release, reject, make obsolete or discard. Approvers can be notified. A release cannot be taken back, and it makes the revision before it obsolete, which then can not be inserted any more. A company can have changed that. CREATE_AND_RELEASE skips the approval where the company allows it. workflow.state in the reply shows where the candidate ended. While transitionStatus says IN_PROGRESS the step still runs, so look again with releases.get. |
| `releases.update` | `onshape.api.releases.update` | `destructive` | Change properties of a release candidate or of its items, such as the approvers or a part number. On a candidate that is submitted this can change who approves it, and Onshape does not say if they are told. |
| `revisions.getByPartNumber` | `onshape.api.revisions.getByPartNumber` | `read` | Read a revision of a part number, the latest unless you name one. |
| `revisions.getLatest` | `onshape.api.revisions.getLatest` | `read` | Read the latest revision of a part number. The answer is null when there is none. |
| `revisions.list` | `onshape.api.revisions.list` | `read` | List the revisions of a company, from a time on. next leads to more. |
| `revisions.listForDocument` | `onshape.api.revisions.listForDocument` | `read` | List all revisions in a document. |
| `revisions.listForElement` | `onshape.api.revisions.listForElement` | `read` | List all revisions of a tab. |
| `revisions.listForPart` | `onshape.api.revisions.listForPart` | `read` | List all revisions of a part. |
| `revisions.listForPartNumber` | `onshape.api.revisions.listForPartNumber` | `read` | List all revisions of a part number. |
| `revisions.listForVersion` | `onshape.api.revisions.listForVersion` | `read` | List all revisions in a version of a document. |
| `sketches.getBoundingBoxes` | `onshape.api.sketches.getBoundingBoxes` | `read` | Read the size of the box around a sketch. |
| `sketches.list` | `onshape.api.sketches.list` | `read` | List the sketches of a Part Studio. |
| `sketches.listTessellatedEntities` | `onshape.api.sketches.listTessellatedEntities` | `read` | Read the lines of a sketch as points. |
| `standardContent.getMetadata` | `onshape.api.standardContent.getMetadata` | `read` | Read the properties of a standard part. |
| `standardContent.list` | `onshape.api.standardContent.list` | `read` | List the standard parts, such as screws and nuts. |
| `standardContent.listParameters` | `onshape.api.standardContent.listParameters` | `read` | List the sizes and finishes of a standard part. |
| `standardContent.setPartNumbers` | `onshape.api.standardContent.setPartNumbers` | `destructive` | Set the part number and the description of standard parts for the whole company. The reply has a row for each part: NONE in error means that it worked, and errorMessage says what is wrong with another one. |
| `standardContent.updateMetadata` | `onshape.api.standardContent.updateMetadata` | `destructive` | Change properties of a standard part for the whole company. |
| `tableTemplates.create` | `onshape.api.tableTemplates.create` | `write` | Create a table template for a company. |
| `tableTemplates.delete` | `onshape.api.tableTemplates.delete` | `destructive` | Delete a table template of a company. |
| `tableTemplates.get` | `onshape.api.tableTemplates.get` | `read` | Read a table template. |
| `tableTemplates.listForCompany` | `onshape.api.tableTemplates.listForCompany` | `read` | List the table templates of a company, such as those for bills of materials. |
| `tableTemplates.listForDocument` | `onshape.api.tableTemplates.listForDocument` | `read` | List the table templates that a document can use. |
| `tasks.create` | `onshape.api.tasks.create` | `write` | Create a task as a draft. tasks.transition takes it to the next step. |
| `tasks.get` | `onshape.api.tasks.get` | `read` | Read a task, with the steps that are open for it. |
| `tasks.list` | `onshape.api.tasks.list` | `read` | List tasks, 50 at a time. Only admins see tasks of others. |
| `tasks.transition` | `onshape.api.tasks.transition` | `destructive` | Take the next step with a task, such as to submit, approve or reject it. The people on it can be notified. |
| `tasks.update` | `onshape.api.tasks.update` | `write` | Change a task: its text, its properties and what it refers to. |
| `teams.get` | `onshape.api.teams.get` | `read` | Read a team. |
| `teams.list` | `onshape.api.teams.list` | `read` | List the teams of the user. |
| `teams.listMembers` | `onshape.api.teams.listMembers` | `read` | List the members of a team, 20 at a time. |
| `thumbnails.download` | `onshape.api.thumbnails.download` | `read` | Download the small picture of a tab. |
| `thumbnails.downloadForDocument` | `onshape.api.thumbnails.downloadForDocument` | `read` | Download the small picture of a document. |
| `thumbnails.getForDocument` | `onshape.api.thumbnails.getForDocument` | `read` | List the sizes in which the small picture of a document is there. |
| `thumbnails.getForElement` | `onshape.api.thumbnails.getForElement` | `read` | List the sizes in which the small picture of a tab is there. |
| `thumbnails.getForVersion` | `onshape.api.thumbnails.getForVersion` | `read` | List the sizes in which the small picture of a version is there. |
| `thumbnails.getForWorkspace` | `onshape.api.thumbnails.getForWorkspace` | `read` | List the sizes in which the small picture of a workspace is there. |
| `translations.delete` | `onshape.api.translations.delete` | `destructive` | Delete an import or export request. |
| `translations.download` | `onshape.api.translations.download` | `read` | Download the result of an export that is DONE. |
| `translations.get` | `onshape.api.translations.get` | `read` | See if an import or export is done. requestState is ACTIVE, DONE or FAILED. resultExternalDataIds and resultElementIds name what came out. |
| `translations.import` | `onshape.api.translations.import` | `write` | Import a CAD file of up to 100 MB, such as STEP or SOLIDWORKS, and make parts and assemblies from it. It runs for a while: follow it with translations.get. |
| `translations.list` | `onshape.api.translations.list` | `read` | List the imports and exports of a document. |
| `translations.listFormats` | `onshape.api.translations.listFormats` | `read` | List all formats that can be imported or exported. |
| `variables.createStudio` | `onshape.api.variables.createStudio` | `write` | Create a Variable Studio as a new tab. |
| `variables.getScope` | `onshape.api.variables.getScope` | `read` | See if a Variable Studio is used by every new tab. |
| `variables.list` | `onshape.api.variables.list` | `read` | List the variables of a tab. |
| `variables.listReferences` | `onshape.api.variables.listReferences` | `read` | List which Variable Studios a tab uses. |
| `variables.replaceAll` | `onshape.api.variables.replaceAll` | `destructive` | Replace all variables of a Variable Studio. Those that are not in the list are gone. |
| `variables.replaceReferences` | `onshape.api.variables.replaceReferences` | `destructive` | Replace the list of Variable Studios that a tab uses. |
| `variables.setScope` | `onshape.api.variables.setScope` | `write` | Say if new tabs use a Variable Studio by themselves. |
| `versions.create` | `onshape.api.versions.create` | `write` | Save the state of a workspace as a version. A version can never be changed or deleted. |
| `versions.get` | `onshape.api.versions.get` | `read` | Read a version. |
| `versions.list` | `onshape.api.versions.list` | `read` | List the versions of a document. |
| `webhookSubscriptions.create` | `onshape.api.webhookSubscriptions.create` | `destructive` | Let Onshape call an address of yours when something happens. First save the signature key of the company settings as the webhook secret here: Onshape calls the address at once and drops a webhook that does not answer with 200. The same webhook created twice sends everything twice. |
| `webhookSubscriptions.delete` | `onshape.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook. |
| `webhookSubscriptions.get` | `onshape.api.webhookSubscriptions.get` | `read` | Read a webhook. Only the host of its address shows. |
| `webhookSubscriptions.list` | `onshape.api.webhookSubscriptions.list` | `read` | List the webhooks of a company or a user. Only the host of each address shows. |
| `webhookSubscriptions.ping` | `onshape.api.webhookSubscriptions.ping` | `write` | Let Onshape send a test call to a webhook. |
| `webhookSubscriptions.update` | `onshape.api.webhookSubscriptions.update` | `destructive` | Change the address, the events or another setting of a webhook. |
| `workflows.getActive` | `onshape.api.workflows.getActive` | `read` | Read the release and obsoletion workflows of the company, with their IDs. |
| `workflows.getAuditLog` | `onshape.api.workflows.getAuditLog` | `read` | List every step that was taken with a release candidate or a task. |
| `workflows.getObject` | `onshape.api.workflows.getObject` | `read` | Read where a release candidate or a task is in its workflow. |
| `workflows.listApprovers` | `onshape.api.workflows.listApprovers` | `read` | List who can approve in a workflow. |
| `workflows.listObjects` | `onshape.api.workflows.listObjects` | `read` | List the release candidates and obsoletions of a company. |
| `workspaces.create` | `onshape.api.workspaces.create` | `write` | Create a workspace from a version, as a new branch. |
| `workspaces.delete` | `onshape.api.workspaces.delete` | `destructive` | Delete a workspace with all the work that is only there. |
| `workspaces.getHistory` | `onshape.api.workspaces.getHistory` | `read` | List the changes in a workspace. Each has a microversion that workspaces.restore can go back to. |
| `workspaces.getMicroversion` | `onshape.api.workspaces.getMicroversion` | `read` | Read the microversion that a workspace or version is at now. |
| `workspaces.list` | `onshape.api.workspaces.list` | `read` | List the workspaces of a document. Each is a branch that can be edited. |
| `workspaces.merge` | `onshape.api.workspaces.merge` | `destructive` | Merge another workspace or a version into this workspace. Look at workspaces.previewMerge first. |
| `workspaces.previewMerge` | `onshape.api.workspaces.previewMerge` | `read` | Show what a merge into a workspace would change. |
| `workspaces.restore` | `onshape.api.workspaces.restore` | `destructive` | Set a workspace back to a version or to an earlier microversion. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 48 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onshape

## License

Apache-2.0
