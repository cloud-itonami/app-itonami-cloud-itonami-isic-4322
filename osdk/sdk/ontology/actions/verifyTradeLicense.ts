import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyTradeLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseeName: {
      displayName: 'LicenseeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseId: {
      displayName: 'LicenseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tradeCategory: {
      displayName: 'TradeCategory';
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validTo: {
      displayName: 'ValidTo';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Validates a trade license against the issuing authority and updates verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseeName: ActionParam.PrimitiveType<'string'>;

    readonly licenseId: ActionParam.PrimitiveType<'string'>;

    readonly tradeCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly validTo?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates a trade license against the issuing authority and updates verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyTradeLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyTradeLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates a trade license against the issuing authority and updates verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} licenseeName
 * @param {ActionParam.PrimitiveType<"string">} licenseId
 * @param {ActionParam.PrimitiveType<"string">} tradeCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [validTo]
 */
export interface verifyTradeLicense extends ActionDefinition<verifyTradeLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyTradeLicense';
    description: 'Validates a trade license against the issuing authority and updates verification status.';
    displayName: 'Verify Trade License';
    modifiedEntities: {
      TradeLicense: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyTradeLicense.ParamsDefinition;
    rid: 'ri.action.verify-trade-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-trade-license';

    signatures: verifyTradeLicense.Signatures;
  };
  apiName: 'verifyTradeLicense';
  type: 'action';
  unsanitizedApiName: 'verify-trade-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyTradeLicense: verifyTradeLicense = {
  apiName: 'verifyTradeLicense',
  type: 'action',
  unsanitizedApiName: 'verify-trade-license',
  osdkMetadata: $osdkMetadata,
};
