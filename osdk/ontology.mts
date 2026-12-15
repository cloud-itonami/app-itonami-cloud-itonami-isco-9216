import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9216 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAquacultureSite = defineObject({
  apiName: "AquacultureSite",
  displayName: "Aquaculture Site",
  pluralDisplayName: "Aquaculture Sites",
  description: "A physical fishery or aquaculture site managed by the scheduling practice, including water-body classification and production capacity.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    waterBodyType: str(),
    productionCapacityTons: dbl(),
    isActive: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewTaskRecord = defineObject({
  apiName: "CrewTaskRecord",
  displayName: "Crew Task Record",
  pluralDisplayName: "Crew Task Records",
  description: "An individual task assigned to a fishery or aquaculture labourer, tracked through the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priorityLevel: int(),
    isCompleted: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyLogisticsOrder = defineObject({
  apiName: "SupplyLogisticsOrder",
  displayName: "Supply Logistics Order",
  pluralDisplayName: "Supply Logistics Orders",
  description: "A procurement or delivery order for feedstock, equipment, or consumables needed at an aquaculture site.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    isDelivered: bool(),
    expectedDeliveryDate: ts(),
    siteId: str(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An approval or escalation record produced by the FisheryAquacultureGovernor during the decide phase of the actor pipeline.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    requiresHumanReview: bool(),
    reviewedAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerSafetyLedger = defineObject({
  apiName: "WorkerSafetyLedger",
  displayName: "Worker Safety Ledger",
  pluralDisplayName: "Worker Safety Ledgers",
  description: "An immutable audit-ledger entry recording safety events, incidents, or compliance checks at an aquaculture site.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventDescription: str(),
    severityScore: int(),
    isResolved: bool(),
    recordedAt: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasCrewTasks = defineLink({
  apiName: "siteHasCrewTasks",
  one: {
    object: objAquacultureSite,
    metadata: {
      apiName: "crewTasks",
      displayName: "crewTasks",
      pluralDisplayName: "crewTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteReceivesSupplyOrders = defineLink({
  apiName: "siteReceivesSupplyOrders",
  one: {
    object: objAquacultureSite,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLogisticsOrder,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkTaskRequiresGovernorApproval = defineLink({
  apiName: "taskRequiresGovernorApproval",
  one: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkSiteTracksSafetyEvents = defineLink({
  apiName: "siteTracksSafetyEvents",
  one: {
    object: objAquacultureSite,
    metadata: {
      apiName: "safetyLedgerEntries",
      displayName: "safetyLedgerEntries",
      pluralDisplayName: "safetyLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerSafetyLedger,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkApprovalCoversSupplyOrder = defineLink({
  apiName: "approvalCoversSupplyOrder",
  one: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "coveredOrders",
      displayName: "coveredOrders",
      pluralDisplayName: "coveredOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLogisticsOrder,
    metadata: {
      apiName: "approval",
      displayName: "approval",
      pluralDisplayName: "approval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const actionAssignCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskRecord,
  apiName: "assign-crew-task",
  displayName: "Assign Crew Task",
  description: "Creates a new crew task record and links it to the target aquaculture site for scheduling.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorReview = defineCreateObjectAction({
  objectType: objGovernorApprovalRecord,
  apiName: "submit-governor-review",
  displayName: "Submit Governor Review",
  description: "Submits a task or order for governor approval through the decide phase of the actor pipeline.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    requiresHumanReview: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyEvent = defineCreateObjectAction({
  objectType: objWorkerSafetyLedger,
  apiName: "log-safety-event",
  displayName: "Log Safety Event",
  description: "Records a safety incident or compliance check in the immutable worker safety ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventDescription: reqStr(),
    severityScore: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyLogisticsOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new supply logistics order for feedstock, equipment, or consumables at a site.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskRecord,
  apiName: "complete-crew-task",
  displayName: "Complete Crew Task",
  description: "Marks a crew task as completed and triggers the commit phase of the actor pipeline.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
