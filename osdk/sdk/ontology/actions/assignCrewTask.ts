import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewTask {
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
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
   * Creates a new crew task record and links it to the target aquaculture site for scheduling.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new crew task record and links it to the target aquaculture site for scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new crew task record and links it to the target aquaculture site for scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} priorityLevel
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewTask extends ActionDefinition<assignCrewTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewTask';
    description: 'Creates a new crew task record and links it to the target aquaculture site for scheduling.';
    displayName: 'Assign Crew Task';
    modifiedEntities: {
      CrewTaskRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewTask.ParamsDefinition;
    rid: 'ri.action.assign-crew-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-task';

    signatures: assignCrewTask.Signatures;
  };
  apiName: 'assignCrewTask';
  type: 'action';
  unsanitizedApiName: 'assign-crew-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewTask: assignCrewTask = {
  apiName: 'assignCrewTask',
  type: 'action',
  unsanitizedApiName: 'assign-crew-task',
  osdkMetadata: $osdkMetadata,
};
