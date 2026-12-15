import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commissionInstallation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    commissioningId: {
      displayName: 'CommissioningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressureTestResult: {
      displayName: 'PressureTestResult';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    signedOffBy: {
      displayName: 'SignedOffBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    systemType: {
      displayName: 'SystemType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Formally commissions an installation after passing inspection; requires human sign-off for gas-line or pressure-system work.
   */
  export interface Params {
    readonly commissionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly commissioningId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureTestResult?: ActionParam.PrimitiveType<'double'> | null;

    readonly signedOffBy: ActionParam.PrimitiveType<'string'>;

    readonly systemType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally commissions an installation after passing inspection; requires human sign-off for gas-line or pressure-system work.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commissionInstallation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commissionInstallation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally commissions an installation after passing inspection; requires human sign-off for gas-line or pressure-system work.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} commissionedAt
 * @param {ActionParam.PrimitiveType<"string">} commissioningId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"double">} [pressureTestResult]
 * @param {ActionParam.PrimitiveType<"string">} signedOffBy
 * @param {ActionParam.PrimitiveType<"string">} systemType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commissionInstallation extends ActionDefinition<commissionInstallation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commissionInstallation';
    description: 'Formally commissions an installation after passing inspection; requires human sign-off for gas-line or pressure-system work.';
    displayName: 'Commission Installation';
    modifiedEntities: {
      CommissioningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commissionInstallation.ParamsDefinition;
    rid: 'ri.action.commission-installation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commission-installation';

    signatures: commissionInstallation.Signatures;
  };
  apiName: 'commissionInstallation';
  type: 'action';
  unsanitizedApiName: 'commission-installation';
  osdkMetadata: typeof $osdkMetadata;
}

export const commissionInstallation: commissionInstallation = {
  apiName: 'commissionInstallation',
  type: 'action',
  unsanitizedApiName: 'commission-installation',
  osdkMetadata: $osdkMetadata,
};
