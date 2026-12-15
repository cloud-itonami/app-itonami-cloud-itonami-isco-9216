import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitGovernorReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    governorRationale: {
      displayName: 'GovernorRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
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
   * Submits a task or order for governor approval through the decide phase of the actor pipeline.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRationale: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanReview: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a task or order for governor approval through the decide phase of the actor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitGovernorReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitGovernorReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a task or order for governor approval through the decide phase of the actor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRationale
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanReview
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitGovernorReview extends ActionDefinition<submitGovernorReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitGovernorReview';
    description: 'Submits a task or order for governor approval through the decide phase of the actor pipeline.';
    displayName: 'Submit Governor Review';
    modifiedEntities: {
      GovernorApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitGovernorReview.ParamsDefinition;
    rid: 'ri.action.submit-governor-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-governor-review';

    signatures: submitGovernorReview.Signatures;
  };
  apiName: 'submitGovernorReview';
  type: 'action';
  unsanitizedApiName: 'submit-governor-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitGovernorReview: submitGovernorReview = {
  apiName: 'submitGovernorReview',
  type: 'action',
  unsanitizedApiName: 'submit-governor-review',
  osdkMetadata: $osdkMetadata,
};
