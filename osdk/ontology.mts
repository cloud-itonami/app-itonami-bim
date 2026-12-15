import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-bim under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBimProject = defineObject({
  apiName: "BimProject",
  displayName: "BIM Project",
  pluralDisplayName: "BIM Projects",
  description: "A top-level building information modeling project managed in the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    didIdentifier: str(),
    hostDomain: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIfcRevision = defineObject({
  apiName: "IfcRevision",
  displayName: "IFC Revision",
  pluralDisplayName: "IFC Revisions",
  description: "A specific revision of an IFC (Industry Foundation Classes) model file within a BIM project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionLabel: str(),
    ifcSchemaVersion: str(),
    fileSizeBytes: int(),
    isApproved: bool(),
    uploadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBimAnnotation = defineObject({
  apiName: "BimAnnotation",
  displayName: "BIM Annotation",
  pluralDisplayName: "BIM Annotations",
  description: "An annotation or mark-up attached to a specific IFC revision for review purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    annotationText: str(),
    severityLevel: int(),
    elementRef: str(),
    isResolved: bool(),
    createdBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewSession = defineObject({
  apiName: "ReviewSession",
  displayName: "Review Session",
  pluralDisplayName: "Review Sessions",
  description: "A collaborative review session where stakeholders examine IFC revisions and annotations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTitle: str(),
    participantCount: int(),
    status: str(),
    startedAt: ts(),
    endedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registry entry linking a Kotoba S-form specification to a BIM artifact on AT PDS records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kotobaClassName: str(),
    pdsRecordId: str(),
    registryVersion: str(),
    isValidated: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployment record for the appview Worker that serves BIM viewer and exporter services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    deploymentTarget: str(),
    buildStatus: str(),
    wasmCompiled: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsRevision = defineLink({
  apiName: "projectContainsRevision",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIfcRevision,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevisionHasAnnotation = defineLink({
  apiName: "revisionHasAnnotation",
  one: {
    object: objIfcRevision,
    metadata: {
      apiName: "annotations",
      displayName: "annotations",
      pluralDisplayName: "annotations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimAnnotation,
    metadata: {
      apiName: "parentRevision",
      displayName: "parentRevision",
      pluralDisplayName: "parentRevision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewSessionReviewsRevision = defineLink({
  apiName: "reviewSessionReviewsRevision",
  one: {
    object: objReviewSession,
    metadata: {
      apiName: "reviewedRevisions",
      displayName: "reviewedRevisions",
      pluralDisplayName: "reviewedRevisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIfcRevision,
    metadata: {
      apiName: "reviewSession",
      displayName: "reviewSession",
      pluralDisplayName: "reviewSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaEntryRegistersRevision = defineLink({
  apiName: "kotobaEntryRegistersRevision",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "registeredRevisions",
      displayName: "registeredRevisions",
      pluralDisplayName: "registeredRevisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIfcRevision,
    metadata: {
      apiName: "kotobaEntry",
      displayName: "kotobaEntry",
      pluralDisplayName: "kotobaEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerDeploymentServesProject = defineLink({
  apiName: "workerDeploymentServesProject",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "servedProjects",
      displayName: "servedProjects",
      pluralDisplayName: "servedProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimProject,
    metadata: {
      apiName: "deployingWorker",
      displayName: "deployingWorker",
      pluralDisplayName: "deployingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveIfcRevision = defineCreateObjectAction({
  objectType: objIfcRevision,
  apiName: "approve-ifc-revision",
  displayName: "Approve IFC Revision",
  description: "Marks an IFC revision as approved after review completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    ifcSchemaVersion: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveBimAnnotation = defineCreateObjectAction({
  objectType: objBimAnnotation,
  apiName: "resolve-bim-annotation",
  displayName: "Resolve BIM Annotation",
  description: "Marks an annotation as resolved after the issue has been addressed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    annotationText: reqStr(),
    severityLevel: reqInt(),
    elementRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseReviewSession = defineCreateObjectAction({
  objectType: objReviewSession,
  apiName: "close-review-session",
  displayName: "Close Review Session",
  description: "Closes an active review session and records the end timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTitle: reqStr(),
    participantCount: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaEntry = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "validate-kotoba-entry",
  displayName: "Validate Kotoba Entry",
  description: "Runs validation checks on a Kotoba registry entry and updates its validated status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kotobaClassName: reqStr(),
    pdsRecordId: reqStr(),
    registryVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerWorkerDeploy = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "trigger-worker-deploy",
  displayName: "Trigger Worker Deploy",
  description: "Initiates a new deployment of the appview Worker for a BIM project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    deploymentTarget: reqStr(),
    buildStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
