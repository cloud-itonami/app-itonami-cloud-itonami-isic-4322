export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.plumbinghvacinstallation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Plumbing & HVAC Installation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for licensed plumbing and HVAC trade work covering permits, robot-assisted installation, inspection, and commissioning under a Plumbing Trade Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/plumbing-hvac-installation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationPermit": "permitId",
  "InstallationJob": "jobId",
  "InspectionRecord": "inspectionId",
  "CommissioningRecord": "commissioningId",
  "TradeLicense": "licenseId",
  "RobotUnit": "robotId"
} as const;
export const ACTION_BINDINGS = {
  "approve-installation-job": {
    "objectType": "InstallationJob",
    "primaryKey": "jobId"
  },
  "record-inspection-result": {
    "objectType": "InspectionRecord",
    "primaryKey": "inspectionId"
  },
  "commission-installation": {
    "objectType": "CommissioningRecord",
    "primaryKey": "commissioningId"
  },
  "verify-trade-license": {
    "objectType": "TradeLicense",
    "primaryKey": "licenseId"
  },
  "calibrate-robot-unit": {
    "objectType": "RobotUnit",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
