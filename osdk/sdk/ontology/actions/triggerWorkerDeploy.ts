import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerWorkerDeploy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildStatus: {
      displayName: 'BuildStatus';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentTarget: {
      displayName: 'DeploymentTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    wasmCompiled: {
      displayName: 'WasmCompiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a new deployment of the appview Worker for a BIM project.
   */
  export interface Params {
    readonly buildStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentTarget: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmCompiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new deployment of the appview Worker for a BIM project.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerWorkerDeploy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerWorkerDeploy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new deployment of the appview Worker for a BIM project.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentTarget
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [wasmCompiled]
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface triggerWorkerDeploy extends ActionDefinition<triggerWorkerDeploy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerWorkerDeploy';
    description: 'Initiates a new deployment of the appview Worker for a BIM project.';
    displayName: 'Trigger Worker Deploy';
    modifiedEntities: {
      WorkerDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerWorkerDeploy.ParamsDefinition;
    rid: 'ri.action.trigger-worker-deploy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-worker-deploy';

    signatures: triggerWorkerDeploy.Signatures;
  };
  apiName: 'triggerWorkerDeploy';
  type: 'action';
  unsanitizedApiName: 'trigger-worker-deploy';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerWorkerDeploy: triggerWorkerDeploy = {
  apiName: 'triggerWorkerDeploy',
  type: 'action',
  unsanitizedApiName: 'trigger-worker-deploy',
  osdkMetadata: $osdkMetadata,
};
