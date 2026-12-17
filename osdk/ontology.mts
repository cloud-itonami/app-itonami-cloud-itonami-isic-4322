import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objInstallationPermit = defineObject({
  apiName: "InstallationPermit",
  displayName: "Installation Permit",
  pluralDisplayName: "Installation Permits",
  description: "A regulatory permit authorizing plumbing or HVAC installation work within a defined scope and jurisdiction.",
  primaryKeyPropertyApiName: "permitId",
  titlePropertyApiName: "permitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    permitId: str(),
    jurisdiction: str(),
    scopeDescription: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationJob = defineObject({
  apiName: "InstallationJob",
  displayName: "Installation Job",
  pluralDisplayName: "Installation Jobs",
  description: "A discrete plumbing or HVAC installation task assigned to a robot and governed by the Plumbing Trade Governor.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    robotId: str(),
    phase: str(),
    riskLevel: str(),
    startedAt: ts(),
    completedAt: ts(),
    isGovernorApproved: bool(),
    licenseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A record of a regulatory or quality inspection performed on an installation job.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    inspectorId: str(),
    result: str(),
    findings: str(),
    inspectedAt: ts(),
    requiresReinspection: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissioningRecord = defineObject({
  apiName: "CommissioningRecord",
  displayName: "Commissioning Record",
  pluralDisplayName: "Commissioning Records",
  description: "A record confirming that an installation has been tested, verified, and formally commissioned.",
  primaryKeyPropertyApiName: "commissioningId",
  titlePropertyApiName: "commissioningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    commissioningId: str(),
    signedOffBy: str(),
    systemType: str(),
    commissionedAt: ts(),
    pressureTestResult: dbl(),
    isFinal: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeLicense = defineObject({
  apiName: "TradeLicense",
  displayName: "Trade License",
  pluralDisplayName: "Trade Licenses",
  description: "A license held by a qualified operator authorizing plumbing or HVAC trade work.",
  primaryKeyPropertyApiName: "licenseId",
  titlePropertyApiName: "licenseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    licenseId: str(),
    licenseeName: str(),
    tradeCategory: str(),
    validFrom: ts(),
    validTo: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotUnit = defineObject({
  apiName: "RobotUnit",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "A robotic unit capable of performing pipe/duct installation, fitting, or inspection tasks under governor gating.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    model: str(),
    capabilities: str(),
    lastCalibratedAt: ts(),
    isOperational: bool(),
    totalJobsCompleted: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobPermit = defineLink({
  apiName: "jobPermit",
  one: {
    object: objInstallationJob,
    metadata: {
      apiName: "permit",
      displayName: "permit",
      pluralDisplayName: "permit",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationPermit,
    metadata: {
      apiName: "jobs",
      displayName: "jobs",
      pluralDisplayName: "jobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobInspection = defineLink({
  apiName: "jobInspection",
  one: {
    object: objInstallationJob,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "job",
      displayName: "job",
      pluralDisplayName: "job",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobCommissioning = defineLink({
  apiName: "jobCommissioning",
  one: {
    object: objInstallationJob,
    metadata: {
      apiName: "commissioning",
      displayName: "commissioning",
      pluralDisplayName: "commissioning",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissioningRecord,
    metadata: {
      apiName: "jobs",
      displayName: "jobs",
      pluralDisplayName: "jobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkLicenseJob = defineLink({
  apiName: "licenseJob",
  one: {
    object: objTradeLicense,
    metadata: {
      apiName: "jobs",
      displayName: "jobs",
      pluralDisplayName: "jobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationJob,
    metadata: {
      apiName: "license",
      displayName: "license",
      pluralDisplayName: "license",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "licenseId",
});

export const linkRobotJob = defineLink({
  apiName: "robotJob",
  one: {
    object: objRobotUnit,
    metadata: {
      apiName: "jobs",
      displayName: "jobs",
      pluralDisplayName: "jobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationJob,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const actionApproveInstallationJob = defineCreateObjectAction({
  objectType: objInstallationJob,
  apiName: "approve-installation-job",
  displayName: "Approve Installation Job",
  description: "Gates an installation job through the Plumbing Trade Governor; safety-critical and high-risk jobs require human sign-off.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    robotId: reqStr(),
    phase: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspectionResult = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-inspection-result",
  displayName: "Record Inspection Result",
  description: "Logs the outcome of a regulatory or quality inspection against an installation job.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    inspectorId: reqStr(),
    result: reqStr(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionInstallation = defineCreateObjectAction({
  objectType: objCommissioningRecord,
  apiName: "commission-installation",
  displayName: "Commission Installation",
  description: "Formally commissions an installation after passing inspection; requires human sign-off for gas-line or pressure-system work.",
  status: "active",
  parameterConfiguration: {
    commissioningId: reqStr(),
    signedOffBy: reqStr(),
    systemType: reqStr(),
    commissionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTradeLicense = defineCreateObjectAction({
  objectType: objTradeLicense,
  apiName: "verify-trade-license",
  displayName: "Verify Trade License",
  description: "Validates a trade license against the issuing authority and updates verification status.",
  status: "active",
  parameterConfiguration: {
    licenseId: reqStr(),
    licenseeName: reqStr(),
    tradeCategory: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateRobotUnit = defineCreateObjectAction({
  objectType: objRobotUnit,
  apiName: "calibrate-robot-unit",
  displayName: "Calibrate Robot Unit",
  description: "Performs calibration on a robot unit and updates the last-calibrated timestamp and operational status.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    model: reqStr(),
    capabilities: reqStr(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
