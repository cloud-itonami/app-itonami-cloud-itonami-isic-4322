import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstallationJob } from './InstallationJob.js';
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

export namespace CommissioningRecord {
  export type PropertyKeys =
    | 'commissionedAt'
    | 'commissioningId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFinal'
    | 'jobId'
    | 'pressureTestResult'
    | 'signedOffBy'
    | 'systemType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly jobs: $SingleLinkAccessor<InstallationJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionedAt'
     */
    readonly commissionedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommissioningId'
     */
    readonly commissioningId: $PropType['string'];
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
     *   display name: 'IsFinal'
     */
    readonly isFinal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureTestResult'
     */
    readonly pressureTestResult: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignedOffBy'
     */
    readonly signedOffBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SystemType'
     */
    readonly systemType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CommissioningRecord, CommissioningRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = $Osdk.Instance<CommissioningRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommissioningRecord.Props = keyof CommissioningRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommissioningRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommissioningRecord';
  primaryKeyApiName: 'commissioningId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommissioningRecord.ObjectSet;
    props: CommissioningRecord.Props;
    linksType: CommissioningRecord.Links;
    strictProps: CommissioningRecord.StrictProps;
    requiredProps: 'commissioningId';
    apiName: 'CommissioningRecord';
    description: 'A record confirming that an installation has been tested, verified, and formally commissioned.';
    displayName: 'Commissioning Record';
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
      jobs: $ObjectMetadata.Link<InstallationJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commissioningId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionedAt'
       */
      commissionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissioningId'
       */
      commissioningId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsFinal'
       */
      isFinal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureTestResult'
       */
      pressureTestResult: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignedOffBy'
       */
      signedOffBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemType'
       */
      systemType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CommissioningRecord';
    status: 'ACTIVE';
    titleProperty: 'commissioningId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommissioningRecord = {
  type: 'object',
  apiName: 'CommissioningRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commissioningId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommissioningRecord',
  },
} satisfies CommissioningRecord & { internalDoNotUseMetadata: { rid: string } } as CommissioningRecord;
