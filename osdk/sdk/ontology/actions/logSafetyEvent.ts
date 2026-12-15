import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSafetyEvent {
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
    eventDescription: {
      displayName: 'EventDescription';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityScore: {
      displayName: 'SeverityScore';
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
   * Records a safety incident or compliance check in the immutable worker safety ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityScore: ActionParam.PrimitiveType<'integer'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a safety incident or compliance check in the immutable worker safety ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSafetyEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSafetyEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a safety incident or compliance check in the immutable worker safety ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"integer">} severityScore
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSafetyEvent extends ActionDefinition<logSafetyEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSafetyEvent';
    description: 'Records a safety incident or compliance check in the immutable worker safety ledger.';
    displayName: 'Log Safety Event';
    modifiedEntities: {
      WorkerSafetyLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: logSafetyEvent.ParamsDefinition;
    rid: 'ri.action.log-safety-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-safety-event';

    signatures: logSafetyEvent.Signatures;
  };
  apiName: 'logSafetyEvent';
  type: 'action';
  unsanitizedApiName: 'log-safety-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSafetyEvent: logSafetyEvent = {
  apiName: 'logSafetyEvent',
  type: 'action',
  unsanitizedApiName: 'log-safety-event',
  osdkMetadata: $osdkMetadata,
};
