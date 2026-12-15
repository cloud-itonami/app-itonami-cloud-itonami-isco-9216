import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AquacultureSite } from './AquacultureSite.js';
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

export namespace WorkerSafetyLedger {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eventDescription'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResolved'
    | 'ledgerEntryId'
    | 'recordedAt'
    | 'severityScore'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly site: $SingleLinkAccessor<AquacultureSite>;
  }

  export interface Props {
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
     *   display name: 'EventDescription'
     */
    readonly eventDescription: $PropType['string'] | undefined;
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
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityScore'
     */
    readonly severityScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WorkerSafetyLedger, WorkerSafetyLedger.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerSafetyLedger.Props = keyof WorkerSafetyLedger.Props,
  > = $Osdk.Instance<WorkerSafetyLedger, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerSafetyLedger.Props = keyof WorkerSafetyLedger.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkerSafetyLedger extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkerSafetyLedger';
  primaryKeyApiName: 'ledgerEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkerSafetyLedger.ObjectSet;
    props: WorkerSafetyLedger.Props;
    linksType: WorkerSafetyLedger.Links;
    strictProps: WorkerSafetyLedger.StrictProps;
    requiredProps: 'ledgerEntryId';
    apiName: 'WorkerSafetyLedger';
    description: 'An immutable audit-ledger entry recording safety events, incidents, or compliance checks at an aquaculture site.';
    displayName: 'Worker Safety Ledger';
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
      site: $ObjectMetadata.Link<AquacultureSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ledgerEntryId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EventDescription'
       */
      eventDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityScore'
       */
      severityScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.WorkerSafetyLedger';
    status: 'ACTIVE';
    titleProperty: 'ledgerEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkerSafetyLedger = {
  type: 'object',
  apiName: 'WorkerSafetyLedger',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ledgerEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkerSafetyLedger',
  },
} satisfies WorkerSafetyLedger & { internalDoNotUseMetadata: { rid: string } } as WorkerSafetyLedger;
