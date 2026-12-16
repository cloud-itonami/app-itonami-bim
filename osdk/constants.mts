export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bim" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bimregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBim" as const;
export const ONTOLOGY_DISPLAY_NAME = "BIM Project Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for BIM project lifecycle management covering IFC revisions, annotations, review sessions, Kotoba registry entries, and worker deployments." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bimRegistryToRepositoryAnchor",
    "fromObject": "BimProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bimRegistryToCanonicalParent",
    "fromObject": "BimProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 51 as const;
export const SDK_PACKAGE_NAME = "@itonami/bim-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BimProject": "entityId",
  "IfcRevision": "entityId",
  "BimAnnotation": "entityId",
  "ReviewSession": "entityId",
  "KotobaRegistryEntry": "entityId",
  "WorkerDeployment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-ifc-revision": {
    "objectType": "IfcRevision",
    "primaryKey": "entityId"
  },
  "close-review-session": {
    "objectType": "ReviewSession",
    "primaryKey": "entityId"
  },
  "resolve-bim-annotation": {
    "objectType": "BimAnnotation",
    "primaryKey": "entityId"
  },
  "trigger-worker-deploy": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  },
  "validate-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
