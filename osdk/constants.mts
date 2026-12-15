export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2710" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-271-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elecequipmfgplantops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2710" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Equipment Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating back-office operations of an electrical-equipment manufacturing plant producing motors, generators, transformers, and electricity distribution/control apparatus under ISIC 27" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/elecequipmfg-plant-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenanceSchedule": "scheduleId",
  "SafetyConcernFlag": "flagId",
  "ShipmentOrder": "shipmentId",
  "PlantOperator": "operatorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
