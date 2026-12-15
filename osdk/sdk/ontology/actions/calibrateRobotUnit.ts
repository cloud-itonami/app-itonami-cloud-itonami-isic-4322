import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateRobotUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilities: {
      displayName: 'Capabilities';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    model: {
      displayName: 'Model';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalJobsCompleted: {
      displayName: 'TotalJobsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Performs calibration on a robot unit and updates the last-calibrated timestamp and operational status.
   */
  export interface Params {
    readonly capabilities: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibratedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly model: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly totalJobsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs calibration on a robot unit and updates the last-calibrated timestamp and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateRobotUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateRobotUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs calibration on a robot unit and updates the last-calibrated timestamp and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilities
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibratedAt
 * @param {ActionParam.PrimitiveType<"string">} model
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"integer">} [totalJobsCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateRobotUnit extends ActionDefinition<calibrateRobotUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateRobotUnit';
    description: 'Performs calibration on a robot unit and updates the last-calibrated timestamp and operational status.';
    displayName: 'Calibrate Robot Unit';
    modifiedEntities: {
      RobotUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateRobotUnit.ParamsDefinition;
    rid: 'ri.action.calibrate-robot-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-robot-unit';

    signatures: calibrateRobotUnit.Signatures;
  };
  apiName: 'calibrateRobotUnit';
  type: 'action';
  unsanitizedApiName: 'calibrate-robot-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateRobotUnit: calibrateRobotUnit = {
  apiName: 'calibrateRobotUnit',
  type: 'action',
  unsanitizedApiName: 'calibrate-robot-unit',
  osdkMetadata: $osdkMetadata,
};
