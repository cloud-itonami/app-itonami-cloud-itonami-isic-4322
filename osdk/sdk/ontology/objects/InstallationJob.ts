import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstallationPermit } from './InstallationPermit.js';
import type { InspectionRecord } from './InspectionRecord.js';
import type { CommissioningRecord } from './CommissioningRecord.js';
import type { TradeLicense } from './TradeLicense.js';
import type { RobotUnit } from './RobotUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace InstallationJob {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isGovernorApproved'
    | 'jobId'
    | 'licenseId'
    | 'phase'
    | 'riskLevel'
    | 'robotId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly commissioning: CommissioningRecord.ObjectSet;
    readonly inspections: InspectionRecord.ObjectSet;
    readonly license: $SingleLinkAccessor<TradeLicense>;
    readonly permit: InstallationPermit.ObjectSet;
    readonly robot: $SingleLinkAccessor<RobotUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGovernorApproved'
     */
    readonly isGovernorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LicenseId'
     */
    readonly licenseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Phase'
     */
    readonly phase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InstallationJob, InstallationJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationJob.Props = keyof InstallationJob.Props,
  > = $Osdk.Instance<InstallationJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationJob.Props = keyof InstallationJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstallationJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstallationJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstallationJob.ObjectSet;
    props: InstallationJob.Props;
    linksType: InstallationJob.Links;
    strictProps: InstallationJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'InstallationJob';
    description: 'A discrete plumbing or HVAC installation task assigned to a robot and governed by the Plumbing Trade Governor.';
    displayName: 'Installation Job';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      commissioning: $ObjectMetadata.Link<CommissioningRecord, true>;
      inspections: $ObjectMetadata.Link<InspectionRecord, true>;
      license: $ObjectMetadata.Link<TradeLicense, false>;
      permit: $ObjectMetadata.Link<InstallationPermit, true>;
      robot: $ObjectMetadata.Link<RobotUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGovernorApproved'
       */
      isGovernorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseId'
       */
      licenseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Phase'
       */
      phase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.InstallationJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstallationJob = {
  type: 'object',
  apiName: 'InstallationJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstallationJob',
  },
} satisfies InstallationJob & { internalDoNotUseMetadata: { rid: string } } as InstallationJob;
