<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-bim — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-v1`
- **Display Name**: BIM Project Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bimRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bimRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 51 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BimProject` (PK: `entityId`) — A building information modeling project tracked through its lifecycle from inception to handover.
- `IfcRevision` (PK: `entityId`) — A specific revision of an IFC model file associated with a BIM project.
- `BimAnnotation` (PK: `entityId`) — A review annotation placed on a specific IFC element or revision for coordination feedback.
- `ReviewSession` (PK: `entityId`) — A collaborative review session grouping annotations and participants for a BIM revision.
- `KotobaRegistryEntry` (PK: `entityId`) — A Kotoba S-form registry entry mapping a capability or type to a governed artifact.
- `WorkerDeployment` (PK: `entityId`) — A deployment record for a Cloudflare Worker serving BIM application endpoints.
