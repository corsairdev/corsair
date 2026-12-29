# @corsair-dev/jfrog

Search JFrog Artifactory, manage artifacts, repositories and replication, and track release bundle distribution.

## Install

```bash
pnpm add @corsair-dev/jfrog
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `artifactManagement.copyItem` | `jfrog.api.artifactManagement.copyItem` | `write` | Copy Item |
| `artifactManagement.deleteItem` | `jfrog.api.artifactManagement.deleteItem` | `destructive` | Delete Item |
| `artifactManagement.moveItem` | `jfrog.api.artifactManagement.moveItem` | `destructive` | Move Item |
| `artifactRetrieval.getRubyGemVersionList` | `jfrog.api.artifactRetrieval.getRubyGemVersionList` | `read` | Get RubyGem Version List |
| `binaryTasks.deleteFailedBinaryTasks` | `jfrog.api.binaryTasks.deleteFailedBinaryTasks` | `destructive` | Delete Failed Binary Tasks |
| `binaryTasks.getListOfFailedBinaryTasks` | `jfrog.api.binaryTasks.getListOfFailedBinaryTasks` | `read` | Get List of Failed Binary Tasks |
| `binaryTasks.replayFailedBinaryTasks` | `jfrog.api.binaryTasks.replayFailedBinaryTasks` | `destructive` | Replay Failed Binary Tasks |
| `checksumReplication.getChecksumReplication` | `jfrog.api.checksumReplication.getChecksumReplication` | `read` | Get Checksum Replication |
| `distributeReleaseBundleV1.abortReleaseBundleV1Distribution` | `jfrog.api.distributeReleaseBundleV1.abortReleaseBundleV1Distribution` | `destructive` | Abort Release Bundle V1 Distribution |
| `distributeReleaseBundleV1.deleteReleaseBundleV1VersionFromDistributionEdges` | `jfrog.api.distributeReleaseBundleV1.deleteReleaseBundleV1VersionFromDistributionEdges` | `destructive` | Delete Release Bundle V1 Version from Distribution Edges |
| `distributeReleaseBundleV1.distributeDynamicReleaseBundleV1` | `jfrog.api.distributeReleaseBundleV1.distributeDynamicReleaseBundleV1` | `destructive` | Dynamic Distribute Release Bundle V1 |
| `distributeReleaseBundleV1.distributeReleaseBundleV1Version` | `jfrog.api.distributeReleaseBundleV1.distributeReleaseBundleV1Version` | `destructive` | Distribute Release Bundle V1 Version |
| `distributeReleaseBundleV1.getDistributionEdgeNodes` | `jfrog.api.distributeReleaseBundleV1.getDistributionEdgeNodes` | `read` | Get Distribution Edge Nodes |
| `distributeReleaseBundleV2.abortReleaseBundleV2Distribution` | `jfrog.api.distributeReleaseBundleV2.abortReleaseBundleV2Distribution` | `destructive` | Abort Release Bundle V2 Distribution |
| `distributeReleaseBundleV2.distributeReleaseBundleV2Version` | `jfrog.api.distributeReleaseBundleV2.distributeReleaseBundleV2Version` | `destructive` | Distribute Release Bundle V2 Version |
| `distributeReleaseBundleV2.getDistributionStatusDetailsByTrackerId` | `jfrog.api.distributeReleaseBundleV2.getDistributionStatusDetailsByTrackerId` | `read` | Get Distribution Status Details by Tracker ID |
| `distributeReleaseBundleV2.getReleaseBundleV2DistributionTrackers` | `jfrog.api.distributeReleaseBundleV2.getReleaseBundleV2DistributionTrackers` | `read` | Get Release Bundle V2 Distribution Trackers |
| `distributeReleaseBundleV2.remoteDeleteReleaseBundleV2Distribution` | `jfrog.api.distributeReleaseBundleV2.remoteDeleteReleaseBundleV2Distribution` | `destructive` | Remote Delete Release Bundle V2 Distribution |
| `distributeReleaseBundleV2.updateReleaseBundleV2DistributionPriority` | `jfrog.api.distributeReleaseBundleV2.updateReleaseBundleV2DistributionPriority` | `destructive` | Update Distribution Priority |
| `distribution.getAllBundles` | `jfrog.api.distribution.getAllBundles` | `read` | Get All Bundles |
| `exportAndImportReleaseBundleV1.exportReleaseBundleV1Version` | `jfrog.api.exportAndImportReleaseBundleV1.exportReleaseBundleV1Version` | `destructive` | Export Release Bundle V1 Version |
| `exportAndImportReleaseBundleV1.getExportedReleaseBundleV1Status` | `jfrog.api.exportAndImportReleaseBundleV1.getExportedReleaseBundleV1Status` | `read` | Get Exported Release Bundle V1 Status |
| `federationManagement.convertFederatedRepositoryToLocal` | `jfrog.api.federationManagement.convertFederatedRepositoryToLocal` | `destructive` | Convert Federated Repository to a Local Repository |
| `federationManagement.convertLocalRepositoryToFederated` | `jfrog.api.federationManagement.convertLocalRepositoryToFederated` | `destructive` | Convert Local Repository to a Federated Repository |
| `federationManagement.federatedRepositoryForceFullSync` | `jfrog.api.federationManagement.federatedRepositoryForceFullSync` | `destructive` | Federated Repository Force Full Sync |
| `federationManagement.federatedRepositoryFullSync` | `jfrog.api.federationManagement.federatedRepositoryFullSync` | `destructive` | Federated Repository Full Sync |
| `federationManagement.getListOfInconsistentFederatedRepositories` | `jfrog.api.federationManagement.getListOfInconsistentFederatedRepositories` | `read` | Get List of Inconsistent Federated Repositories |
| `federationManagement.reconnectToFederationClient` | `jfrog.api.federationManagement.reconnectToFederationClient` | `write` | Reconnect to Federation Client |
| `federationMonitoring.getFederationConnectionDetails` | `jfrog.api.federationMonitoring.getFederationConnectionDetails` | `read` | Get Federation Connection Details |
| `federationMonitoring.getFederationStateDetails` | `jfrog.api.federationMonitoring.getFederationStateDetails` | `read` | Get Federation State Details |
| `federationMonitoring.getFederationStateSummaries` | `jfrog.api.federationMonitoring.getFederationStateSummaries` | `read` | Get Federation State Summaries |
| `federationMonitoring.prioritizeFederatedRepository` | `jfrog.api.federationMonitoring.prioritizeFederatedRepository` | `write` | Prioritize Federated Repository |
| `itemManagementAPIs.deleteItemProperties` | `jfrog.api.itemManagementAPIs.deleteItemProperties` | `destructive` | Delete Item Properties |
| `itemManagementAPIs.getStorageItem` | `jfrog.api.itemManagementAPIs.getStorageItem` | `read` | Get Storage Item Information |
| `itemManagementAPIs.setItemProperties` | `jfrog.api.itemManagementAPIs.setItemProperties` | `write` | Set Item Properties |
| `itemManagementAPIs.updateItemProperties` | `jfrog.api.itemManagementAPIs.updateItemProperties` | `write` | Update Item Properties |
| `legacyFederationMonitoring.getFederatedRepositoryStatus` | `jfrog.api.legacyFederationMonitoring.getFederatedRepositoryStatus` | `read` | Get Federated Repository Status |
| `legacyFederationMonitoring.getFederatedRepositoryStatusV2` | `jfrog.api.legacyFederationMonitoring.getFederatedRepositoryStatusV2` | `read` | Get Federated Repository Status (v2) |
| `legacyFederationMonitoring.getFederationMirrorLagTime` | `jfrog.api.legacyFederationMonitoring.getFederationMirrorLagTime` | `read` | Get Federation Mirror Lag Time |
| `legacyFederationMonitoring.getFederationSyncState` | `jfrog.api.legacyFederationMonitoring.getFederationSyncState` | `read` | Get Federation Sync State |
| `legacyFederationMonitoring.getUnavailableMirrors` | `jfrog.api.legacyFederationMonitoring.getUnavailableMirrors` | `read` | Get Unavailable Mirrors |
| `maintenance.distributeByLastDays` | `jfrog.api.maintenance.distributeByLastDays` | `destructive` | Distribute by Last Days |
| `maintenance.getStuckDistributions` | `jfrog.api.maintenance.getStuckDistributions` | `read` | Get Stuck Distributions |
| `metadataCalculation.calculateAlpineRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateAlpineRepositoryMetadata` | `destructive` | Calculate Alpine Repository Metadata |
| `metadataCalculation.calculateBowerIndex` | `jfrog.api.metadataCalculation.calculateBowerIndex` | `destructive` | Calculate Bower Index |
| `metadataCalculation.calculateCachedRemoteDebianRepositoryCoordinates` | `jfrog.api.metadataCalculation.calculateCachedRemoteDebianRepositoryCoordinates` | `destructive` | Calculate Cached Remote Debian Repository Coordinates |
| `metadataCalculation.calculateCargoRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateCargoRepositoryMetadata` | `destructive` | Calculate Cargo Repository Metadata |
| `metadataCalculation.calculateCocoaPodsIndex` | `jfrog.api.metadataCalculation.calculateCocoaPodsIndex` | `destructive` | Calculate CocoaPods Index |
| `metadataCalculation.calculateConanRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateConanRepositoryMetadata` | `destructive` | Calculate Conan Repository Metadata |
| `metadataCalculation.calculateCondaRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateCondaRepositoryMetadata` | `destructive` | Calculate Conda Repository Metadata |
| `metadataCalculation.calculateCranRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateCranRepositoryMetadata` | `destructive` | Calculate CRAN Repository Metadata |
| `metadataCalculation.calculateDebianRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateDebianRepositoryMetadata` | `destructive` | Calculate Debian Repository Metadata |
| `metadataCalculation.calculateHelmChartIndex` | `jfrog.api.metadataCalculation.calculateHelmChartIndex` | `destructive` | Calculate Helm Chart Index |
| `metadataCalculation.calculateMavenIndex` | `jfrog.api.metadataCalculation.calculateMavenIndex` | `destructive` | Calculate Maven Index |
| `metadataCalculation.calculateMavenMetadata` | `jfrog.api.metadataCalculation.calculateMavenMetadata` | `destructive` | Calculate Maven Metadata |
| `metadataCalculation.calculateNpmRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateNpmRepositoryMetadata` | `destructive` | Calculate Npm Repository Metadata |
| `metadataCalculation.calculateNuGetRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateNuGetRepositoryMetadata` | `destructive` | Calculate NuGet Repository Metadata |
| `metadataCalculation.calculateOpkgRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateOpkgRepositoryMetadata` | `destructive` | Calculate Opkg Repository Metadata |
| `metadataCalculation.calculatePubRepositoryMetadata` | `jfrog.api.metadataCalculation.calculatePubRepositoryMetadata` | `destructive` | Calculate Pub Repository Metadata |
| `metadataCalculation.calculatePypiRepositoryMetadata` | `jfrog.api.metadataCalculation.calculatePypiRepositoryMetadata` | `destructive` | Calculate PyPI Repository Metadata |
| `metadataCalculation.calculateRubyGemsIndex` | `jfrog.api.metadataCalculation.calculateRubyGemsIndex` | `destructive` | Calculate RubyGems Index |
| `metadataCalculation.calculateSwiftIndex` | `jfrog.api.metadataCalculation.calculateSwiftIndex` | `destructive` | Calculate Swift Index |
| `metadataCalculation.calculateTerraformIndex` | `jfrog.api.metadataCalculation.calculateTerraformIndex` | `destructive` | Calculate Terraform Index |
| `metadataCalculation.calculateYumRepositoryMetadata` | `jfrog.api.metadataCalculation.calculateYumRepositoryMetadata` | `destructive` | Calculate YUM Repository Metadata |
| `metadataCalculation.createDebianSnapshot` | `jfrog.api.metadataCalculation.createDebianSnapshot` | `destructive` | Create Debian Snapshot |
| `metadataCalculation.helmChartsPartialReIndexing` | `jfrog.api.metadataCalculation.helmChartsPartialReIndexing` | `destructive` | Helm Charts Partial Re-Indexing |
| `metrics.getArtifactoryApplicationMetrics` | `jfrog.api.metrics.getArtifactoryApplicationMetrics` | `read` | Get Artifactory Application Metrics |
| `metrics.getOpenMetricsForArtifactory` | `jfrog.api.metrics.getOpenMetricsForArtifactory` | `read` | Get the Open Metrics for Artifactory |
| `metrics.getOpenMetricsForDistribution` | `jfrog.api.metrics.getOpenMetricsForDistribution` | `read` | Get Open Metrics for Distribution |
| `permissions.deleteDistributionPermission` | `jfrog.api.permissions.deleteDistributionPermission` | `destructive` | Delete Permission by Name |
| `permissions.getAllDistributionPermissions` | `jfrog.api.permissions.getAllDistributionPermissions` | `read` | Get All Permissions |
| `permissions.getDistributionPermissionByName` | `jfrog.api.permissions.getDistributionPermissionByName` | `read` | Get Permission by Name |
| `permissions.setDistributionPermission` | `jfrog.api.permissions.setDistributionPermission` | `destructive` | Create or Update Destination Permission by Name |
| `pruningUnreferencedData.getPudProcessStatus` | `jfrog.api.pruningUnreferencedData.getPudProcessStatus` | `read` | Get Status of the PUD Process |
| `pruningUnreferencedData.startPudProcess` | `jfrog.api.pruningUnreferencedData.startPudProcess` | `destructive` | Start PUD Process |
| `pruningUnreferencedData.stopPudProcess` | `jfrog.api.pruningUnreferencedData.stopPudProcess` | `destructive` | Stop PUD Process |
| `puppet.getPuppetModules` | `jfrog.api.puppet.getPuppetModules` | `read` | Get Puppet Modules |
| `puppet.getPuppetReleases` | `jfrog.api.puppet.getPuppetReleases` | `read` | Get Puppet Releases |
| `releaseBundlesV1.createReleaseBundleV1Version` | `jfrog.api.releaseBundlesV1.createReleaseBundleV1Version` | `destructive` | Create Release Bundle V1 Version |
| `releaseBundlesV1.deleteAllReleaseBundleV1Versions` | `jfrog.api.releaseBundlesV1.deleteAllReleaseBundleV1Versions` | `destructive` | Delete All Release Bundle V1 Versions |
| `releaseBundlesV1.deleteReleaseBundleV1Version` | `jfrog.api.releaseBundlesV1.deleteReleaseBundleV1Version` | `destructive` | Delete Release Bundle V1 Version |
| `releaseBundlesV1.deleteReleaseBundleVersion` | `jfrog.api.releaseBundlesV1.deleteReleaseBundleVersion` | `destructive` | Delete a Release Bundle Version |
| `releaseBundlesV1.getAllBundles` | `jfrog.api.releaseBundlesV1.getAllBundles` | `read` | Get All Bundles |
| `releaseBundlesV1.getAllBundleVersions` | `jfrog.api.releaseBundlesV1.getAllBundleVersions` | `read` | Get All Bundle Versions |
| `releaseBundlesV1.getDistributionStatusDetails` | `jfrog.api.releaseBundlesV1.getDistributionStatusDetails` | `read` | Get Distribution Status Details |
| `releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Name` | `jfrog.api.releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Name` | `read` | Get Distribution Status Details by Release Bundle V1 Name |
| `releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1TrackerId` | `jfrog.api.releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1TrackerId` | `read` | Get Distribution Status Details by Release Bundle V1 Tracker ID |
| `releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Version` | `jfrog.api.releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Version` | `read` | Get Distribution Status Details by Release Bundle V1 Version |
| `releaseBundlesV1.getReleaseBundleV1VersionDetails` | `jfrog.api.releaseBundlesV1.getReleaseBundleV1VersionDetails` | `read` | Get Release Bundle V1 Version Details |
| `releaseBundlesV1.getReleaseBundleV1VersionsByName` | `jfrog.api.releaseBundlesV1.getReleaseBundleV1VersionsByName` | `read` | Get Release Bundle V1 Versions by Name |
| `releaseBundlesV1.getReleaseBundleVersion` | `jfrog.api.releaseBundlesV1.getReleaseBundleVersion` | `read` | Get a Release Bundle Version |
| `releaseBundlesV1.getReleaseBundleVersionImportStatus` | `jfrog.api.releaseBundlesV1.getReleaseBundleVersionImportStatus` | `read` | Get Release Bundle Version Import Status |
| `releaseBundlesV1.updateReleaseBundleV1Version` | `jfrog.api.releaseBundlesV1.updateReleaseBundleV1Version` | `destructive` | Update Release Bundle V1 Version |
| `repositories.checkIfRepositoryExists` | `jfrog.api.repositories.checkIfRepositoryExists` | `read` | Check If Repository Exists |
| `repositories.createMultipleRepositories` | `jfrog.api.repositories.createMultipleRepositories` | `write` | Create Multiple Repositories |
| `repositories.createRepository` | `jfrog.api.repositories.createRepository` | `write` | Create Repository |
| `repositories.deleteRepositories` | `jfrog.api.repositories.deleteRepositories` | `destructive` | Delete Multiple Repositories |
| `repositories.deleteRepository` | `jfrog.api.repositories.deleteRepository` | `destructive` | Delete Repository |
| `repositories.getBatchOfRepositoriesByName` | `jfrog.api.repositories.getBatchOfRepositoriesByName` | `read` | Get Batch of Repositories by Name |
| `repositories.getConnectableRepositories` | `jfrog.api.repositories.getConnectableRepositories` | `read` | Get Connectable Repositories |
| `repositories.getProjectScopedConsumers` | `jfrog.api.repositories.getProjectScopedConsumers` | `read` | Get Project-Scoped Consumers of a Repository |
| `repositories.getRepositoriesByTypeAndProject` | `jfrog.api.repositories.getRepositoriesByTypeAndProject` | `read` | Get Repositories by Type and Project |
| `repositories.updateRepositoryConfiguration` | `jfrog.api.repositories.updateRepositoryConfiguration` | `destructive` | Update Repository Configuration |
| `repositoryReplication.getRemoteRepositoriesRegisteredForReplication` | `jfrog.api.repositoryReplication.getRemoteRepositoriesRegisteredForReplication` | `read` | Get Remote Repositories Registered for Replication |
| `repositoryReplication.getReplicationStatus` | `jfrog.api.repositoryReplication.getReplicationStatus` | `read` | Get Replication Status |
| `retention.getConfiguredRetentionPoliciesList` | `jfrog.api.retention.getConfiguredRetentionPoliciesList` | `read` | Get the Configured Retention Policies List |
| `retention.getRetentionOperationsHistory` | `jfrog.api.retention.getRetentionOperationsHistory` | `read` | Get the Retention Operations History |
| `retention.getRetentionPolicyConfiguration` | `jfrog.api.retention.getRetentionPolicyConfiguration` | `read` | Get Retention Policy Configuration |
| `retention.queryStatusOfRetentionService` | `jfrog.api.retention.queryStatusOfRetentionService` | `read` | Query the Status of the Retention Service |
| `searches.findParentManifestLists` | `jfrog.api.searches.findParentManifestLists` | `read` | Find Parent Manifest Lists |
| `searches.listDockerRepositories` | `jfrog.api.searches.listDockerRepositories` | `read` | List Docker Repositories |
| `searches.listDockerTags` | `jfrog.api.searches.listDockerTags` | `read` | List Docker Tags |
| `searches.searchAql` | `jfrog.api.searches.searchAql` | `read` | Artifactory Query Language (AQL) |
| `searches.searchArchive` | `jfrog.api.searches.searchArchive` | `read` | Archive Entries Search (Class Search) |
| `searches.searchArtifact` | `jfrog.api.searches.searchArtifact` | `read` | Artifact Search (Quick Search) |
| `searches.searchBadChecksum` | `jfrog.api.searches.searchBadChecksum` | `read` | Bad Checksum Search |
| `searches.searchBuildArtifacts` | `jfrog.api.searches.searchBuildArtifacts` | `read` | Build Artifacts Search |
| `searches.searchChecksum` | `jfrog.api.searches.searchChecksum` | `read` | Checksum Search |
| `searches.searchCreation` | `jfrog.api.searches.searchCreation` | `read` | Artifacts Created in Date Range |
| `searches.searchDates` | `jfrog.api.searches.searchDates` | `read` | Artifacts With Date in Date Range |
| `searches.searchDependency` | `jfrog.api.searches.searchDependency` | `read` | Builds for Dependency |
| `searches.searchGavc` | `jfrog.api.searches.searchGavc` | `read` | GAVC Search |
| `searches.searchLatestVersion` | `jfrog.api.searches.searchLatestVersion` | `read` | Artifact Latest Version Search Based on Layout |
| `searches.searchLatestVersionByProperties` | `jfrog.api.searches.searchLatestVersionByProperties` | `read` | Artifact Latest Version Search Based on Properties |
| `searches.searchLicense` | `jfrog.api.searches.searchLicense` | `read` | License Search |
| `searches.searchPattern` | `jfrog.api.searches.searchPattern` | `read` | Pattern Search |
| `searches.searchUsage` | `jfrog.api.searches.searchUsage` | `read` | Artifacts Not Downloaded Since |
| `searches.searchVersions` | `jfrog.api.searches.searchVersions` | `read` | Artifact Version Search |
| `storageInfo.getStorageSummaryInfo` | `jfrog.api.storageInfo.getStorageSummaryInfo` | `read` | Get Storage Summary Info |
| `storageInfo.refreshStorageSummaryInfo` | `jfrog.api.storageInfo.refreshStorageSummaryInfo` | `write` | Refresh Storage Summary Info |
| `system.distributionPing` | `jfrog.api.system.distributionPing` | `read` | Distribution Ping |
| `system.getDistributionSystemInfo` | `jfrog.api.system.getDistributionSystemInfo` | `read` | Get Distribution System Info |
| `systemOperations.getBackgroundTasks` | `jfrog.api.systemOperations.getBackgroundTasks` | `read` | Get Background Tasks |
| `systemOperations.optimizeSystemStorage` | `jfrog.api.systemOperations.optimizeSystemStorage` | `destructive` | Optimize System Storage |
| `systemOperations.zapCache` | `jfrog.api.systemOperations.zapCache` | `write` | Zap Cache |
| `systemReplication.blockSystemReplication` | `jfrog.api.systemReplication.blockSystemReplication` | `destructive` | Block System Replication |
| `systemReplication.unblockSystemReplication` | `jfrog.api.systemReplication.unblockSystemReplication` | `destructive` | Unblock System Replication |
| `trashCan.deleteItemFromTrashCan` | `jfrog.api.trashCan.deleteItemFromTrashCan` | `destructive` | Delete Item From Trash Can |
| `trashCan.deleteRedundantRecordsToTrashCanDirectories` | `jfrog.api.trashCan.deleteRedundantRecordsToTrashCanDirectories` | `write` | Delete Redundant Records to Trash Can Directories |
| `trashCan.emptyTrashCan` | `jfrog.api.trashCan.emptyTrashCan` | `destructive` | Empty Trash Can |
| `trashCan.restoreItemFromTrashCan` | `jfrog.api.trashCan.restoreItemFromTrashCan` | `write` | Restore Item from Trash Can |
| `vCS.getVcsBranches` | `jfrog.api.vCS.getVcsBranches` | `read` | Get VCS Branches |
| `vCS.getVcsTags` | `jfrog.api.vCS.getVcsTags` | `read` | Get VCS Tags |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jfrog

## License

Apache-2.0
