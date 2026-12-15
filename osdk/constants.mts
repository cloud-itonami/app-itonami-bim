export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bim" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bimregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBim" as const;
export const ONTOLOGY_DISPLAY_NAME = "BIM Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for BIM project, IFC-revision, annotation, and review workflows within the Itonami cloud platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "resolve-bim-annotation": {
    "objectType": "BimAnnotation",
    "primaryKey": "entityId"
  },
  "close-review-session": {
    "objectType": "ReviewSession",
    "primaryKey": "entityId"
  },
  "validate-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "trigger-worker-deploy": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
