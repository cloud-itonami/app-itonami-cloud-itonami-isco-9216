export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9216" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fisheryaquaculturesitescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9216" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fishery Aquaculture Site Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for fishery and aquaculture site scheduling, crew task coordination, and supply logistics under ISCO-08 code 9216." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fishery-aquaculture-site-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AquacultureSite": "siteId",
  "CrewTaskRecord": "taskId",
  "SupplyLogisticsOrder": "orderId",
  "GovernorApprovalRecord": "approvalId",
  "WorkerSafetyLedger": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-task": {
    "objectType": "CrewTaskRecord",
    "primaryKey": "taskId"
  },
  "submit-governor-review": {
    "objectType": "GovernorApprovalRecord",
    "primaryKey": "approvalId"
  },
  "log-safety-event": {
    "objectType": "WorkerSafetyLedger",
    "primaryKey": "ledgerEntryId"
  },
  "place-supply-order": {
    "objectType": "SupplyLogisticsOrder",
    "primaryKey": "orderId"
  },
  "complete-crew-task": {
    "objectType": "CrewTaskRecord",
    "primaryKey": "taskId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
