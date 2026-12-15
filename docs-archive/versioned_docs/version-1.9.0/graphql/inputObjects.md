---
id: inputObjects
title: Input objects
slug: inputObjects
sidebar_position: 7
---

## AcceptRoleInput

Input provided when accepting a DataHub role using an invite token

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
inviteToken<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The token needed to accept the role</p>
</td>
</tr>
</tbody>
</table>

## ActorFilterInput

Input required when creating or updating an Access Policies Determines which actors the Policy applies to

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
users<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>A disjunctive set of users to apply the policy to</p>
</td>
</tr>
<tr>
<td>
groups<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>A disjunctive set of groups to apply the policy to</p>
</td>
</tr>
<tr>
<td>
resourceOwners<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the filter should return TRUE for owners of a particular resource
Only applies to policies of type METADATA, which have a resource associated with them</p>
</td>
</tr>
<tr>
<td>
resourceOwnersTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Set of OwnershipTypes to apply the policy to (if resourceOwners field is set to True)</p>
</td>
</tr>
<tr>
<td>
allUsers<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the filter should apply to all users</p>
</td>
</tr>
<tr>
<td>
allGroups<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the filter should apply to all groups</p>
</td>
</tr>
</tbody>
</table>

## AddBusinessAttributeInput

Input required to attach Business Attribute
If businessAttributeUrn is null, then it will remove the business attribute from the resource

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
businessAttributeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the business attribute to add</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput!]!</code></a>
</td>
<td>
<p>resource urns to add the business attribute to</p>
</td>
</tr>
</tbody>
</table>

## AddGroupMembersInput

Input required to add members to an external DataHub group

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
groupUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The group to add members to</p>
</td>
</tr>
<tr>
<td>
userUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The members to add to the group</p>
</td>
</tr>
</tbody>
</table>

## AddLinkInput

Input provided when adding the association between a Metadata Entity and a Link

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
linkUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The url of the link to add or remove</p>
</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A label to attach to the link</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach the link to, for example a dataset urn</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#linksettingsinput"><code>LinkSettingsInput</code></a>
</td>
<td>
<p>Optional settings input for this link</p>
</td>
</tr>
</tbody>
</table>

## AddNativeGroupMembersInput

Input required to add members to a native DataHub group

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
groupUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The group to add members to</p>
</td>
</tr>
<tr>
<td>
userUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The members to add to the group</p>
</td>
</tr>
</tbody>
</table>

## AddOwnerInput

Input provided when adding the association between a Metadata Entity and an user or group owner

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownerUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Owner to add or remove</p>
</td>
</tr>
<tr>
<td>
ownerEntityType<br />
<a href="/docs/graphql/enums#ownerentitytype"><code>OwnerEntityType!</code></a>
</td>
<td>
<p>The owner type, either a user or group</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#ownershiptype"><code>OwnershipType</code></a>
</td>
<td>
<blockquote>Deprecated: No longer supported</blockquote>

<p>The ownership type for the new owner. If none is provided, then a new NONE will be added.
Deprecated - Use ownershipTypeUrn field instead.</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the ownership type entity.</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach or remove the owner from, for example a dataset urn</p>
</td>
</tr>
</tbody>
</table>

## AddOwnersInput

Input provided when adding multiple associations between a Metadata Entity and an user or group owner

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owners<br />
<a href="/docs/graphql/inputObjects#ownerinput"><code>[OwnerInput!]!</code></a>
</td>
<td>
<p>The primary key of the Owner to add or remove</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach or remove the owner from, for example a dataset urn</p>
</td>
</tr>
</tbody>
</table>

## AddTagsInput

Input provided when adding tags to an asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tagUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Tags</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target Metadata Entity to add or remove the Tag to</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Tag to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to attach the Tag to</p>
</td>
</tr>
</tbody>
</table>

## AddTermsInput

Input provided when adding Terms to an asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
termUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Glossary Term to add or remove</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target Metadata Entity to add or remove the Glossary Term from</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Glossary Term to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to attach the Glossary Term to</p>
</td>
</tr>
</tbody>
</table>

## AggregateAcrossEntitiesInput

Input arguments for a full text search query across entities to get aggregations

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be searched. If this is not provided, all entities will be searched.</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The query string</p>
</td>
</tr>
<tr>
<td>
facets<br />
<a href="/docs/graphql/scalars#string"><code>[String]</code></a>
</td>
<td>
<p>The list of facets to get aggregations for. If list is empty or null, get aggregations for all facets
Sub-aggregations can be specified with the unicode character ␞ (U+241E) as a delimiter between the subtypes.
e.g. _entityType␞owners</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
</tbody>
</table>

## AllowedValueInput

An input entry for an allowed value for a structured property

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
stringValue<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The allowed string value if the value is of type string
Either this or numberValue is required.</p>
</td>
</tr>
<tr>
<td>
numberValue<br />
<a href="/docs/graphql/scalars#float"><code>Float</code></a>
</td>
<td>
<p>The allowed number value if the value is of type number.
Either this or stringValue is required.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The description of this allowed value</p>
</td>
</tr>
</tbody>
</table>

## AndFilterInput

A list of disjunctive criterion for the filter. (or operation to combine filters)

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
and<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>A list of and criteria the filter applies to the query</p>
</td>
</tr>
</tbody>
</table>

## ApplicationEntitiesInput

Input required to fetch the entities inside of a Application.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional query filter for particular entities inside the Application</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of entities to include in result set</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
</tbody>
</table>

## ArrayPrimaryKeyInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
arrayField<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
keys<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## AspectParams

Params to configure what list of aspects should be fetched by the aspects property

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
autoRenderOnly<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Only fetch auto render aspects</p>
</td>
</tr>
<tr>
<td>
aspectNames<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Fetch using aspect names
If absent, returns all aspects matching other inputs</p>
</td>
</tr>
</tbody>
</table>

## AssertionResultErrorInput

Input for reporting an Error during Assertion Run

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#assertionresulterrortype"><code>AssertionResultErrorType!</code></a>
</td>
<td>
<p>The type of error encountered</p>
</td>
</tr>
<tr>
<td>
message<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The error message with details of error encountered</p>
</td>
</tr>
</tbody>
</table>

## AssertionResultInput

Input for reporting result of the assertion

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
timestampMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional: Provide a timestamp associated with the run event. If not provided, one will be generated for you based
on the current time.</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#assertionresulttype"><code>AssertionResultType!</code></a>
</td>
<td>
<p>The final result of assertion, e.g. either SUCCESS or FAILURE.</p>
</td>
</tr>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>
<p>Additional metadata representing about the native results of the assertion.
These will be displayed alongside the result.
It should be used to capture additional context that is useful for the user.</p>
</td>
</tr>
<tr>
<td>
externalUrl<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Native platform URL of the Assertion Run Event</p>
</td>
</tr>
<tr>
<td>
error<br />
<a href="/docs/graphql/inputObjects#assertionresulterrorinput"><code>AssertionResultErrorInput</code></a>
</td>
<td>
<p>Error details, if type is ERROR</p>
</td>
</tr>
<tr>
<td>
severity<br />
<a href="/docs/graphql/enums#assertionresultseverity"><code>AssertionResultSeverity</code></a>
</td>
<td>
<p>The severity of a failure result. Only meaningful when type is FAILURE.
Indicates how far the observed value deviated from the expected bounds.
Ignored for SUCCESS and ERROR result types.</p>
</td>
</tr>
</tbody>
</table>

## AssertionStdParameterInput

Input for a single AssertionStdParameter.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The parameter value</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#assertionstdparametertype"><code>AssertionStdParameterType!</code></a>
</td>
<td>
<p>The type of the parameter</p>
</td>
</tr>
</tbody>
</table>

## AssertionStdParametersInput

Input for AssertionStdParameters.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
value<br />
<a href="/docs/graphql/inputObjects#assertionstdparameterinput"><code>AssertionStdParameterInput</code></a>
</td>
<td>
<p>The value parameter of an assertion</p>
</td>
</tr>
<tr>
<td>
maxValue<br />
<a href="/docs/graphql/inputObjects#assertionstdparameterinput"><code>AssertionStdParameterInput</code></a>
</td>
<td>
<p>The maxValue parameter of an assertion</p>
</td>
</tr>
<tr>
<td>
minValue<br />
<a href="/docs/graphql/inputObjects#assertionstdparameterinput"><code>AssertionStdParameterInput</code></a>
</td>
<td>
<p>The minValue parameter of an assertion</p>
</td>
</tr>
</tbody>
</table>

## AssetCollectionModuleParamsInput

Input for the params required if the module is type ASSET_COLLECTION

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assetUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The list of asset urns for the asset collection module</p>
</td>
</tr>
<tr>
<td>
dynamicFilterJson<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional dynamic filters</p>
<p>The stringified json representing the logical predicate built in the UI to select assets.
This predicate is turned into orFilters to send through graphql since graphql doesn&#39;t support
arbitrary nesting. This string is used to restore the UI for this logical predicate.</p>
</td>
</tr>
</tbody>
</table>

## AutoCompleteInput

Input for performing an auto completion query against a single Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType</code></a>
</td>
<td>
<p>Entity type to be autocompleted against</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The raw query string</p>
</td>
</tr>
<tr>
<td>
field<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional entity field name to autocomplete on</p>
</td>
</tr>
<tr>
<td>
limit<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of autocomplete results to be returned</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Faceted filters applied to autocomplete results</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
</tbody>
</table>

## AutoCompleteMultipleInput

Input for performing an auto completion query against a a set of Metadata Entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be autocompleted against
Optional, if none supplied, all searchable types will be autocompleted against</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The raw query string</p>
</td>
</tr>
<tr>
<td>
field<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional field to autocomplete against</p>
</td>
</tr>
<tr>
<td>
limit<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of autocomplete results</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Faceted filters applied to autocomplete results</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
</tbody>
</table>

## BatchAddOwnersInput

Input provided when adding owners to a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owners<br />
<a href="/docs/graphql/inputObjects#ownerinput"><code>[OwnerInput!]!</code></a>
</td>
<td>
<p>The primary key of the owners</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The ownership type to remove, optional. By default will remove regardless of ownership type.</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to attach the owners to</p>
</td>
</tr>
</tbody>
</table>

## BatchAddTagsInput

Input provided when adding tags to a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tagUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Tags</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput!]!</code></a>
</td>
<td>
<p>The target assets to attach the tags to</p>
</td>
</tr>
</tbody>
</table>

## BatchAddTermsInput

Input provided when adding glossary terms to a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
termUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Glossary Terms</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to attach the glossary terms to</p>
</td>
</tr>
</tbody>
</table>

## BatchAssignFormInput

Input for batch assigning a form to different entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
formUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form being assigned to entities</p>
</td>
</tr>
<tr>
<td>
entityUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The entities that this form is being assigned to</p>
</td>
</tr>
</tbody>
</table>

## BatchAssignRoleInput

Input provided when batch assigning a role to a list of users

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
roleUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the role to assign to the actors. If undefined, will remove the role.</p>
</td>
</tr>
<tr>
<td>
actors<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the actors to assign the role to</p>
</td>
</tr>
</tbody>
</table>

## BatchDatasetUpdateInput

Arguments provided to batch update Dataset entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Primary key of the Dataset to which the update will be applied</p>
</td>
</tr>
<tr>
<td>
update<br />
<a href="/docs/graphql/inputObjects#datasetupdateinput"><code>DatasetUpdateInput!</code></a>
</td>
<td>
<p>Arguments provided to update the Dataset</p>
</td>
</tr>
</tbody>
</table>

## BatchGetStepStatesInput

Input arguments required for fetching step states

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ids<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The unique ids for the steps to retrieve</p>
</td>
</tr>
</tbody>
</table>

## BatchRemoveFormInput

Input for batch removing a form from different entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
formUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form being removed from entities</p>
</td>
</tr>
<tr>
<td>
entityUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The entities that this form is being removed from</p>
</td>
</tr>
</tbody>
</table>

## BatchRemoveOwnersInput

Input provided when removing owners from a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownerUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the owners</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The ownership type to remove, optional. By default will remove regardless of ownership type.</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to remove the owners from</p>
</td>
</tr>
</tbody>
</table>

## BatchRemoveTagsInput

Input provided when removing tags from a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tagUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Tags</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to remove the tags from</p>
</td>
</tr>
</tbody>
</table>

## BatchRemoveTermsInput

Input provided when removing glossary terms from a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
termUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Glossary Terms</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to remove the glossary terms from</p>
</td>
</tr>
</tbody>
</table>

## BatchSetApplicationInput

Input properties required for batch setting a Application on other entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
applicationUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the application you are setting on a group of resources.
If this is null, the Application will be unset for the given resources.</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the entities the given application should be set on</p>
</td>
</tr>
</tbody>
</table>

## BatchSetDataProductInput

Input properties required for batch setting a DataProduct on other entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
dataProductUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the data product you are setting on a group of resources.
If this is null, the Data Product will be unset for the given resources.</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the entities the given data product should be set on</p>
</td>
</tr>
</tbody>
</table>

## BatchSetDataProductsInput

Input for batch adding/removing assets to/from multiple data products.
Available when multipleDataProductsPerAsset feature flag is enabled.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
dataProductUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the data products to add/remove assets to/from</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the entities (assets) to add/remove</p>
</td>
</tr>
</tbody>
</table>

## BatchSetDomainInput

Input provided when adding tags to a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
domainUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The primary key of the Domain, or null if the domain will be unset</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput!]!</code></a>
</td>
<td>
<p>The target assets to attach the Domain</p>
</td>
</tr>
</tbody>
</table>

## BatchUnsetApplicationInput

Input properties required for batch unsetting a specific Application from entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
applicationUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the application to be removed from the resources</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the entities the given application should be removed from</p>
</td>
</tr>
</tbody>
</table>

## BatchUpdateDeprecationInput

Input provided when updating the deprecation status for a batch of assets.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
deprecated<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the Entity is marked as deprecated.</p>
</td>
</tr>
<tr>
<td>
decommissionTime<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional - The time user plan to decommission this entity</p>
</td>
</tr>
<tr>
<td>
note<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - Additional information about the entity deprecation plan</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcerefinput"><code>[ResourceRefInput]!</code></a>
</td>
<td>
<p>The target assets to attach the tags to</p>
</td>
</tr>
<tr>
<td>
replacement<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - URN to replace the entity with</p>
</td>
</tr>
</tbody>
</table>

## BatchUpdateSoftDeletedInput

Input provided when updating the soft-deleted status for a batch of assets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the assets to soft delete</p>
</td>
</tr>
<tr>
<td>
deleted<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether to mark the asset as soft-deleted (hidden)</p>
</td>
</tr>
</tbody>
</table>

## BatchUpdateStepStatesInput

Input arguments required for updating step states

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
states<br />
<a href="/docs/graphql/inputObjects#stepstateinput"><code>[StepStateInput!]!</code></a>
</td>
<td>
<p>Set of step states. If the id does not exist, it will be created.</p>
</td>
</tr>
</tbody>
</table>

## BrowseInput

Input required for browse queries

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>The browse entity type</p>
</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The browse path</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting point of paginated results</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<blockquote>Deprecated: Use `orFilters`- they are more expressive</blockquote>

<p>Deprecated in favor of the more expressive orFilters field
Facet filters to apply to search results. These will be &#39;AND&#39;-ed together.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
</tbody>
</table>

## BrowsePathsInput

Inputs for fetching the browse paths for a Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>The browse entity type</p>
</td>
</tr>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The entity urn</p>
</td>
</tr>
</tbody>
</table>

## BrowseV2Input

Input required for browse queries

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType</code></a>
</td>
<td>
<p>The browse entity type - deprecated use types instead</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>The browse entity type - deprecated use types instead. If not provided, all types will be used.</p>
</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The browse path V2 - a list with each entry being part of the browse path V2</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting point of paginated results</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The search query string</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
</tbody>
</table>

## BulkEntityDataProductsInput

Input for fetching the Data Products containing a set of entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The urns of the entities to fetch Data Products for</p>
</td>
</tr>
</tbody>
</table>

## BusinessAttributeInfoInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>name of the business attribute</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>description of business attribute</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#schemafielddatatype"><code>SchemaFieldDataType</code></a>
</td>
<td>
<p>Platform independent field type of the field</p>
</td>
</tr>
</tbody>
</table>

## CancelIngestionExecutionRequestInput

Input for cancelling an execution request input

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ingestionSourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the ingestion source</p>
</td>
</tr>
<tr>
<td>
executionRequestUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the specific execution request to cancel</p>
</td>
</tr>
</tbody>
</table>

## ChartEditablePropertiesUpdate

Update to writable Chart fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Chart</p>
</td>
</tr>
</tbody>
</table>

## ChartUpdateInput

Arguments provided to update a Chart Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Deprecated, use tags field instead
Update to global tags</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#charteditablepropertiesupdate"><code>ChartEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## ColumnMappingInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
parentFieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The parent (logical) column field path.</p>
</td>
</tr>
<tr>
<td>
childFieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The child (physical) column field path it maps to.</p>
</td>
</tr>
</tbody>
</table>

## ContainerEntitiesInput

Input required to fetch the entities inside of a container.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional query filter for particular entities inside the container</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of entities to include in result set</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
</tbody>
</table>

## CorpGroupUpdateInput

Arguments provided to update a CorpGroup Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>DataHub description of the group</p>
</td>
</tr>
<tr>
<td>
slack<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Slack handle for the group</p>
</td>
</tr>
<tr>
<td>
email<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Email address for the group</p>
</td>
</tr>
<tr>
<td>
pictureLink<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A URL which points to a picture which user wants to set as a profile photo</p>
</td>
</tr>
</tbody>
</table>

## CorpUserUpdateInput

Arguments provided to update a CorpUser Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
displayName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Display name to show on DataHub</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Title to show on DataHub</p>
</td>
</tr>
<tr>
<td>
aboutMe<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>About me section of the user</p>
</td>
</tr>
<tr>
<td>
teams<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Teams that the user belongs to</p>
</td>
</tr>
<tr>
<td>
skills<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Skills that the user possesses</p>
</td>
</tr>
<tr>
<td>
pictureLink<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A URL which points to a picture which user wants to set as a profile photo</p>
</td>
</tr>
<tr>
<td>
slack<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The slack handle of the user</p>
</td>
</tr>
<tr>
<td>
phone<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Phone number for the user</p>
</td>
</tr>
<tr>
<td>
email<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Email address for the user</p>
</td>
</tr>
<tr>
<td>
platformUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The platforms that the user frequently works with</p>
</td>
</tr>
<tr>
<td>
personaUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The user&#39;s persona urn&quot;</p>
</td>
</tr>
</tbody>
</table>

## CreateAccessTokenInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#accesstokentype"><code>AccessTokenType!</code></a>
</td>
<td>
<p>The type of the Access Token.</p>
</td>
</tr>
<tr>
<td>
actorUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The actor associated with the Access Token.</p>
</td>
</tr>
<tr>
<td>
duration<br />
<a href="/docs/graphql/enums#accesstokenduration"><code>AccessTokenDuration</code></a>
</td>
<td>
<p>The duration for which the Access Token is valid.
Exactly one of duration or durationIso must be provided.
Use NO_EXPIRY only when allowNoExpiry is enabled.</p>
</td>
</tr>
<tr>
<td>
durationIso<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>ISO-8601 duration for which the Access Token is valid (e.g. P30D, PT1H, P1Y).
Exactly one of duration or durationIso must be provided. Not used for never-expire.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the token to be generated.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description of the token if defined.</p>
</td>
</tr>
</tbody>
</table>

## CreateApplicationInput

Input required for creating a Application.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#createapplicationpropertiesinput"><code>CreateApplicationPropertiesInput!</code></a>
</td>
<td>
<p>Properties about the Application</p>
</td>
</tr>
<tr>
<td>
domainUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An Optional Domain</p>
</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional id for the new application</p>
</td>
</tr>
<tr>
<td>
shouldAddCreatorAsOwner<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to add the creator as an owner of the application. Defaults to true if not specified.</p>
</td>
</tr>
</tbody>
</table>

## CreateApplicationPropertiesInput

Input properties required for creating a Application

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A display name for the Application</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the Application</p>
</td>
</tr>
</tbody>
</table>

## CreateBusinessAttributeInput

Input required for creating a BusinessAttribute.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier. If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>name of the business attribute</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>description of business attribute</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#schemafielddatatype"><code>SchemaFieldDataType</code></a>
</td>
<td>
<p>Platform independent field type of the field</p>
</td>
</tr>
</tbody>
</table>

## CreateDataHubFileInput

Input for creating a DataHub file

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Unique id for the file (will be used to create the URN)</p>
</td>
</tr>
<tr>
<td>
storageKey<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The key for where this file is stored inside of the given bucket</p>
</td>
</tr>
<tr>
<td>
originalFileName<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The original filename as uploaded by the user</p>
</td>
</tr>
<tr>
<td>
mimeType<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>MIME type of the file (e.g., image/png, application/pdf)</p>
</td>
</tr>
<tr>
<td>
sizeInBytes<br />
<a href="/docs/graphql/scalars#long"><code>Long!</code></a>
</td>
<td>
<p>Size of the file in bytes</p>
</td>
</tr>
<tr>
<td>
scenario<br />
<a href="/docs/graphql/enums#uploaddownloadscenario"><code>UploadDownloadScenario!</code></a>
</td>
<td>
<p>The scenario/context in which this file was uploaded</p>
</td>
</tr>
<tr>
<td>
referencedByAsset<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional URN of the entity this file is associated with</p>
</td>
</tr>
<tr>
<td>
schemaField<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The dataset schema field urn this file is referenced by</p>
</td>
</tr>
<tr>
<td>
contentHash<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>SHA-256 hash of file contents</p>
</td>
</tr>
</tbody>
</table>

## CreateDataProductInput

Input required for creating a DataProduct.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#createdataproductpropertiesinput"><code>CreateDataProductPropertiesInput!</code></a>
</td>
<td>
<p>Properties about the Query</p>
</td>
</tr>
<tr>
<td>
domainUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Domain</p>
</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional id for the new data product</p>
</td>
</tr>
</tbody>
</table>

## CreateDataProductPropertiesInput

Input properties required for creating a DataProduct

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A display name for the DataProduct</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the DataProduct</p>
</td>
</tr>
<tr>
<td>
parentDataProduct<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional URN of the parent Data Product</p>
</td>
</tr>
</tbody>
</table>

## CreateDocumentInput

Input required to create a new Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier for the document.
If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
subType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional sub-type of the Document (e.g., &quot;FAQ&quot;, &quot;Tutorial&quot;, &quot;Reference&quot;).
If not provided, the document will have no type set.</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional title for the document</p>
</td>
</tr>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#documentstate"><code>DocumentState</code></a>
</td>
<td>
<p>Optional initial state of the document. Defaults to UNPUBLISHED if not provided.</p>
</td>
</tr>
<tr>
<td>
contents<br />
<a href="/docs/graphql/inputObjects#documentcontentinput"><code>DocumentContentInput!</code></a>
</td>
<td>
<p>Content of the Document</p>
</td>
</tr>
<tr>
<td>
owners<br />
<a href="/docs/graphql/inputObjects#ownerinput"><code>[OwnerInput!]</code></a>
</td>
<td>
<p>Optional owners for the document. If not provided, the creator is automatically added as an owner.</p>
</td>
</tr>
<tr>
<td>
parentDocument<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional URN of the parent document</p>
</td>
</tr>
<tr>
<td>
relatedAssets<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional URNs of related assets</p>
</td>
</tr>
<tr>
<td>
relatedDocuments<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional URNs of related documents</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#documentsettingsinput"><code>DocumentSettingsInput</code></a>
</td>
<td>
<p>Optional settings for the document. If not provided, defaults will be used.
Documents created from the UI sidebar will always have showInGlobalContext=true.
API/programmatic clients can set showInGlobalContext=false to create private context documents.</p>
</td>
</tr>
</tbody>
</table>

## CreateDomainInput

Input required to create a new Domain.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier for the domain. If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Display name for the Domain</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional description for the Domain</p>
</td>
</tr>
<tr>
<td>
parentDomain<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional parent domain urn for the domain</p>
</td>
</tr>
<tr>
<td>
owners<br />
<a href="/docs/graphql/inputObjects#ownerinput"><code>[OwnerInput!]</code></a>
</td>
<td>
<p>Optional - Add owners to the domain.
If not provided, we&#39;ll automatically assign the current actor as the owner.</p>
</td>
</tr>
</tbody>
</table>

## CreateDynamicFormAssignmentInput

Input for batch assigning a form to different entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
formUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form being assigned to entities that match some criteria</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]!</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters).
Entities that match this filter will have this form applied to them.
Currently, we only support a set of fields to filter on and they are:
(1) platform (2) subType (3) container (4) _entityType (5) domain</p>
</td>
</tr>
</tbody>
</table>

## CreateFormInput

Input for batch removing a form from different entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Advanced: Optionally provide an ID to create a form urn from</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the form being created</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional description of the form being created</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#formtype"><code>FormType</code></a>
</td>
<td>
<p>The type of this form, whether it&#39;s verification or completion. Default is completion.</p>
</td>
</tr>
<tr>
<td>
prompts<br />
<a href="/docs/graphql/inputObjects#createpromptinput"><code>[CreatePromptInput!]</code></a>
</td>
<td>
<p>The type of this form, whether it&#39;s verification or completion. Default is completion.</p>
</td>
</tr>
<tr>
<td>
actors<br />
<a href="/docs/graphql/inputObjects#formactorassignmentinput"><code>FormActorAssignmentInput</code></a>
</td>
<td>
<p>Information on how this form should be assigned to users/groups</p>
</td>
</tr>
</tbody>
</table>

## CreateGlossaryEntityInput

Input required to create a new Glossary Entity - a Node or a Term.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier for the domain. If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Display name for the Node or Term</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description for the Node or Term</p>
</td>
</tr>
<tr>
<td>
parentNode<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional parent node urn for the Glossary Node or Term</p>
</td>
</tr>
</tbody>
</table>

## CreateGroupInput

Input for creating a new group

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier for the group. If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The display name of the group</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The description of the group</p>
</td>
</tr>
</tbody>
</table>

## CreateIngestionExecutionRequestInput

Input for creating an execution request input

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ingestionSourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the ingestion source to execute</p>
</td>
</tr>
</tbody>
</table>

## CreateInviteTokenInput

Input provided when creating an invite token

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
roleUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the role to create the invite token for. Creating a link for a role requires the
Manage Policies privilege. Omit it to invite a user with no role, which requires only Manage User
Credentials.</p>
</td>
</tr>
</tbody>
</table>

## CreateLogicalModelInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The canonical name that forms the immutable dataset URN, e.g. &quot;my_domain.my_table&quot;.</p>
</td>
</tr>
<tr>
<td>
displayName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional human-facing display name. Defaults to the canonical name if omitted.</p>
</td>
</tr>
<tr>
<td>
env<br />
<a href="/docs/graphql/enums#fabrictype"><code>FabricType</code></a>
</td>
<td>
<p>The environment/fabric for the logical model. Defaults to PROD.</p>
</td>
</tr>
<tr>
<td>
platform<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional data platform URN to create the logical model on (e.g. a custom platform).
Defaults to `urn:li:dataPlatform:logical.`</p>
</td>
</tr>
<tr>
<td>
columns<br />
<a href="/docs/graphql/inputObjects#editableschemafieldinput"><code>[EditableSchemaFieldInput!]!</code></a>
</td>
<td>
<p>The columns (schema fields) of the logical model. Frozen after creation in the UI.</p>
</td>
</tr>
</tbody>
</table>

## CreateNativeUserResetTokenInput

Input required to generate a password reset token for a native user.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
userUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the user to reset the password of</p>
</td>
</tr>
</tbody>
</table>

## CreateOwnershipTypeInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the Custom Ownership Type</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The description of the Custom Ownership Type</p>
</td>
</tr>
</tbody>
</table>

## CreatePostInput

Input provided when creating a Post

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
postType<br />
<a href="/docs/graphql/enums#posttype"><code>PostType!</code></a>
</td>
<td>
<p>The type of post</p>
</td>
</tr>
<tr>
<td>
content<br />
<a href="/docs/graphql/inputObjects#updatepostcontentinput"><code>UpdatePostContentInput!</code></a>
</td>
<td>
<p>The content of the post</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional target URN for the post</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Tag to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional target subresource for the post</p>
</td>
</tr>
</tbody>
</table>

## CreatePromptInput

Input for creating form prompts

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Advanced: Optionally provide an ID to this prompt. All prompt IDs must be globally unique.</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The title of the prompt</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional description of the prompt</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#formprompttype"><code>FormPromptType!</code></a>
</td>
<td>
<p>The type of the prompt.</p>
</td>
</tr>
<tr>
<td>
structuredPropertyParams<br />
<a href="/docs/graphql/inputObjects#structuredpropertyparamsinput"><code>StructuredPropertyParamsInput</code></a>
</td>
<td>
<p>The params required if this prompt type is STRUCTURED_PROPERTY or FIELDS_STRUCTURED_PROPERTY</p>
</td>
</tr>
<tr>
<td>
required<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether this prompt will be required or not. Default is false.</p>
</td>
</tr>
</tbody>
</table>

## CreateQueryInput

Input required for creating a Query. Requires the 'Edit Queries' privilege for all query subjects.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#createquerypropertiesinput"><code>CreateQueryPropertiesInput!</code></a>
</td>
<td>
<p>Properties about the Query</p>
</td>
</tr>
<tr>
<td>
subjects<br />
<a href="/docs/graphql/inputObjects#createquerysubjectinput"><code>[CreateQuerySubjectInput!]!</code></a>
</td>
<td>
<p>Subjects for the query</p>
</td>
</tr>
</tbody>
</table>

## CreateQueryPropertiesInput

Input properties required for creating a Query

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional display name for the Query</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the Query</p>
</td>
</tr>
<tr>
<td>
statement<br />
<a href="/docs/graphql/inputObjects#querystatementinput"><code>QueryStatementInput!</code></a>
</td>
<td>
<p>The Query contents</p>
</td>
</tr>
</tbody>
</table>

## CreateQuerySubjectInput

Input required for creating a Query. For now, only datasets are supported.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
datasetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the dataset that is the subject of the query</p>
</td>
</tr>
</tbody>
</table>

## CreateSecretInput

Input arguments for creating a new Secret

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the secret for reference in ingestion recipes</p>
</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The value of the secret, to be encrypted and stored</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the secret</p>
</td>
</tr>
</tbody>
</table>

## CreateServiceAccountInput

Input arguments for creating a service account

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
displayName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional display name for the service account.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the service account.</p>
</td>
</tr>
</tbody>
</table>

## CreateStructuredPropertyInput

Input for creating a new structured property entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>(Advanced) An optional unique ID to use when creating the urn of this entity</p>
</td>
</tr>
<tr>
<td>
qualifiedName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The unique fully qualified name of this structured property, dot delimited.
This will be required to match the ID of this structured property.</p>
</td>
</tr>
<tr>
<td>
displayName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional display name for this property</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional description for this property</p>
</td>
</tr>
<tr>
<td>
immutable<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether the property will be mutable once it is applied or not. Default is false.</p>
</td>
</tr>
<tr>
<td>
valueType<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the value type that this structured property accepts.
For example: `urn:li:dataType:datahub.string` or `urn:li:dataType:datahub.date`</p>
</td>
</tr>
<tr>
<td>
typeQualifier<br />
<a href="/docs/graphql/inputObjects#typequalifierinput"><code>TypeQualifierInput</code></a>
</td>
<td>
<p>The optional input for specifying specific entity types as values</p>
</td>
</tr>
<tr>
<td>
allowedValues<br />
<a href="/docs/graphql/inputObjects#allowedvalueinput"><code>[AllowedValueInput!]</code></a>
</td>
<td>
<p>The optional input for specifying a list of allowed values</p>
</td>
</tr>
<tr>
<td>
cardinality<br />
<a href="/docs/graphql/enums#propertycardinality"><code>PropertyCardinality</code></a>
</td>
<td>
<p>The optional input for specifying if one or multiple values can be applied.
Default is one value (single cardinality)</p>
</td>
</tr>
<tr>
<td>
entityTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The list of entity types that this property can be applied to.
For example: [&quot;`urn:li:entityType:datahub.dataset`&quot;]</p>
</td>
</tr>
<tr>
<td>
allowedPlatforms<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>An optional list of data platform urns that this property is restricted to.
If not provided, the property can be applied to entities on any data platform.
For example: [&quot;`urn:li:dataPlatform:glue`&quot;, &quot;`urn:li:dataPlatform:redshift`&quot;]</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#structuredpropertysettingsinput"><code>StructuredPropertySettingsInput</code></a>
</td>
<td>
<p>Settings for this structured property</p>
</td>
</tr>
</tbody>
</table>

## CreateTagInput

Input required to create a new Tag

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A custom id to use as the primary key identifier for the Tag. If not provided, a random UUID will be generated as the id.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Display name for the Tag</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional description for the Tag</p>
</td>
</tr>
</tbody>
</table>

## CreateTestConnectionRequestInput

Input for creating a test connection request

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
recipe<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A JSON-encoded recipe</p>
</td>
</tr>
<tr>
<td>
version<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Advanced: The version of the ingestion framework to use</p>
</td>
</tr>
</tbody>
</table>

## CreateTestInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Advanced: a custom id for the test.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the Test</p>
</td>
</tr>
<tr>
<td>
category<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The category of the Test (user defined)</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description of the test</p>
</td>
</tr>
<tr>
<td>
definition<br />
<a href="/docs/graphql/inputObjects#testdefinitioninput"><code>TestDefinitionInput!</code></a>
</td>
<td>
<p>The test definition</p>
</td>
</tr>
</tbody>
</table>

## CreateViewInput

Input provided when creating a DataHub View

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
viewType<br />
<a href="/docs/graphql/enums#datahubviewtype"><code>DataHubViewType!</code></a>
</td>
<td>
<p>The type of View</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the View</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description of the View</p>
</td>
</tr>
<tr>
<td>
definition<br />
<a href="/docs/graphql/inputObjects#datahubviewdefinitioninput"><code>DataHubViewDefinitionInput!</code></a>
</td>
<td>
<p>The view definition itself</p>
</td>
</tr>
</tbody>
</table>

## DashboardEditablePropertiesUpdate

Update to writable Dashboard fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Dashboard</p>
</td>
</tr>
</tbody>
</table>

## DashboardUpdateInput

Arguments provided to update a Dashboard Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Deprecated, use tags field instead
Update to global tags</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#dashboardeditablepropertiesupdate"><code>DashboardEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## DataFlowEditablePropertiesUpdate

Update to writable Data Flow fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Data Flow</p>
</td>
</tr>
</tbody>
</table>

## DataFlowUpdateInput

Arguments provided to update a Data Flow aka Pipeline Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Deprecated, use tags field instead
Update to global tags</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#datafloweditablepropertiesupdate"><code>DataFlowEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## DataHubJsonConnectionInput

The details of a JSON Connection

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
blob<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The JSON blob containing the specific connection details.</p>
</td>
</tr>
</tbody>
</table>

## DataHubViewDefinitionInput

Input required for creating a DataHub View Definition

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entityTypes<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]!</code></a>
</td>
<td>
<p>A set of entity types that the view applies for. If left empty, then ALL entities will be in scope.</p>
</td>
</tr>
<tr>
<td>
filter<br />
<a href="/docs/graphql/inputObjects#datahubviewfilterinput"><code>DataHubViewFilterInput!</code></a>
</td>
<td>
<p>A set of filters to apply.</p>
</td>
</tr>
</tbody>
</table>

## DataHubViewFilterInput

Input required for creating a DataHub View Definition

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
operator<br />
<a href="/docs/graphql/enums#logicaloperator"><code>LogicalOperator</code></a>
</td>
<td>
<p>Deprecated: Use orFilters instead.
The operator used to combine the filters.</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Deprecated: Use orFilters instead.
A set of filters combined via an operator. If left empty, then no filters will be applied.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters).
This is the preferred format for new views.</p>
</td>
</tr>
<tr>
<td>
json<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The stringified json representing the logical predicate built in the UI.
This is used to restore the full nested structure for editing.</p>
</td>
</tr>
</tbody>
</table>

## DataJobEditablePropertiesUpdate

Update to writable Data Job fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Data Job</p>
</td>
</tr>
</tbody>
</table>

## DataJobUpdateInput

Arguments provided to update a Data Job aka Task Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Deprecated, use tags field instead
Update to global tags</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#datajobeditablepropertiesupdate"><code>DataJobEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## DataProductEntitiesInput

Input required to fetch the entities inside of a Data Product.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional query filter for particular entities inside the Data Product</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of entities to include in result set</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
</tbody>
</table>

## DataQualityContractInput

Input required to create a data quality contract

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assertionUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The assertion monitoring this part of the data contract. Assertion must be of type Dataset, Volume, Field / Column, or Custom SQL.</p>
</td>
</tr>
</tbody>
</table>

## DatasetDeprecationUpdate

An update for the deprecation information for a Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
deprecated<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the dataset is deprecated</p>
</td>
</tr>
<tr>
<td>
decommissionTime<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>The time user plan to decommission this dataset</p>
</td>
</tr>
<tr>
<td>
note<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Additional information about the dataset deprecation plan</p>
</td>
</tr>
</tbody>
</table>

## DatasetEditablePropertiesUpdate

Update to writable Dataset fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Dataset</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Editable name of the Dataset</p>
</td>
</tr>
</tbody>
</table>

## DatasetFilterInput

Input required to create or update a DatasetFilter

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#datasetfiltertype"><code>DatasetFilterType!</code></a>
</td>
<td>
<p>Type of partition</p>
</td>
</tr>
<tr>
<td>
sql<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The raw query if using a SQL FilterType</p>
</td>
</tr>
</tbody>
</table>

## DatasetUpdateInput

Arguments provided to update a Dataset Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
deprecation<br />
<a href="/docs/graphql/inputObjects#datasetdeprecationupdate"><code>DatasetDeprecationUpdate</code></a>
</td>
<td>
<p>Update to deprecation status</p>
</td>
</tr>
<tr>
<td>
institutionalMemory<br />
<a href="/docs/graphql/inputObjects#institutionalmemoryupdate"><code>InstitutionalMemoryUpdate</code></a>
</td>
<td>
<p>Update to institutional memory, ie documentation</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Deprecated, use tags field instead
Update to global tags</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableSchemaMetadata<br />
<a href="/docs/graphql/inputObjects#editableschemametadataupdate"><code>EditableSchemaMetadataUpdate</code></a>
</td>
<td>
<p>Update to editable schema metadata of the dataset</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#dataseteditablepropertiesupdate"><code>DatasetEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## DeleteFormInput

Input for deleting a form

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form that is being deleted</p>
</td>
</tr>
</tbody>
</table>

## DeletePageModuleInput

Input for deleting a DataHub page module

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the page module to delete</p>
</td>
</tr>
</tbody>
</table>

## DeletePageTemplateInput

Input for deleting a DataHub page template

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the page template to delete</p>
</td>
</tr>
</tbody>
</table>

## DeleteStructuredPropertyInput

Input for deleting a form

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the structured properties that is being deleted</p>
</td>
</tr>
</tbody>
</table>

## DescriptionUpdateInput

Incubating. Updates the description of a resource. Currently supports DatasetField descriptions only

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The new description</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the resource to attach the description to, eg dataset urn</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional sub resource type</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A sub resource identifier, eg dataset field path</p>
</td>
</tr>
</tbody>
</table>

## DisplayPropertiesUpdateInput

Update a particular entity's display properties

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
colorHex<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Color associated with the entity in Hex. For example #FFFFFF</p>
</td>
</tr>
<tr>
<td>
icon<br />
<a href="/docs/graphql/inputObjects#iconpropertiesinput"><code>IconPropertiesInput</code></a>
</td>
<td>
<p>The icon associated with the entity</p>
</td>
</tr>
</tbody>
</table>

## DocumentContentInput

Input for Document content

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
text<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The text contents of the Document</p>
</td>
</tr>
</tbody>
</table>

## DocumentFileInput

A single document to import, with pre-extracted text content.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
fileName<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Original filename (used for title generation and source ID).</p>
</td>
</tr>
<tr>
<td>
content<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Pre-extracted text content of the file.</p>
</td>
</tr>
</tbody>
</table>

## DocumentSettingsInput

Input for Document settings

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
showInGlobalContext<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this document should be visible in the global context (e.g., global navigation, knowledge base search).
Defaults to true if not specified.</p>
</td>
</tr>
</tbody>
</table>

## DomainEntitiesInput

Input required to fetch the entities inside of a Domain.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional query filter for particular entities inside the domain</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of entities to include in result set</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
</tbody>
</table>

## EditableSchemaFieldInfoUpdate

Update to writable schema field metadata

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
fieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Flattened name of a field identifying the field the editable info is applied to</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Edited description of the field</p>
</td>
</tr>
<tr>
<td>
globalTags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Tags associated with the field</p>
</td>
</tr>
</tbody>
</table>

## EditableSchemaFieldInput

A single editable schema field definition (name + type), for APIs that let a caller
author or replace a dataset's schema fields directly (e.g. logical models).

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
fieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The column name / field path.</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#schemafielddatatype"><code>SchemaFieldDataType!</code></a>
</td>
<td>
<p>The DataHub data type of the column.</p>
</td>
</tr>
</tbody>
</table>

## EditableSchemaMetadataUpdate

Update to editable schema metadata of the dataset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
editableSchemaFieldInfo<br />
<a href="/docs/graphql/inputObjects#editableschemafieldinfoupdate"><code>[EditableSchemaFieldInfoUpdate!]!</code></a>
</td>
<td>
<p>Update to writable schema field metadata</p>
</td>
</tr>
</tbody>
</table>

## EntityCountInput

Input for the get entity counts endpoint

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
</tbody>
</table>

## EntityRequestContext

Context that defines an entity page requesting recommendations

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>Type of the enity being displayed</p>
</td>
</tr>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the entity being displayed</p>
</td>
</tr>
</tbody>
</table>

## EntityTypeToPlatforms



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entityType<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>Entity type to ignore as hops, if no platform is applied applies to all entities of this type.</p>
</td>
</tr>
<tr>
<td>
platforms<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>List of platforms to ignore as hops, empty implies all. Must be a valid platform urn</p>
</td>
</tr>
</tbody>
</table>

## ERModelRelationshipEditablePropertiesUpdate

Update to writable Dataset fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Display name of the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description for ERModelRelationship</p>
</td>
</tr>
</tbody>
</table>

## ERModelRelationshipPropertiesInput

Details about the ERModelRelationship

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
source<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
destination<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
relationshipFieldmappings<br />
<a href="/docs/graphql/inputObjects#relationshipfieldmappinginput"><code>[RelationshipFieldMappingInput!]</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
erModelRelationshipCardinality<br />
<a href="/docs/graphql/enums#ermodelrelationshipcardinality"><code>ERModelRelationshipCardinality</code></a>
</td>
<td>
<p>optional field to store cardinality of the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
created<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>optional flag about the ERModelRelationship is getting create</p>
</td>
</tr>
<tr>
<td>
createdAt<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>optional field to prevent created time while the ERModelRelationship is getting update</p>
</td>
</tr>
<tr>
<td>
createdBy<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>optional field to prevent create actor while the ERModelRelationship is getting update</p>
</td>
</tr>
</tbody>
</table>

## ERModelRelationshipUpdateInput

Input required to create/update a new ERModelRelationship

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#ermodelrelationshippropertiesinput"><code>ERModelRelationshipPropertiesInput</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#ermodelrelationshipeditablepropertiesupdate"><code>ERModelRelationshipEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## FacetFilterInput

Facet filters to apply to search results

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
field<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Name of field to filter by</p>
</td>
</tr>
<tr>
<td>
values<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Values, one of which the intended field should match.</p>
</td>
</tr>
<tr>
<td>
negated<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>If the filter should or should not be matched</p>
</td>
</tr>
<tr>
<td>
condition<br />
<a href="/docs/graphql/enums#filteroperator"><code>FilterOperator</code></a>
</td>
<td>
<p>Condition for the values. How to If unset, assumed to be equality</p>
</td>
</tr>
</tbody>
</table>

## FilterInput

A set of filter criteria

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
and<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]!</code></a>
</td>
<td>
<p>A list of conjunctive filters</p>
</td>
</tr>
</tbody>
</table>

## FormActorAssignmentInput

Input for assigning a form to actors

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owners<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether this form will be applied to owners of associated entities or not. Default is true.</p>
</td>
</tr>
<tr>
<td>
ownershipTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional: Specific ownership type URNs to filter which owners are assigned.
When specified, only owners with these ownership types will be assigned the form.
Supports both built-in (<code>`urn:li:ownershipType:__system__...`</code>) and custom ownership types.</p>
</td>
</tr>
<tr>
<td>
users<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The optional list of user urns to assign this form to</p>
</td>
</tr>
<tr>
<td>
groups<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The optional list of group urns to assign this form to</p>
</td>
</tr>
</tbody>
</table>

## FormActorAssignmentUpdateInput

Update input for assigning a form to actors

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owners<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether this form will be applied to owners of associated entities or not. Default is true.</p>
</td>
</tr>
<tr>
<td>
ownershipTypesToAdd<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The optional list of ownership type urns to add to this form&#39;s owner-type filter.
When non-empty, only owners with one of these ownership types will be assigned the form.
Leave the assigned ownership-type list empty (the default) to assign owners regardless of type.
Supports both built-in (<code>`urn:li:ownershipType:__system__...`</code>) and custom ownership types.</p>
</td>
</tr>
<tr>
<td>
ownershipTypesToRemove<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The ownership type urns being removed from this form&#39;s owner-type filter.</p>
</td>
</tr>
<tr>
<td>
usersToAdd<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The optional list of user urns to assign this form to</p>
</td>
</tr>
<tr>
<td>
usersToRemove<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The users being removed from being assigned to this form</p>
</td>
</tr>
<tr>
<td>
groupsToAdd<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The optional list of group urns to assign this form to</p>
</td>
</tr>
<tr>
<td>
groupsToRemove<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The groups being removed from being assigned to this form</p>
</td>
</tr>
</tbody>
</table>

## FreshnessContractInput

Input required to create an Freshness contract

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assertionUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The assertion monitoring this part of the data contract. Assertion must be of type Freshness.</p>
</td>
</tr>
</tbody>
</table>

## GetAccessTokenInput

Input required to fetch a new Access Token.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#accesstokentype"><code>AccessTokenType!</code></a>
</td>
<td>
<p>The type of the Access Token.</p>
</td>
</tr>
<tr>
<td>
actorUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The actor associated with the Access Token.</p>
</td>
</tr>
<tr>
<td>
duration<br />
<a href="/docs/graphql/enums#accesstokenduration"><code>AccessTokenDuration</code></a>
</td>
<td>
<p>The duration for which the Access Token is valid.
Exactly one of duration or durationIso must be provided.</p>
</td>
</tr>
<tr>
<td>
durationIso<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>ISO-8601 duration for which the Access Token is valid (e.g. P30D, PT1H, P1Y).
Exactly one of duration or durationIso must be provided. Not used for never-expire.</p>
</td>
</tr>
</tbody>
</table>

## GetGrantedPrivilegesInput

Input for getting granted privileges

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
actorUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the actor</p>
</td>
</tr>
<tr>
<td>
resourceSpec<br />
<a href="/docs/graphql/inputObjects#resourcespec"><code>ResourceSpec</code></a>
</td>
<td>
<p>Spec to identify resource. If empty, gets privileges granted to the actor</p>
</td>
</tr>
<tr>
<td>
includeEvaluationDetails<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to include policy evaluation details.
This will only return result if user has Manage Policies Privilege.</p>
</td>
</tr>
</tbody>
</table>

## GetInviteTokenInput

Input provided when getting an invite token

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
roleUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the role to get the invite token for. Reading or creating a link for a role requires
the Manage Policies privilege. Omit it to invite a user with no role, which requires only Manage
User Credentials.</p>
</td>
</tr>
</tbody>
</table>

## GetPresignedUploadUrlInput

Input for the getUploadPresignedUrl query.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
fileName<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Original name of the file to upload</p>
</td>
</tr>
<tr>
<td>
scenario<br />
<a href="/docs/graphql/enums#uploaddownloadscenario"><code>UploadDownloadScenario!</code></a>
</td>
<td>
<p>The scenario for the upload (e.g., ASSET_DOCUMENTATION, PROFILE_IMAGE).</p>
</td>
</tr>
<tr>
<td>
assetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the asset associated with the upload (required when scenario is ASSET_DOCUMENTATION).</p>
</td>
</tr>
<tr>
<td>
schemaFieldUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The dataset schema field this file is referenced by</p>
</td>
</tr>
<tr>
<td>
contentType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional content type of file e.g. &quot;application/pdf&quot;</p>
</td>
</tr>
</tbody>
</table>

## GetQuickFiltersInput

Input for getting Quick Filters

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
</tbody>
</table>

## GetRootEntitiesInput

Shared pagination input for root-entity listing queries.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## GetRootGlossaryEntitiesInput

Input required when getting Business Glossary entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int!</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int!</code></a>
</td>
<td>
<p>The number of Glossary Entities in the returned result set</p>
</td>
</tr>
</tbody>
</table>

## GetSchemaBlameInput

Input for getting schema changes computed at a specific version.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
datasetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The dataset urn</p>
</td>
</tr>
<tr>
<td>
version<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Changes after this version are not shown. If not provided, this is the latestVersion.</p>
</td>
</tr>
</tbody>
</table>

## GetSchemaVersionListInput

Input for getting list of schema versions.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
datasetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The dataset urn</p>
</td>
</tr>
</tbody>
</table>

## GetSecretValuesInput

Input arguments for retrieving the plaintext values of a set of secrets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
secrets<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>A list of secret names</p>
</td>
</tr>
</tbody>
</table>

## GetTimelineInput

Input for getting timeline from a specific version.
Todo: this is where additional filtering would go such as start & end times/versions, change types, etc

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn to fetch timeline for</p>
</td>
</tr>
<tr>
<td>
changeCategories<br />
<a href="/docs/graphql/enums#changecategorytype"><code>[ChangeCategoryType!]</code></a>
</td>
<td>
<p>The change category types to filter by. If left empty, will fetch all.</p>
</td>
</tr>
<tr>
<td>
includeVersionSet<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>When true and the entity belongs to a VersionSet, fetch and merge the timelines of ALL
versions in the set. The result is a unified chronological history across the entire concept
lifecycle — version creation milestones interleaved with per-version metadata changes.
Only applies to versioned entities (those with a versionProperties aspect). For non-versioned
URNs the flag is silently ignored and the response is shape-identical to a normal single-URN
fetch — existing consumers are unaffected.</p>
<p>When sibling versions exist beyond the server-side walk limit (currently 50) or some are
inaccessible (e.g. missing view permission, deletion race), they are omitted from the merged
result. The omitted count is surfaced on GetTimelineResult.skippedVersionCount so callers can
warn the user that the view may be partial.</p>
</td>
</tr>
</tbody>
</table>

## GlobalTagsUpdate

Deprecated, use addTag or removeTag mutation instead
Update to the Tags associated with a Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#tagassociationupdate"><code>[TagAssociationUpdate!]</code></a>
</td>
<td>
<p>The new set of tags</p>
</td>
</tr>
</tbody>
</table>

## GroupingCriterion

A single grouping criterion for grouping search results

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
baseEntityType<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType</code></a>
</td>
<td>
<p>The base entity type that needs to be grouped
e.g. schemaField
Omitting this field will result in all base entities being grouped into the groupingEntityType.</p>
</td>
</tr>
<tr>
<td>
groupingEntityType<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>The type of entity being grouped into
e.g. dataset, domain, etc.</p>
</td>
</tr>
</tbody>
</table>

## GroupingSpec

A grouping specification for search results.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
groupingCriteria<br />
<a href="/docs/graphql/inputObjects#groupingcriterion"><code>[GroupingCriterion!]</code></a>
</td>
<td>
<p>A list of grouping criteria for grouping search results.
There is no implied order in the grouping criteria.</p>
</td>
</tr>
</tbody>
</table>

## HierarchyViewModuleParamsInput

Input for the params required if the module is type HIERARCHY_VIEW

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assetUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The list of assets to show in the module</p>
</td>
</tr>
<tr>
<td>
showRelatedEntities<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether to show related entities in the module</p>
</td>
</tr>
<tr>
<td>
relatedEntitiesFilterJson<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional filters to filter relatedEntities (assetUrns) out</p>
<p>The stringified json representing the logical predicate built in the UI to select assets.
This predicate is turned into orFilters to send through graphql since graphql doesn&#39;t support
arbitrary nesting. This string is used to restore the UI for this logical predicate.</p>
</td>
</tr>
</tbody>
</table>

## HighlightFieldOverrides

Search V3 highlight-field adjustment. replace cannot be combined with add or remove.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
add<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Field names added to the template set.</p>
</td>
</tr>
<tr>
<td>
remove<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Field names removed from the template set.</p>
</td>
</tr>
<tr>
<td>
replace<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Field names that replace the template set.</p>
</td>
</tr>
</tbody>
</table>

## IconPropertiesInput

Input for Properties describing an icon associated with an entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
iconLibrary<br />
<a href="/docs/graphql/enums#iconlibrary"><code>IconLibrary</code></a>
</td>
<td>
<p>The source of the icon: e.g. Antd, Material, etc</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The name of the icon</p>
</td>
</tr>
<tr>
<td>
style<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Any modifier for the icon, this will be library-specific, e.g. filled/outlined, etc</p>
</td>
</tr>
</tbody>
</table>

## ImportDocumentsFromFilesInput

Input for importing documents from pre-parsed file contents.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
documents<br />
<a href="/docs/graphql/inputObjects#documentfileinput"><code>[DocumentFileInput!]!</code></a>
</td>
<td>
<p>List of documents to import, each with a filename and pre-extracted text content.</p>
</td>
</tr>
<tr>
<td>
showInGlobalContext<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether imported documents should appear in global context. Defaults to true.</p>
</td>
</tr>
<tr>
<td>
useCase<br />
<a href="/docs/graphql/enums#documentimportusecase"><code>DocumentImportUseCase</code></a>
</td>
<td>
<p>Internal use case that determines document subtype. Defaults to CONTEXT_DOCUMENT.</p>
</td>
</tr>
<tr>
<td>
parentDocumentUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional parent document URN. All imported documents become children of this document.</p>
</td>
</tr>
</tbody>
</table>

## IncidentSourceInput

Input required to create an incident source

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#incidentsourcetype"><code>IncidentSourceType!</code></a>
</td>
<td>
<p>The type of the incident source</p>
</td>
</tr>
</tbody>
</table>

## IncidentStatusInput

Input required to create an incident status

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#incidentstate"><code>IncidentState!</code></a>
</td>
<td>
<p>The state of the incident</p>
</td>
</tr>
<tr>
<td>
stage<br />
<a href="/docs/graphql/enums#incidentstage"><code>IncidentStage</code></a>
</td>
<td>
<p>The lifecycle stage ofthe incident</p>
</td>
</tr>
<tr>
<td>
message<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional message associated with the status</p>
</td>
</tr>
</tbody>
</table>

## IngestionSourceSourceInput

Input for specifying ingestion source source information

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#ingestionsourcesourcetype"><code>IngestionSourceSourceType!</code></a>
</td>
<td>
<p>The source type of the ingestion source</p>
</td>
</tr>
</tbody>
</table>

## InstitutionalMemoryMetadataUpdate

An institutional memory to add to a Metadata Entity
TODO Add a USER or GROUP actor enum

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
url<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Link to a document or wiki page or another internal resource</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description of the resource</p>
</td>
</tr>
<tr>
<td>
author<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The corp user urn of the author of the metadata</p>
</td>
</tr>
<tr>
<td>
createdAt<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>The time at which this metadata was created</p>
</td>
</tr>
</tbody>
</table>

## InstitutionalMemoryUpdate

An update for the institutional memory information for a Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
elements<br />
<a href="/docs/graphql/inputObjects#institutionalmemorymetadataupdate"><code>[InstitutionalMemoryMetadataUpdate!]!</code></a>
</td>
<td>
<p>The individual references in the institutional memory</p>
</td>
</tr>
</tbody>
</table>

## LineageEdge



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
downstreamUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the source entity. This urn is downstream of the destinationUrn.</p>
</td>
</tr>
<tr>
<td>
upstreamUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the destination entity. This urn is upstream of the destinationUrn</p>
</td>
</tr>
</tbody>
</table>

## LineageFlags

Flags to control lineage behavior

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entitiesExploredPerHopLimit<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>Limits the number of results explored per hop, still gets all edges each time a hop happens</p>
</td>
</tr>
<tr>
<td>
startTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional starting time to filter on</p>
</td>
</tr>
<tr>
<td>
endTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional ending time to filter on</p>
</td>
</tr>
<tr>
<td>
ignoreAsHops<br />
<a href="/docs/graphql/inputObjects#entitytypetoplatforms"><code>[EntityTypeToPlatforms!]</code></a>
</td>
<td>
<p>Map of entity types to platforms to ignore when counting hops during graph walk. Note: this can potentially cause
a large amount of additional hops to occur and should be used with caution.</p>
</td>
</tr>
</tbody>
</table>

## LineageInput

Input for the list lineage property of an Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
direction<br />
<a href="/docs/graphql/enums#lineagedirection"><code>LineageDirection!</code></a>
</td>
<td>
<p>The direction of the relationship, either incoming or outgoing from the source entity</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
separateSiblings<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Optional flag to not merge siblings in the response. They are merged by default.</p>
</td>
</tr>
<tr>
<td>
startTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional starting time to filter on</p>
</td>
</tr>
<tr>
<td>
endTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional ending time to filter on</p>
</td>
</tr>
<tr>
<td>
includeGhostEntities<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>If enabled, include entities that do not exist or are soft deleted.</p>
</td>
</tr>
</tbody>
</table>

## LinkModuleParamsInput

Input for the params required if the module is type LINK

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
linkUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URL of the link</p>
</td>
</tr>
<tr>
<td>
imageUrl<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The image URL of the link</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The description of the link</p>
</td>
</tr>
</tbody>
</table>

## LinkPhysicalChildInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
logicalParentUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The logical parent dataset URN.</p>
</td>
</tr>
<tr>
<td>
childUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The physical child dataset URN.</p>
</td>
</tr>
<tr>
<td>
columnMappings<br />
<a href="/docs/graphql/inputObjects#columnmappinginput"><code>[ColumnMappingInput!]</code></a>
</td>
<td>
<p>Optional column mappings (parent column -&gt; child column). May be empty for a dataset-level link.</p>
</td>
</tr>
</tbody>
</table>

## LinkSettingsInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
showInAssetPreview<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Determines whether this link should be shown in the asset preview like entity header and search result cards</p>
</td>
</tr>
</tbody>
</table>

## LinkVersionInput

Input for linking a versioned entity to a Version Set

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
versionSet<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target version set</p>
</td>
</tr>
<tr>
<td>
linkedEntity<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target versioned entity to link</p>
</td>
</tr>
<tr>
<td>
version<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Version Tag label for the version, should be unique within a version set (not enforced)</p>
</td>
</tr>
<tr>
<td>
sourceTimestamp<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional timestamp from the source system</p>
</td>
</tr>
<tr>
<td>
sourceCreator<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional creator from the source system, will be converted to an Urn</p>
</td>
</tr>
<tr>
<td>
comment<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional comment about the version</p>
</td>
</tr>
</tbody>
</table>

## ListAccessTokenInput

Input arguments for listing access tokens

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set, default is 0</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned, default is 20</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Facet filters to apply to search results, default is no filters</p>
</td>
</tr>
</tbody>
</table>

## ListBusinessAttributesInput

Input provided when listing Business Attribute

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Business Attributes to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
</tbody>
</table>

## ListDomainsInput

Input required when listing DataHub Domains

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Domains to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
<tr>
<td>
parentDomain<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional parent domain</p>
</td>
</tr>
</tbody>
</table>

## ListExecutionRequestsInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional search query</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
<tr>
<td>
sort<br />
<a href="/docs/graphql/inputObjects#sortcriterion"><code>SortCriterion</code></a>
</td>
<td>
<p>Optional sort order. Defaults to use systemCreated.</p>
</td>
</tr>
<tr>
<td>
systemSources<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>When defined it adds filter to show executions with only system/non system sources</p>
</td>
</tr>
</tbody>
</table>

## ListGlobalViewsInput

Input provided when listing DataHub Global Views

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Views to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
</tbody>
</table>

## ListGroupsInput

Input required when listing DataHub Groups

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Policies to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
</tbody>
</table>

## ListIngestionSourcesInput

Input arguments for listing Ingestion Sources

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional search query</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
<tr>
<td>
sort<br />
<a href="/docs/graphql/inputObjects#sortcriterion"><code>SortCriterion</code></a>
</td>
<td>
<p>Optional sort order. Defaults to use systemCreated.</p>
</td>
</tr>
</tbody>
</table>

## ListMyViewsInput

Input provided when listing DataHub Views

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Views to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
<tr>
<td>
viewType<br />
<a href="/docs/graphql/enums#datahubviewtype"><code>DataHubViewType</code></a>
</td>
<td>
<p>Optional - List the type of View to filter for.</p>
</td>
</tr>
</tbody>
</table>

## ListOwnershipTypesInput

Input required for listing custom ownership types entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned, default is 0</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Custom Ownership Types to be returned in the result set, default is 20</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Optional Facet filters to apply to the result set</p>
</td>
</tr>
</tbody>
</table>

## ListPoliciesInput

Input required when listing DataHub Access Policies

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Policies to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
</tbody>
</table>

## ListPostsInput

Input provided when listing existing posts

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Roles to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional resource urn</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
</tbody>
</table>

## ListQueriesInput

Input required for listing query entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Queries to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A raw search query</p>
</td>
</tr>
<tr>
<td>
source<br />
<a href="/docs/graphql/enums#querysource"><code>QuerySource</code></a>
</td>
<td>
<p>An optional source for the query</p>
</td>
</tr>
<tr>
<td>
datasetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional Urn for the parent dataset that the query is associated with.</p>
</td>
</tr>
<tr>
<td>
sortInput<br />
<a href="/docs/graphql/inputObjects#sortqueriesinput"><code>SortQueriesInput</code></a>
</td>
<td>
<p>Optional - Information on how to sort the list queries result</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
</tbody>
</table>

## ListRecommendationsInput

Input arguments for fetching UI recommendations

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
userUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the actor requesting recommendations</p>
</td>
</tr>
<tr>
<td>
requestContext<br />
<a href="/docs/graphql/inputObjects#recommendationrequestcontext"><code>RecommendationRequestContext</code></a>
</td>
<td>
<p>Context provider by the caller requesting recommendations</p>
</td>
</tr>
<tr>
<td>
limit<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>Max number of modules to return</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
</tbody>
</table>

## ListRolesInput

Input provided when listing existing roles

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Roles to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
</tbody>
</table>

## ListSecretsInput

Input for listing DataHub Secrets

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional search query</p>
</td>
</tr>
</tbody>
</table>

## ListServiceAccountsInput

Input arguments for listing service accounts

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query to filter service accounts</p>
</td>
</tr>
</tbody>
</table>

## ListTestsInput

Input required when listing DataHub Tests

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Domains to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional query string to match on</p>
</td>
</tr>
</tbody>
</table>

## ListUsersInput

Input required when listing DataHub Users

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Policies to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional search query</p>
</td>
</tr>
</tbody>
</table>

## MetadataAnalyticsInput

Input to fetch metadata analytics charts

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entityType<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType</code></a>
</td>
<td>
<p>Entity type to fetch analytics for (If empty, queries across all entities)</p>
</td>
</tr>
<tr>
<td>
domain<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Urn of the domain to fetch analytics for (If empty or GLOBAL, queries across all domains)</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Search query to filter down result (If empty, does not apply any search query)</p>
</td>
</tr>
</tbody>
</table>

## MoveDataProductInput

Input for updating the parent data product of a data product.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
parentDataProduct<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new parent data product urn. If parentDataProduct is null, this will remove the parent from this entity</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the resource to update the parent data product for</p>
</td>
</tr>
</tbody>
</table>

## MoveDocumentInput

Input required to move a Document to a different parent

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to move</p>
</td>
</tr>
<tr>
<td>
parentDocument<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional URN of the new parent document. If null, moves to root level.</p>
</td>
</tr>
</tbody>
</table>

## MoveDomainInput

Input for updating the parent domain of a domain.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
parentDomain<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new parent domain urn. If parentDomain is null, this will remove the parent from this entity</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the resource to update the parent domain for</p>
</td>
</tr>
</tbody>
</table>

## NotebookEditablePropertiesUpdate

Update to writable Notebook fields

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Writable description aka documentation for a Notebook</p>
</td>
</tr>
</tbody>
</table>

## NotebookUpdateInput

Arguments provided to update a Notebook Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Update to ownership</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/inputObjects#globaltagsupdate"><code>GlobalTagsUpdate</code></a>
</td>
<td>
<p>Update to tags</p>
</td>
</tr>
<tr>
<td>
editableProperties<br />
<a href="/docs/graphql/inputObjects#notebookeditablepropertiesupdate"><code>NotebookEditablePropertiesUpdate</code></a>
</td>
<td>
<p>Update to editable properties</p>
</td>
</tr>
</tbody>
</table>

## OperationsStatsInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
range<br />
<a href="/docs/graphql/enums#timerange"><code>TimeRange</code></a>
</td>
<td>
<p>The time range you want to get operations stats for</p>
</td>
</tr>
<tr>
<td>
timeZone<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional time zone for aggregating stats. Accepts standard IANA time zone identifier ie. America/New_York</p>
</td>
</tr>
</tbody>
</table>

## OwnerInput

Input provided when adding an owner to an asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownerUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Owner to add or remove</p>
</td>
</tr>
<tr>
<td>
ownerEntityType<br />
<a href="/docs/graphql/enums#ownerentitytype"><code>OwnerEntityType!</code></a>
</td>
<td>
<p>The owner type, either a user or group</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#ownershiptype"><code>OwnershipType</code></a>
</td>
<td>
<blockquote>Deprecated: No longer supported</blockquote>

<p>The ownership type for the new owner. If none is provided, then a new NONE will be added.
Deprecated - Use ownershipTypeUrn field instead.</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the ownership type entity.</p>
</td>
</tr>
</tbody>
</table>

## OwnershipUpdate

An update for the ownership information for a Metadata Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owners<br />
<a href="/docs/graphql/inputObjects#ownerupdate"><code>[OwnerUpdate!]!</code></a>
</td>
<td>
<p>The updated list of owners</p>
</td>
</tr>
</tbody>
</table>

## OwnerUpdate

An owner to add to a Metadata Entity
TODO Add a USER or GROUP actor enum

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
owner<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The owner URN, either a corpGroup or corpuser</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#ownershiptype"><code>OwnershipType</code></a>
</td>
<td>
<blockquote>Deprecated: No longer supported</blockquote>

<p>The owner type. Deprecated - Use ownershipTypeUrn field instead.</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the ownership type entity.</p>
</td>
</tr>
</tbody>
</table>

## PageModuleParamsInput

Input for the specific parameters stored for a module

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
linkParams<br />
<a href="/docs/graphql/inputObjects#linkmoduleparamsinput"><code>LinkModuleParamsInput</code></a>
</td>
<td>
<p>The params required if the module is type LINK</p>
</td>
</tr>
<tr>
<td>
richTextParams<br />
<a href="/docs/graphql/inputObjects#richtextmoduleparamsinput"><code>RichTextModuleParamsInput</code></a>
</td>
<td>
<p>The params required if the module is type RICH_TEXT</p>
</td>
</tr>
<tr>
<td>
assetCollectionParams<br />
<a href="/docs/graphql/inputObjects#assetcollectionmoduleparamsinput"><code>AssetCollectionModuleParamsInput</code></a>
</td>
<td>
<p>The params required if the module is type ASSET_COLLECTION</p>
</td>
</tr>
<tr>
<td>
hierarchyViewParams<br />
<a href="/docs/graphql/inputObjects#hierarchyviewmoduleparamsinput"><code>HierarchyViewModuleParamsInput</code></a>
</td>
<td>
<p>The params required if the module is type HIERARCHY_VIEW</p>
</td>
</tr>
</tbody>
</table>

## PageTemplateAssetSummaryInput

The optional info for asset summaries on this template

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
summaryElements<br />
<a href="/docs/graphql/inputObjects#summaryelementinput"><code>[SummaryElementInput!]!</code></a>
</td>
<td>
<p>A list of summary element objects for what to store on asset summaries</p>
</td>
</tr>
</tbody>
</table>

## PageTemplateRowInput

Input a row of a page template

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
modules<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>A list of Page Module urns that comprise this row</p>
</td>
</tr>
</tbody>
</table>

## PatchEntityInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
entityType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
aspectName<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
patch<br />
<a href="/docs/graphql/inputObjects#patchoperationinput"><code>[PatchOperationInput!]!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
arrayPrimaryKeys<br />
<a href="/docs/graphql/inputObjects#arrayprimarykeyinput"><code>[ArrayPrimaryKeyInput!]</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
forceGenericPatch<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
systemMetadata<br />
<a href="/docs/graphql/inputObjects#systemmetadatainput"><code>SystemMetadataInput</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
headers<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PatchOperationInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
op<br />
<a href="/docs/graphql/enums#patchoperationtype"><code>PatchOperationType!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
path<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
from<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## PlatformInput

Input representing A Data Platform

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Urn of platform (for example `urn:li:dataPlatform:great-expectations).`
Provide urn or name — at least one is required.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Name of platform (for example great-expectations). Used when urn is not provided.
Provide urn or name — at least one is required.</p>
</td>
</tr>
</tbody>
</table>

## PolicyMatchCriterionInput

Criterion to define relationship between field and values

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
field<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the field that the criterion refers to
e.g. entity_type, entity_urn, domain</p>
</td>
</tr>
<tr>
<td>
values<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>Values. Matches criterion if any one of the values matches condition (OR-relationship)
Used for traditional fields (type, tag, domain, etc). Use empty array when using structuredPropertyValues</p>
</td>
</tr>
<tr>
<td>
structuredPropertyValues<br />
<a href="/docs/graphql/inputObjects#structuredpropertycriterionvalueinput"><code>[StructuredPropertyCriterionValueInput!]</code></a>
</td>
<td>
<p>Structured property criterion values. Used when field is STRUCTURED_PROPERTY.
All properties are combined with AND logic (all must match).</p>
</td>
</tr>
<tr>
<td>
condition<br />
<a href="/docs/graphql/enums#policymatchcondition"><code>PolicyMatchCondition!</code></a>
</td>
<td>
<p>The condition for matching (EQUALS, STARTS_WITH, NOT_EQUALS)</p>
</td>
</tr>
</tbody>
</table>

## PolicyMatchFilterInput

Filter object that encodes a complex filter logic with OR + AND

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
criteria<br />
<a href="/docs/graphql/inputObjects#policymatchcriterioninput"><code>[PolicyMatchCriterionInput!]</code></a>
</td>
<td>
<p>List of criteria to apply</p>
</td>
</tr>
</tbody>
</table>

## PolicyUpdateInput

Input provided when creating or updating an Access Policy

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#policytype"><code>PolicyType!</code></a>
</td>
<td>
<p>The Policy Type</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The Policy name</p>
</td>
</tr>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#policystate"><code>PolicyState!</code></a>
</td>
<td>
<p>The Policy state</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A Policy description</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/inputObjects#resourcefilterinput"><code>ResourceFilterInput</code></a>
</td>
<td>
<p>The set of resources that the Policy privileges apply to</p>
</td>
</tr>
<tr>
<td>
privileges<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The set of privileges that the Policy grants</p>
</td>
</tr>
<tr>
<td>
actors<br />
<a href="/docs/graphql/inputObjects#actorfilterinput"><code>ActorFilterInput!</code></a>
</td>
<td>
<p>The set of actors that the Policy privileges are granted to</p>
</td>
</tr>
</tbody>
</table>

## PropertyValueInput

Input for collecting structured property values to apply to entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
stringValue<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The string value for this structured property</p>
</td>
</tr>
<tr>
<td>
numberValue<br />
<a href="/docs/graphql/scalars#float"><code>Float</code></a>
</td>
<td>
<p>The number value for this structured property</p>
</td>
</tr>
</tbody>
</table>

## QueryStatementInput

Input required for creating a Query Statement

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The query text</p>
</td>
</tr>
<tr>
<td>
language<br />
<a href="/docs/graphql/enums#querylanguage"><code>QueryLanguage!</code></a>
</td>
<td>
<p>The query language</p>
</td>
</tr>
</tbody>
</table>

## RaiseIncidentInput

Input required to create a new incident in the 'Active' state.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional! A caller-provided id to use as the primary key identifier for the Incident. If not
provided, a random UUID will be generated as the id. If an Incident already exists at the given
id, the mutation fails with a conflict rather than updating or returning the existing Incident,
so raiseIncident stays create-only.</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#incidenttype"><code>IncidentType!</code></a>
</td>
<td>
<p>The type of incident</p>
</td>
</tr>
<tr>
<td>
customType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A custom type of incident. Required when type is CUSTOM; omit for other incident types.
Free-text label naming your incident category (for example ML_LEAKAGE).</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional title associated with the incident</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description associated with the incident</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The resource (dataset, dashboard, chart, dataFlow, etc) that the incident is associated with.
This must be present if resourceUrns are not defined.</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The resources (dataset, dashboard, chart, dataFlow, etc) that the incident is associated with.
This must be present and not empty if resourceUrn is not defined.</p>
</td>
</tr>
<tr>
<td>
startedAt<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>The time at which the incident actually started (may be before the date it was raised).</p>
</td>
</tr>
<tr>
<td>
source<br />
<a href="/docs/graphql/inputObjects#incidentsourceinput"><code>IncidentSourceInput</code></a>
</td>
<td>
<p>The source of the incident, i.e. how it was generated</p>
</td>
</tr>
<tr>
<td>
status<br />
<a href="/docs/graphql/inputObjects#incidentstatusinput"><code>IncidentStatusInput</code></a>
</td>
<td>
<p>The status of the incident</p>
</td>
</tr>
<tr>
<td>
priority<br />
<a href="/docs/graphql/enums#incidentpriority"><code>IncidentPriority</code></a>
</td>
<td>
<p>An optional priority for the incident: CRITICAL, HIGH, MEDIUM or LOW.
Must be one of these enum names, not the integer stored on the &#39;incidentInfo&#39; aspect.</p>
</td>
</tr>
<tr>
<td>
assigneeUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>An optional set of user or group assignee urns</p>
</td>
</tr>
</tbody>
</table>

## RecommendationRequestContext

Context that defines the page requesting recommendations
i.e. for search pages, the query/filters. for entity pages, the entity urn and tab

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
scenario<br />
<a href="/docs/graphql/enums#scenariotype"><code>ScenarioType!</code></a>
</td>
<td>
<p>Scenario in which the recommendations will be displayed</p>
</td>
</tr>
<tr>
<td>
modules<br />
<a href="/docs/graphql/enums#recommendationmoduleid"><code>[RecommendationModuleID!]</code></a>
</td>
<td>
<p>List of recommendation modules to fetch.
When set, acts as an additional filter to selectively load modules for a given scenario.
Does NOT take precedence over scenario.</p>
</td>
</tr>
<tr>
<td>
searchRequestContext<br />
<a href="/docs/graphql/inputObjects#searchrequestcontext"><code>SearchRequestContext</code></a>
</td>
<td>
<p>Additional context for defining the search page requesting recommendations</p>
</td>
</tr>
<tr>
<td>
entityRequestContext<br />
<a href="/docs/graphql/inputObjects#entityrequestcontext"><code>EntityRequestContext</code></a>
</td>
<td>
<p>Additional context for defining the entity page requesting recommendations</p>
</td>
</tr>
</tbody>
</table>

## RelatedDocumentsInput

Input for querying context documents related to an entity.
The relatedAssets filter is automatically set to the parent entity's URN.
This returns all documents related to the asset, including those hidden from global context.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Documents to return</p>
</td>
</tr>
<tr>
<td>
parentDocuments<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of parent document URNs to filter by (for batch child lookups)</p>
</td>
</tr>
<tr>
<td>
rootOnly<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>If true, only returns documents with no parent (root-level documents).
If false or not provided, returns all documents regardless of parent.</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of document types to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
domains<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of domain URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
sourceType<br />
<a href="/docs/graphql/enums#documentsourcetype"><code>DocumentSourceType</code></a>
</td>
<td>
<p>Optional document source type to filter by.</p>
</td>
</tr>
</tbody>
</table>

## RelatedTermsInput

Input provided when adding Terms to an asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The Glossary Term urn to add or remove this relationship to/from</p>
</td>
</tr>
<tr>
<td>
termUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The primary key of the Glossary Term to add or remove</p>
</td>
</tr>
<tr>
<td>
relationshipType<br />
<a href="/docs/graphql/enums#termrelationshiptype"><code>TermRelationshipType!</code></a>
</td>
<td>
<p>The type of relationship we&#39;re adding or removing to/from for a Glossary Term</p>
</td>
</tr>
</tbody>
</table>

## RelationshipFieldMappingInput

Details about the ERModelRelationship

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
sourceField<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
<tr>
<td>
destinationField<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Details about the ERModelRelationship</p>
</td>
</tr>
</tbody>
</table>

## RelationshipsInput

Input for the list relationships field of an Entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The types of relationships to query, representing an OR</p>
</td>
</tr>
<tr>
<td>
direction<br />
<a href="/docs/graphql/enums#relationshipdirection"><code>RelationshipDirection!</code></a>
</td>
<td>
<p>The direction of the relationship, either incoming or outgoing from the source entity</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of results to be returned</p>
</td>
</tr>
<tr>
<td>
includeSoftDelete<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to include soft-deleted, related, entities</p>
</td>
</tr>
<tr>
<td>
relatedEntityTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional filter restricting the related entities to the given entity-registry
entity names (e.g. &quot;dataHubPolicy&quot;). When omitted, related entities of all
types are returned. Use this when a relationship name is shared across
multiple source aspects and the caller only wants one entity type — for
example, IsAssociatedWithRole is emitted toward a role by both policy actor
filters and the global-settings maintenance-window audience, so a caller
fetching a role&#39;s policies passes [&quot;dataHubPolicy&quot;] to exclude the rest.</p>
</td>
</tr>
</tbody>
</table>

## RemoveGroupMembersInput

Input required to remove members from an external DataHub group

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
groupUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The group to remove members from</p>
</td>
</tr>
<tr>
<td>
userUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The members to remove from the group</p>
</td>
</tr>
</tbody>
</table>

## RemoveLinkInput

Input provided when removing the association between a Metadata Entity and a Link

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
linkUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The url of the link to remove, which uniquely identifies the Link</p>
</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The label of the link to remove, which uniquely identifies the Link</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach the link to, for example a dataset urn</p>
</td>
</tr>
</tbody>
</table>

## RemoveNativeGroupMembersInput

Input required to remove members from a native DataHub group

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
groupUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The group to remove members from</p>
</td>
</tr>
<tr>
<td>
userUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The members to remove from the group</p>
</td>
</tr>
</tbody>
</table>

## RemoveOwnerInput

Input provided when removing the association between a Metadata Entity and an user or group owner

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
ownerUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Owner to add or remove</p>
</td>
</tr>
<tr>
<td>
ownershipTypeUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The ownership type to remove, optional. By default will remove regardless of ownership type.</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach or remove the owner from, for example a dataset urn</p>
</td>
</tr>
</tbody>
</table>

## RemoveStructuredPropertiesInput

Input for removing structured properties on a given asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the asset that we are removing properties from</p>
</td>
</tr>
<tr>
<td>
structuredPropertyUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The list of structured properties you want to remove from this asset</p>
</td>
</tr>
</tbody>
</table>

## ReportOperationInput

Input provided to report an asset operation

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the asset (e.g. dataset) to report the operation for</p>
</td>
</tr>
<tr>
<td>
operationType<br />
<a href="/docs/graphql/enums#operationtype"><code>OperationType!</code></a>
</td>
<td>
<p>The type of operation that was performed. Required</p>
</td>
</tr>
<tr>
<td>
customOperationType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A custom type of operation. Required if operation type is CUSTOM.</p>
</td>
</tr>
<tr>
<td>
sourceType<br />
<a href="/docs/graphql/enums#operationsourcetype"><code>OperationSourceType!</code></a>
</td>
<td>
<p>The source or reporter of the operation</p>
</td>
</tr>
<tr>
<td>
customProperties<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>
<p>A list of key-value parameters to include</p>
</td>
</tr>
<tr>
<td>
partition<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional partition identifier</p>
</td>
</tr>
<tr>
<td>
numAffectedRows<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional: The number of affected rows</p>
</td>
</tr>
<tr>
<td>
timestampMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional: Provide a timestamp associated with the operation. If not provided, one will be generated for you based
on the current time.</p>
</td>
</tr>
</tbody>
</table>

## ResourceFilterInput

Input required when creating or updating an Access Policies Determines which resources the Policy applies to

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<blockquote>Deprecated: No longer supported</blockquote>

<p>Deprecated, use filter field instead
The type of the resource the policy should apply to
Not required because in the future we want to support filtering by type OR by domain</p>
</td>
</tr>
<tr>
<td>
resources<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Deprecated, use filter instead
A list of specific resource urns to apply the filter to</p>
</td>
</tr>
<tr>
<td>
allResources<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Deprecated, use empty filter instead
Whether of not to apply the filter to all resources of the type</p>
</td>
</tr>
<tr>
<td>
filter<br />
<a href="/docs/graphql/inputObjects#policymatchfilterinput"><code>PolicyMatchFilterInput</code></a>
</td>
<td>
<p>Whether of not to apply the filter to all resources of the type</p>
</td>
</tr>
<tr>
<td>
privilegeConstraints<br />
<a href="/docs/graphql/inputObjects#policymatchfilterinput"><code>PolicyMatchFilterInput</code></a>
</td>
<td>
<p>Constraints on what subresources can be acted upon</p>
</td>
</tr>
</tbody>
</table>

## ResourceRefInput

Reference to a resource to apply an action to

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource being referenced</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Tag to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to attach the Tag to</p>
</td>
</tr>
</tbody>
</table>

## ResourceSpec

Spec to identify resource

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
resourceType<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>Resource type</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Resource urn</p>
</td>
</tr>
</tbody>
</table>

## RichTextModuleParamsInput

Input for the params required if the module is type RICH_TEXT

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
content<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The content of the rich text module</p>
</td>
</tr>
</tbody>
</table>

## RollbackIngestionInput

Input for rolling back an ingestion execution

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
runId<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>An ingestion run ID</p>
</td>
</tr>
</tbody>
</table>

## SchemaContractInput

Input required to create a schema contract

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assertionUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The assertion monitoring this part of the data contract. Assertion must be of type Data Schema.</p>
</td>
</tr>
</tbody>
</table>

## ScrollAcrossEntitiesInput

Input arguments for a full text search query across entities, specifying a starting pointer. Allows paging beyond 10k results

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be searched. If this is not provided, all entities will be searched.</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The query string</p>
</td>
</tr>
<tr>
<td>
scrollId<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The starting point of paginated results, an opaque ID the backend understands as a pointer</p>
</td>
</tr>
<tr>
<td>
keepAlive<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The amount of time to keep the point in time snapshot alive, takes a time unit based string ex: 5m or 30s</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
<tr>
<td>
sortInput<br />
<a href="/docs/graphql/inputObjects#searchsortinput"><code>SearchSortInput</code></a>
</td>
<td>
<p>Optional - Information on how to sort this search result</p>
</td>
</tr>
</tbody>
</table>

## ScrollAcrossLineageInput

Input arguments for a search query over the results of a multi-hop graph query, uses scroll API

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Urn of the source node</p>
</td>
</tr>
<tr>
<td>
direction<br />
<a href="/docs/graphql/enums#lineagedirection"><code>LineageDirection!</code></a>
</td>
<td>
<p>The direction of the relationship, either incoming or outgoing from the source entity</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be searched. If this is not provided, all entities will be searched.</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The query string</p>
</td>
</tr>
<tr>
<td>
scrollId<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The starting point of paginated results, an opaque ID the backend understands as a pointer</p>
</td>
</tr>
<tr>
<td>
keepAlive<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The amount of time to keep the point in time snapshot alive, takes a time unit based string ex: 5m or 30s</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
startTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional starting time to filter on</p>
</td>
</tr>
<tr>
<td>
endTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>An optional ending time to filter on</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
<tr>
<td>
lineageFlags<br />
<a href="/docs/graphql/inputObjects#lineageflags"><code>LineageFlags</code></a>
</td>
<td>
<p>Flags controlling the lineage query</p>
</td>
</tr>
</tbody>
</table>

## SearchAcrossEntitiesInput

Input arguments for a full text search query across entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be searched. If this is not provided, all entities will be searched.</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The query string</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting point of paginated results</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<blockquote>Deprecated: Use `orFilters`- they are more expressive</blockquote>

<p>Deprecated in favor of the more expressive orFilters field
Facet filters to apply to search results. These will be &#39;AND&#39;-ed together.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
<tr>
<td>
sortInput<br />
<a href="/docs/graphql/inputObjects#searchsortinput"><code>SearchSortInput</code></a>
</td>
<td>
<p>Optional - Information on how to sort this search result</p>
</td>
</tr>
</tbody>
</table>

## SearchAcrossLineageCountsInput

Input for counting what a graph query on a node reaches. Deliberately narrow: it carries only what
is needed to count, so there is no paging, sorting, or free-text query to configure.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the source node</p>
</td>
</tr>
<tr>
<td>
direction<br />
<a href="/docs/graphql/enums#lineagedirection"><code>LineageDirection!</code></a>
</td>
<td>
<p>The direction of the relationship, either incoming or outgoing from the source entity</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to count. If not provided, all entities are counted.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
lineageFlags<br />
<a href="/docs/graphql/inputObjects#lineageflags"><code>LineageFlags</code></a>
</td>
<td>
<p>Flags controlling the lineage query</p>
</td>
</tr>
<tr>
<td>
includeGhostEntities<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to count all unmaterialized entities, not just the ones the entity index can return.
Lineage graphs point at these constantly -- fine-grained lineage writes graph edges without
materializing the schema fields it connects -- so counting them means reading the count off the
graph instead of the index.</p>
<p>validateSchemaFields narrows this: an unmaterialized schema field is counted only while its
parent dataset&#39;s schemaMetadata still declares it.</p>
</td>
</tr>
<tr>
<td>
includeSoftDeleted<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to count soft deleted entities. Ignored when includeGhostEntities is set, which counts
off the graph and so never consults the soft-delete state held in the entity index.</p>
</td>
</tr>
<tr>
<td>
validateSchemaFields<br />
<a href="/docs/graphql/enums#schemafieldvalidationmode"><code>SchemaFieldValidationMode</code></a>
</td>
<td>
<p>Whether to check that schema fields counted off the graph still exist, by reading the
schemaMetadata of the datasets holding them. The graph keeps its edges long after a column is
removed or its dataset deleted, so without this those columns are still counted.</p>
<p>Defaults to AUTO, which checks whenever doing so is cheap.</p>
</td>
</tr>
</tbody>
</table>

## SearchAcrossLineageInput

Input arguments for a search query over the results of a multi-hop graph query

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Urn of the source node</p>
</td>
</tr>
<tr>
<td>
direction<br />
<a href="/docs/graphql/enums#lineagedirection"><code>LineageDirection!</code></a>
</td>
<td>
<p>The direction of the relationship, either incoming or outgoing from the source entity</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/enums#entitytype"><code>[EntityType!]</code></a>
</td>
<td>
<p>Entity types to be searched. If this is not provided, all entities will be searched.</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The query string</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting point of paginated results</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of elements included in the results</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<blockquote>Deprecated: Use `orFilters`- they are more expressive</blockquote>

<p>Deprecated in favor of the more expressive orFilters field
Facet filters to apply to search results. These will be &#39;AND&#39;-ed together.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
startTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<blockquote>Deprecated: Use LineageFlags instead</blockquote>

<p>An optional starting time to filter on</p>
</td>
</tr>
<tr>
<td>
endTimeMillis<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<blockquote>Deprecated: Use LineageFlags instead</blockquote>

<p>An optional ending time to filter on</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
<tr>
<td>
lineageFlags<br />
<a href="/docs/graphql/inputObjects#lineageflags"><code>LineageFlags</code></a>
</td>
<td>
<p>Flags controlling the lineage query</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - A View to apply when generating results</p>
</td>
</tr>
<tr>
<td>
sortInput<br />
<a href="/docs/graphql/inputObjects#searchsortinput"><code>SearchSortInput</code></a>
</td>
<td>
<p>Optional - Information on how to sort this search result</p>
</td>
</tr>
</tbody>
</table>

## SearchDocumentsInput

Input required when searching Documents.

Search results are automatically filtered based on document visibility and ownership:
- PUBLISHED documents are returned for all users
- UNPUBLISHED documents are only returned if owned by the current user or a group they belong to

This ensures private/unpublished documents remain visible only to their owners.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The starting offset of the result set returned</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of Documents to be returned in the result set</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional semantic search query to search across document contents and metadata</p>
</td>
</tr>
<tr>
<td>
parentDocuments<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of parent document URNs to filter by (for batch child lookups)</p>
</td>
</tr>
<tr>
<td>
rootOnly<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>If true, only returns documents with no parent (root-level documents).
If false or not provided, returns all documents regardless of parent.</p>
</td>
</tr>
<tr>
<td>
types<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of document types to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
domains<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of domain URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
hasDomain<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Optional domain-existence filter for sidebar grouping.</p>
<ul>
<li>true: only documents that have a domain assigned</li>
<li>false: only documents with no domain (Unassigned)</li>
<li>null / omitted: no existence filter (default)
When both this and <code>domains</code> are set, both conditions apply (AND).</li>
</ul>
</td>
</tr>
<tr>
<td>
relatedAssets<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of related asset URNs to filter by (ANDed with other filters).
Returns documents that are related to ANY of the provided asset URNs.</p>
</td>
</tr>
<tr>
<td>
sourceType<br />
<a href="/docs/graphql/enums#documentsourcetype"><code>DocumentSourceType</code></a>
</td>
<td>
<p>Optional document source type to filter by.
If not provided, searches all documents regardless of source.</p>
</td>
</tr>
<tr>
<td>
viewUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - the URN of a View to apply to the search. When provided, the View&#39;s
filter is combined with the document search filter so that document results are
scoped to the active View (mirrors searchAcrossEntities view scoping).</p>
</td>
</tr>
<tr>
<td>
tags<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of tag URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
glossaryTerms<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of glossary term URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
creators<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of creator actor URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
platforms<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional list of data platform URNs to filter by (ANDed with other filters)</p>
</td>
</tr>
<tr>
<td>
states<br />
<a href="/docs/graphql/enums#documentstate"><code>[DocumentState!]</code></a>
</td>
<td>
<p>Optional document states to include. Narrows the default visibility filter:</p>
<ul>
<li>omit / empty / both → published for everyone + unpublished for owners (or MANAGE_DOCUMENTS)</li>
<li>[PUBLISHED] → published only</li>
<li>[UNPUBLISHED] → unpublished only (still ownership / MANAGE_DOCUMENTS constrained)</li>
</ul>
</td>
</tr>
<tr>
<td>
sortInput<br />
<a href="/docs/graphql/inputObjects#searchsortinput"><code>SearchSortInput</code></a>
</td>
<td>
<p>Optional sort. When omitted, defaults to createdAt descending.</p>
</td>
</tr>
<tr>
<td>
facets<br />
<a href="/docs/graphql/scalars#string"><code>[String]</code></a>
</td>
<td>
<p>Optional list of facets to aggregate. When provided, only these facets are
returned (default facets are skipped) — same pattern as aggregateAcrossEntities.
Used by the documents sidebar Domain grouping headers.</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Optional search flags (e.g. maxAggValues for facet bucket size).</p>
</td>
</tr>
</tbody>
</table>

## SearchFlags

Set of flags to control search behavior

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
includeHiddenLifecycleStages<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>When true, entities explicitly part of hidden lifecycle stages (e.g. DRAFT, IN_REVIEW) are included
in search results.</p>
</td>
</tr>
<tr>
<td>
skipCache<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to skip cache</p>
</td>
</tr>
<tr>
<td>
maxAggValues<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The maximum number of values in an facet aggregation</p>
</td>
</tr>
<tr>
<td>
fulltext<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Structured or unstructured fulltext query</p>
</td>
</tr>
<tr>
<td>
skipHighlighting<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to skip highlighting</p>
</td>
</tr>
<tr>
<td>
skipAggregates<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to skip aggregates/facets</p>
</td>
</tr>
<tr>
<td>
getSuggestions<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to request for search suggestions on the _entityName virtualized field</p>
</td>
</tr>
<tr>
<td>
groupingSpec<br />
<a href="/docs/graphql/inputObjects#groupingspec"><code>GroupingSpec</code></a>
</td>
<td>
<p>Additional grouping specifications to apply to the search results
Grouping specifications will control how search results are grouped together
in the response. This is currently being used to group schema fields (columns)
as datasets, and in the future will be used to group other entities as well.
Note: This is an experimental feature and is subject to change.</p>
</td>
</tr>
<tr>
<td>
includeSoftDeleted<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to include soft deleted entities</p>
</td>
</tr>
<tr>
<td>
includeRestricted<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to include restricted entities</p>
</td>
</tr>
<tr>
<td>
customHighlightingFields<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>fields to include for custom Highlighting</p>
</td>
</tr>
<tr>
<td>
highlightFields<br />
<a href="/docs/graphql/inputObjects#highlightfieldoverrides"><code>HighlightFieldOverrides</code></a>
</td>
<td>
<p>Search V3 adjustment of the template highlight set. replace cannot be combined with add or
remove. An empty object clears the template set. customHighlightingFields replaces the set.
skipHighlighting clears it.</p>
</td>
</tr>
<tr>
<td>
includeStructuredPropertyFacets<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not to fetch and request for structured property facets when doing a search</p>
</td>
</tr>
<tr>
<td>
filterNonLatestVersions<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Determines whether to filter out any non-latest entity version if entity is part of a Version Set, default true</p>
</td>
</tr>
<tr>
<td>
includeExplain<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Include Elasticsearch scoring explanation in search results.
Explanations appear in SearchResult.extraProperties with key &#39;_explain&#39;.
Note: Adds computational overhead - use for debugging only.</p>
</td>
</tr>
<tr>
<td>
searchType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Elasticsearch search type for controlling IDF calculation across shards.</p>
<ul>
<li>QUERY_THEN_FETCH: Shard-local IDF (default, faster, production behavior)</li>
<li>DFS_QUERY_THEN_FETCH: Global IDF across all shards (slower, more accurate for debugging)
Note: DFS mode adds 20-50% latency overhead - use for debugging only.</li>
</ul>
</td>
</tr>
<tr>
<td>
minScore<br />
<a href="/docs/graphql/scalars#float"><code>Float</code></a>
</td>
<td>
<p>Minimum relevance score (inclusive) for the semantic (kNN) search path. Hits scoring below this
floor are dropped, letting an agent abstain instead of returning weak matches. Currently honored
only by the semantic search path.</p>
<p>The value is compared against the engine&#39;s raw kNN relevance score (cosine-derived), which is not
a normalized 0..1 value; its scale depends on the embedding model and search engine, so a suitable
floor must be calibrated per deployment rather than assumed.</p>
</td>
</tr>
<tr>
<td>
searchTemplate<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Caller-selected search template URN (<code>`urn:li:searchTemplate:`&lt;id&gt;</code>). When set, the server uses this
template and skips query classification and engine lookup. The resolved template is not written
back onto this field. The caller must have the MANAGE_SYSTEM_OPERATIONS privilege.</p>
</td>
</tr>
</tbody>
</table>

## SearchInput

Input arguments for a full text search query

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#entitytype"><code>EntityType!</code></a>
</td>
<td>
<p>The Metadata Entity type to be searched against</p>
</td>
</tr>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The raw query string</p>
</td>
</tr>
<tr>
<td>
start<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The offset of the result set</p>
</td>
</tr>
<tr>
<td>
count<br />
<a href="/docs/graphql/scalars#int"><code>Int</code></a>
</td>
<td>
<p>The number of entities to include in result set</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<blockquote>Deprecated: Use `orFilters`- they are more expressive</blockquote>

<p>Deprecated in favor of the more expressive orFilters field
Facet filters to apply to search results. These will be &#39;AND&#39;-ed together.</p>
</td>
</tr>
<tr>
<td>
orFilters<br />
<a href="/docs/graphql/inputObjects#andfilterinput"><code>[AndFilterInput!]</code></a>
</td>
<td>
<p>A list of disjunctive criterion for the filter. (or operation to combine filters)</p>
</td>
</tr>
<tr>
<td>
searchFlags<br />
<a href="/docs/graphql/inputObjects#searchflags"><code>SearchFlags</code></a>
</td>
<td>
<p>Flags controlling search options</p>
</td>
</tr>
</tbody>
</table>

## SearchRequestContext

Context that defines a search page requesting recommendatinos

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
query<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Search query</p>
</td>
</tr>
<tr>
<td>
filters<br />
<a href="/docs/graphql/inputObjects#facetfilterinput"><code>[FacetFilterInput!]</code></a>
</td>
<td>
<p>Faceted filters applied to search results</p>
</td>
</tr>
</tbody>
</table>

## SearchSortInput

Input required in order to sort search results

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
sortCriterion<br />
<a href="/docs/graphql/inputObjects#sortcriterion"><code>SortCriterion</code></a>
</td>
<td>
<blockquote>Deprecated: Use sortCriteria instead</blockquote>

<p>A criterion to sort search results on</p>
</td>
</tr>
<tr>
<td>
sortCriteria<br />
<a href="/docs/graphql/inputObjects#sortcriterion"><code>[SortCriterion!]</code></a>
</td>
<td>
<p>A list of values to sort search results on</p>
</td>
</tr>
</tbody>
</table>

## SetLogicalParentInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
parentUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## SortCriterion

A single sorting criterion for sorting search.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
field<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A field upon which we&#39;ll do sorting on.</p>
</td>
</tr>
<tr>
<td>
sortOrder<br />
<a href="/docs/graphql/enums#sortorder"><code>SortOrder!</code></a>
</td>
<td>
<p>The order in which we will be sorting</p>
</td>
</tr>
</tbody>
</table>

## SortQueriesInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
sortCriterion<br />
<a href="/docs/graphql/inputObjects#sortcriterion"><code>SortCriterion!</code></a>
</td>
<td>
<p>A criterion to sort query results on</p>
</td>
</tr>
</tbody>
</table>

## StepStateInput

The input required to update the state of a step

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The globally unique id for the step</p>
</td>
</tr>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput]!</code></a>
</td>
<td>
<p>The new properties for the step</p>
</td>
</tr>
</tbody>
</table>

## StringMapEntryInput

String map entry input

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
key<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The key of the map entry</p>
</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The value fo the map entry</p>
</td>
</tr>
</tbody>
</table>

## StructuredPropertyCriterionValueInput

Structured property criterion value input for policy matching

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
propertyUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the structured property</p>
</td>
</tr>
<tr>
<td>
values<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>Values to match for this structured property</p>
</td>
</tr>
</tbody>
</table>

## StructuredPropertyInputParams

A prompt shown to the user to collect metadata about an entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
structuredPropertyUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the structured property being applied to an entity</p>
</td>
</tr>
<tr>
<td>
values<br />
<a href="/docs/graphql/inputObjects#propertyvalueinput"><code>[PropertyValueInput!]!</code></a>
</td>
<td>
<p>The list of values you want to apply on this structured property to an entity</p>
</td>
</tr>
</tbody>
</table>

## StructuredPropertyParamsInput

Input for a structured property type prompt

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the structured property for a given form prompt</p>
</td>
</tr>
</tbody>
</table>

## StructuredPropertySettingsInput

Settings for a structured property

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
isHidden<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be hidden in the main application</p>
</td>
</tr>
<tr>
<td>
showInSearchFilters<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be displayed as a search filter</p>
</td>
</tr>
<tr>
<td>
showInAssetSummary<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be displayed in the asset sidebar</p>
</td>
</tr>
<tr>
<td>
hideInAssetSummaryWhenEmpty<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be hidden in the asset sidebar (showInAssetSummary should be enabled)
when its value is empty</p>
</td>
</tr>
<tr>
<td>
showAsAssetBadge<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be displayed as an asset badge on other asset&#39;s headers</p>
</td>
</tr>
<tr>
<td>
showInColumnsTable<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not this asset should be displayed as a column in the schema field table in a Dataset&#39;s &quot;Columns&quot; tab.</p>
</td>
</tr>
</tbody>
</table>

## SubmitFormPromptInput

Input for responding to a singular prompt in a form

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
promptId<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The unique ID of the prompt this input is responding to</p>
</td>
</tr>
<tr>
<td>
formUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form that this prompt is a part of</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#formprompttype"><code>FormPromptType!</code></a>
</td>
<td>
<p>The type of prompt that this input is responding to</p>
</td>
</tr>
<tr>
<td>
fieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The fieldPath on a schema field that this prompt submission is association with.
This should be provided when the prompt is type FIELDS_STRUCTURED_PROPERTY</p>
</td>
</tr>
<tr>
<td>
structuredPropertyParams<br />
<a href="/docs/graphql/inputObjects#structuredpropertyinputparams"><code>StructuredPropertyInputParams</code></a>
</td>
<td>
<p>The structured property required for the prompt on this entity</p>
</td>
</tr>
</tbody>
</table>

## SummaryElementInput

A summary element object for what to store on asset summaries

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
elementType<br />
<a href="/docs/graphql/enums#summaryelementtype"><code>SummaryElementType!</code></a>
</td>
<td>
<p>The summary element type</p>
</td>
</tr>
<tr>
<td>
structuredPropertyUrn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional urn of the structured property for this element if elementType is STRUCTURED_PROPERTY</p>
</td>
</tr>
</tbody>
</table>

## SystemMetadataInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
lastObserved<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
runId<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>

</td>
</tr>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>

</td>
</tr>
</tbody>
</table>

## TagAssociationInput

Input provided when updating the association between a Metadata Entity and a Tag

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tagUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Tag to add or remove</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target Metadata Entity to add or remove the Tag to</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Tag to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to attach the Tag to</p>
</td>
</tr>
</tbody>
</table>

## TagAssociationUpdate

Deprecated, use addTag or removeTag mutation instead
A tag update to be applied

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
tag<br />
<a href="/docs/graphql/inputObjects#tagupdateinput"><code>TagUpdateInput!</code></a>
</td>
<td>
<p>The tag being applied</p>
</td>
</tr>
</tbody>
</table>

## TagUpdateInput

Deprecated, use addTag or removeTag mutations instead
An update for a particular Tag entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Tag</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The display name of a Tag</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description of the tag</p>
</td>
</tr>
<tr>
<td>
ownership<br />
<a href="/docs/graphql/inputObjects#ownershipupdate"><code>OwnershipUpdate</code></a>
</td>
<td>
<p>Ownership metadata of the tag</p>
</td>
</tr>
</tbody>
</table>

## TermAssociationInput

Input provided when updating the association between a Metadata Entity and a Glossary Term

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
termUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Glossary Term to add or remove</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The target Metadata Entity to add or remove the Glossary Term from</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to attach the Glossary Term to</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to attach the Glossary Term to</p>
</td>
</tr>
</tbody>
</table>

## TestDefinitionInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
json<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The string representation of the Test
Deprecated! JSON representation is no longer supported.</p>
</td>
</tr>
</tbody>
</table>

## TypeQualifierInput

Input for specifying specific entity types as values

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
allowedTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The list of allowed entity types as urns (ie. [&quot;`urn:li:entityType:datahub.corpuser`&quot;])</p>
</td>
</tr>
</tbody>
</table>

## UnlinkPhysicalChildInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
childUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The physical child dataset URN to unlink from its logical parent.</p>
</td>
</tr>
</tbody>
</table>

## UnlinkVersionInput

Input for unlinking a versioned entity from a Version Set

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
versionSet<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The target version set</p>
</td>
</tr>
<tr>
<td>
unlinkedEntity<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The target versioned entity to unlink</p>
</td>
</tr>
</tbody>
</table>

## UpdateApplicationInput

Input properties required for update a Application

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A display name for the Application</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the Application</p>
</td>
</tr>
</tbody>
</table>

## UpdateApplicationsSettingsInput

Input required to update global applications settings.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
enabled<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether the Applications feature is enabled</p>
</td>
</tr>
</tbody>
</table>

## UpdateAssetSettingsInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the asset you are updating</p>
</td>
</tr>
<tr>
<td>
summary<br />
<a href="/docs/graphql/inputObjects#updateassetsummaryinput"><code>UpdateAssetSummaryInput</code></a>
</td>
<td>
<p>Input related to the summary page of this asset</p>
</td>
</tr>
</tbody>
</table>

## UpdateAssetSummaryInput

Input related to the summary page of this asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
template<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the template you want to set for this asset summary page</p>
</td>
</tr>
</tbody>
</table>

## UpdateBusinessAttributeInput

Input required to update Business Attribute

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>name of the business attribute</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>business attribute description</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#schemafielddatatype"><code>SchemaFieldDataType</code></a>
</td>
<td>
<p>type</p>
</td>
</tr>
</tbody>
</table>

## UpdateCorpUserLocaleSettingsInput

Input required to update locale settings for a user.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
language<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>BCP 47 language tag for the user&#39;s preferred UI language (e.g. &quot;en&quot;, &quot;de&quot;).
If not provided, the language preference will be cleared.</p>
</td>
</tr>
</tbody>
</table>

## UpdateCorpUserViewsSettingsInput

Input required to update a users settings.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
defaultView<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the View that serves as this user&#39;s personal default.
If not provided, any existing default view will be removed.</p>
</td>
</tr>
</tbody>
</table>

## UpdateDataProductInput

Input properties required for update a DataProduct

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A display name for the DataProduct</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the DataProduct</p>
</td>
</tr>
<tr>
<td>
parentDataProduct<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional URN of the parent Data Product. If omitted, the existing parent is unchanged.</p>
</td>
</tr>
</tbody>
</table>

## UpdateDeprecationInput

Input provided when setting the Deprecation status for an Entity.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the Entity to set deprecation for.</p>
</td>
</tr>
<tr>
<td>
subResourceType<br />
<a href="/docs/graphql/enums#subresourcetype"><code>SubResourceType</code></a>
</td>
<td>
<p>An optional type of a sub resource to set the deprecation for</p>
</td>
</tr>
<tr>
<td>
subResource<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional sub resource identifier to set the deprecation for</p>
</td>
</tr>
<tr>
<td>
deprecated<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether the Entity is marked as deprecated.</p>
</td>
</tr>
<tr>
<td>
decommissionTime<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>Optional - The time user plan to decommission this entity</p>
</td>
</tr>
<tr>
<td>
note<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - Additional information about the entity deprecation plan</p>
</td>
</tr>
<tr>
<td>
replacement<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional - URN to replace the entity with</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocPropagationSettingsInput

Input required to update doc propagation settings.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
docColumnPropagation<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>The default doc propagation setting for the platform.</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocumentContentsInput

Input required to update the contents of a Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to update</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional updated title for the document. If not provided, the existing title will not be updated.</p>
</td>
</tr>
<tr>
<td>
contents<br />
<a href="/docs/graphql/inputObjects#documentcontentinput"><code>DocumentContentInput</code></a>
</td>
<td>
<p>The new text contents for the Document. If not provided, the existing contents will not be updated.</p>
</td>
</tr>
<tr>
<td>
subType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional updated sub-type for the document (e.g., &quot;FAQ&quot;, &quot;Tutorial&quot;, &quot;Reference&quot;)</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocumentRelatedEntitiesInput

Input required to update the related entities of a Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to update</p>
</td>
</tr>
<tr>
<td>
relatedAssets<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional URNs of related assets (will replace existing)</p>
</td>
</tr>
<tr>
<td>
relatedDocuments<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional URNs of related documents (will replace existing)</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocumentSettingsInput

Input required to update the settings of a Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to update</p>
</td>
</tr>
<tr>
<td>
showInGlobalContext<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>Whether or not this document should be visible in the global context</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocumentStatusInput

Input required to update the status of a Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to update</p>
</td>
</tr>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#documentstate"><code>DocumentState!</code></a>
</td>
<td>
<p>The new state for the document</p>
</td>
</tr>
</tbody>
</table>

## UpdateDocumentSubTypeInput

Input required to update the sub-type of a Document

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the Document to update</p>
</td>
</tr>
<tr>
<td>
subType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new sub-type for the document (e.g., &quot;FAQ&quot;, &quot;Tutorial&quot;, &quot;Runbook&quot;). Set to null to clear the sub-type.</p>
</td>
</tr>
</tbody>
</table>

## UpdateEmbedInput

Input required to set or clear information related to rendering a Data Asset inside of DataHub.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN associated with the Data Asset to update. Only dataset, dashboard, and chart urns are currently supported.</p>
</td>
</tr>
<tr>
<td>
renderUrl<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Set or clear a URL used to render an embedded asset.</p>
</td>
</tr>
</tbody>
</table>

## UpdateFormInput

Input for updating a form

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form being updated</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new name of the form</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new description of the form</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#formtype"><code>FormType</code></a>
</td>
<td>
<p>The new type of the form</p>
</td>
</tr>
<tr>
<td>
promptsToAdd<br />
<a href="/docs/graphql/inputObjects#createpromptinput"><code>[CreatePromptInput!]</code></a>
</td>
<td>
<p>The new prompts being added to this form</p>
</td>
</tr>
<tr>
<td>
promptsToRemove<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>The IDs of the prompts to remove from this form</p>
</td>
</tr>
<tr>
<td>
actors<br />
<a href="/docs/graphql/inputObjects#formactorassignmentupdateinput"><code>FormActorAssignmentUpdateInput</code></a>
</td>
<td>
<p>Information on how this form should be assigned to users/groups</p>
</td>
</tr>
</tbody>
</table>

## UpdateGlobalViewsSettingsInput

Input required to update Global View Settings.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
defaultView<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the View that serves as the Global, or organization-wide, default.
If this field is not provided, the existing Global Default will be cleared.</p>
</td>
</tr>
</tbody>
</table>

## UpdateIncidentInput

Input for patching an existing incident. Omitted fields and null scalar values are unchanged.
Use upsertIncident when a nullable editor-owned field must be cleared.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A replacement title. Omit or set to null to leave the current title unchanged.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>A replacement description. Omit or set to null to leave the current description unchanged.</p>
</td>
</tr>
<tr>
<td>
startedAt<br />
<a href="/docs/graphql/scalars#long"><code>Long</code></a>
</td>
<td>
<p>A replacement start time. Omit or set to null to leave it unchanged; this mutation cannot clear
an existing value. Use this to set or backdate when the incident actually began.</p>
</td>
</tr>
<tr>
<td>
status<br />
<a href="/docs/graphql/inputObjects#incidentstatusinput"><code>IncidentStatusInput</code></a>
</td>
<td>
<p>A replacement status. Omit or set to null to leave the current status unchanged. Only the
supplied sub-fields (state, stage, message) are patched; unsupplied sub-fields are preserved.</p>
</td>
</tr>
<tr>
<td>
priority<br />
<a href="/docs/graphql/enums#incidentpriority"><code>IncidentPriority</code></a>
</td>
<td>
<p>A replacement priority. Omit or set to null to leave it unchanged; this mutation cannot clear an
existing value. Must be an enum name, not the integer stored on the &#39;incidentInfo&#39; aspect.</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>An optional set of resources that the incident is assigned to.
If defined, there must be at least one in the list.</p>
</td>
</tr>
<tr>
<td>
assigneeUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>A replacement set of user or group assignee urns. An empty list clears assignees.</p>
</td>
</tr>
</tbody>
</table>

## UpdateIncidentStatusInput

Input required to update status of an existing incident

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#incidentstate"><code>IncidentState!</code></a>
</td>
<td>
<p>The new state of the incident</p>
</td>
</tr>
<tr>
<td>
stage<br />
<a href="/docs/graphql/enums#incidentstage"><code>IncidentStage</code></a>
</td>
<td>
<p>Optional - The new lifecycle stage of the incident</p>
</td>
</tr>
<tr>
<td>
message<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional message associated with the new state</p>
</td>
</tr>
</tbody>
</table>

## UpdateIngestionSourceConfigInput

Input parameters for creating / updating an Ingestion Source

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
recipe<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A JSON-encoded recipe</p>
</td>
</tr>
<tr>
<td>
version<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The version of DataHub Ingestion Framework to use when executing the recipe.</p>
</td>
</tr>
<tr>
<td>
executorId<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The id of the executor to use for executing the recipe</p>
</td>
</tr>
<tr>
<td>
debugMode<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether or not to run ingestion in debug mode</p>
</td>
</tr>
<tr>
<td>
extraArgs<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>
<p>Extra arguments for the ingestion run.</p>
</td>
</tr>
</tbody>
</table>

## UpdateIngestionSourceInput

Input arguments for creating / updating an Ingestion Source

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>A name associated with the ingestion source</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The type of the source itself, e.g. mysql, bigquery, bigquery-usage. Should match the recipe.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description associated with the ingestion source</p>
</td>
</tr>
<tr>
<td>
schedule<br />
<a href="/docs/graphql/inputObjects#updateingestionsourcescheduleinput"><code>UpdateIngestionSourceScheduleInput</code></a>
</td>
<td>
<p>An optional schedule for the ingestion source. If not provided, the source is only available for run on-demand.</p>
</td>
</tr>
<tr>
<td>
config<br />
<a href="/docs/graphql/inputObjects#updateingestionsourceconfiginput"><code>UpdateIngestionSourceConfigInput!</code></a>
</td>
<td>
<p>A set of type-specific ingestion source configurations</p>
</td>
</tr>
<tr>
<td>
source<br />
<a href="/docs/graphql/inputObjects#ingestionsourcesourceinput"><code>IngestionSourceSourceInput</code></a>
</td>
<td>
<p>Optionally specify source</p>
</td>
</tr>
</tbody>
</table>

## UpdateIngestionSourceScheduleInput

Input arguments for creating / updating the schedule of an Ingestion Source

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
interval<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The cron-formatted interval describing when the job should be executed</p>
</td>
</tr>
<tr>
<td>
timezone<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the timezone in which the cron interval should be scheduled (e.g. America/Los Angeles)</p>
</td>
</tr>
</tbody>
</table>

## UpdateLineageInput

Input required in order to upsert lineage edges

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
edgesToAdd<br />
<a href="/docs/graphql/inputObjects#lineageedge"><code>[LineageEdge]!</code></a>
</td>
<td>
<p>New lineage edges to upsert</p>
</td>
</tr>
<tr>
<td>
edgesToRemove<br />
<a href="/docs/graphql/inputObjects#lineageedge"><code>[LineageEdge]!</code></a>
</td>
<td>
<p>Lineage edges to remove. Takes precedence over edgesToAdd - so edges existing both edgesToAdd
and edgesToRemove will be removed.</p>
</td>
</tr>
</tbody>
</table>

## UpdateLinkInput

Input provided when updating the association between a Metadata Entity and a Link

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
currentUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Current url of the link</p>
</td>
</tr>
<tr>
<td>
currentLabel<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Current label of the link</p>
</td>
</tr>
<tr>
<td>
linkUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The new url of the link</p>
</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The new label of the link</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#linksettingsinput"><code>LinkSettingsInput</code></a>
</td>
<td>
<p>The new optional settings input for the link</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach the link to, for example a dataset urn</p>
</td>
</tr>
</tbody>
</table>

## UpdateLogicalModelSchemaInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>URN of the logical model dataset whose columns are being changed.</p>
</td>
</tr>
<tr>
<td>
columns<br />
<a href="/docs/graphql/inputObjects#editableschemafieldinput"><code>[EditableSchemaFieldInput!]!</code></a>
</td>
<td>
<p>The full, intended column list after the edit. Replaces the existing schema.</p>
</td>
</tr>
</tbody>
</table>

## UpdateMediaInput

Input provided for filling in a post content

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#mediatype"><code>MediaType!</code></a>
</td>
<td>
<p>The type of media</p>
</td>
</tr>
<tr>
<td>
location<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The location of the media (a URL)</p>
</td>
</tr>
</tbody>
</table>

## UpdateNameInput

Input for updating the name of an entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The new name</p>
</td>
</tr>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the resource to update the name for</p>
</td>
</tr>
</tbody>
</table>

## UpdateOwnershipTypeInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The name of the Custom Ownership Type</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The description of the Custom Ownership Type</p>
</td>
</tr>
</tbody>
</table>

## UpdateParentNodeInput

Input for updating the parent node of a resource. Currently only GlossaryNodes and GlossaryTerms have parentNodes.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
parentNode<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The new parent node urn. If parentNode is null, this will remove the parent from this entity</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the resource to update the parent node for</p>
</td>
</tr>
</tbody>
</table>

## UpdatePostContentInput

Input provided for filling in a post content

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
contentType<br />
<a href="/docs/graphql/enums#postcontenttype"><code>PostContentType!</code></a>
</td>
<td>
<p>The type of post content</p>
</td>
</tr>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The title of the post</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional content of the post</p>
</td>
</tr>
<tr>
<td>
link<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional link that the post is associated with</p>
</td>
</tr>
<tr>
<td>
media<br />
<a href="/docs/graphql/inputObjects#updatemediainput"><code>UpdateMediaInput</code></a>
</td>
<td>
<p>Optional media contained in the post</p>
</td>
</tr>
</tbody>
</table>

## UpdatePostInput

Input provided when creating a Post

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the post to edit or update</p>
</td>
</tr>
<tr>
<td>
postType<br />
<a href="/docs/graphql/enums#posttype"><code>PostType!</code></a>
</td>
<td>
<p>The type of post</p>
</td>
</tr>
<tr>
<td>
content<br />
<a href="/docs/graphql/inputObjects#updatepostcontentinput"><code>UpdatePostContentInput!</code></a>
</td>
<td>
<p>The content of the post</p>
</td>
</tr>
</tbody>
</table>

## UpdateQueryInput

Input required for updating an existing Query. Requires the 'Edit Queries' privilege for all query subjects.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
properties<br />
<a href="/docs/graphql/inputObjects#updatequerypropertiesinput"><code>UpdateQueryPropertiesInput</code></a>
</td>
<td>
<p>Properties about the Query</p>
</td>
</tr>
<tr>
<td>
subjects<br />
<a href="/docs/graphql/inputObjects#updatequerysubjectinput"><code>[UpdateQuerySubjectInput!]</code></a>
</td>
<td>
<p>Subjects for the query</p>
</td>
</tr>
</tbody>
</table>

## UpdateQueryPropertiesInput

Input properties required for creating a Query. Any non-null fields will be updated if provided.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional display name for the Query</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the Query</p>
</td>
</tr>
<tr>
<td>
statement<br />
<a href="/docs/graphql/inputObjects#querystatementinput"><code>QueryStatementInput</code></a>
</td>
<td>
<p>The Query contents</p>
</td>
</tr>
</tbody>
</table>

## UpdateQuerySubjectInput

Input required for creating a Query. For now, only datasets are supported.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
datasetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the dataset that is the subject of the query</p>
</td>
</tr>
</tbody>
</table>

## UpdateSecretInput

Input arguments for updating a Secret

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The primary key of the Secret to update</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the secret for reference in ingestion recipes</p>
</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The value of the secret, to be encrypted and stored</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description for the secret</p>
</td>
</tr>
</tbody>
</table>

## UpdateServiceAccountDefaultViewInput

Input required to update a service account's default view.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The URN of the service account to update.</p>
</td>
</tr>
<tr>
<td>
defaultView<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the DataHub View to set as the default.
If null, the current default view will be removed.</p>
</td>
</tr>
</tbody>
</table>

## UpdateStructuredPropertyInput

Input for updating an existing structured property entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the structured property being updated</p>
</td>
</tr>
<tr>
<td>
displayName<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional display name for this property</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The optional description for this property</p>
</td>
</tr>
<tr>
<td>
immutable<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether the property will be mutable once it is applied or not. Default is false.</p>
</td>
</tr>
<tr>
<td>
typeQualifier<br />
<a href="/docs/graphql/inputObjects#updatetypequalifierinput"><code>UpdateTypeQualifierInput</code></a>
</td>
<td>
<p>The optional input for specifying specific entity types as values</p>
</td>
</tr>
<tr>
<td>
newAllowedValues<br />
<a href="/docs/graphql/inputObjects#allowedvalueinput"><code>[AllowedValueInput!]</code></a>
</td>
<td>
<p>Append to the list of allowed values for this property.
For backwards compatibility, this is append only.</p>
</td>
</tr>
<tr>
<td>
allowedValues<br />
<a href="/docs/graphql/inputObjects#allowedvalueinput"><code>[AllowedValueInput!]</code></a>
</td>
<td>
<p>Replace the allowed values list, preserving the given order. Existing values cannot be
removed. Do not send this together with newAllowedValues.</p>
</td>
</tr>
<tr>
<td>
setCardinalityAsMultiple<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Set to true if you want to change the cardinality of this structured property
to multiple. Cannot change from multiple to single for backwards compatibility reasons.</p>
</td>
</tr>
<tr>
<td>
newEntityTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Append to the list of entity types that this property can be applied to.
For backwards compatibility, this is append only.</p>
</td>
</tr>
<tr>
<td>
newAllowedPlatforms<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Append to the list of data platform urns that this property is restricted to.
For backwards compatibility, this is append only.</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#structuredpropertysettingsinput"><code>StructuredPropertySettingsInput</code></a>
</td>
<td>
<p>Settings for this structured property</p>
</td>
</tr>
</tbody>
</table>

## UpdateTestInput



<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The name of the Test</p>
</td>
</tr>
<tr>
<td>
category<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The category of the Test (user defined)</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Description of the test</p>
</td>
</tr>
<tr>
<td>
definition<br />
<a href="/docs/graphql/inputObjects#testdefinitioninput"><code>TestDefinitionInput!</code></a>
</td>
<td>
<p>The test definition</p>
</td>
</tr>
</tbody>
</table>

## UpdateTypeQualifierInput

Input for updating specifying specific entity types as values

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
newAllowedTypes<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Append to the list of allowed entity types as urns for this property (ie. [&quot;`urn:li:entityType:datahub.corpuser`&quot;])
For backwards compatibility, this is append only.</p>
</td>
</tr>
</tbody>
</table>

## UpdateUserHomePageSettingsInput

Input required to update a user's home page settings.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
pageTemplate<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the page template to be rendered on the home page for the user.</p>
</td>
</tr>
<tr>
<td>
newDismissedAnnouncements<br />
<a href="/docs/graphql/scalars#string"><code>[String]</code></a>
</td>
<td>
<p>The list of urns of announcement posts dismissed by the user.</p>
</td>
</tr>
<tr>
<td>
removePageTemplate<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean</code></a>
</td>
<td>
<p>Whether to remove the page template for the user.</p>
</td>
</tr>
</tbody>
</table>

## UpdateUserSettingInput

Input for updating a user setting

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/enums#usersetting"><code>UserSetting!</code></a>
</td>
<td>
<p>The name of the setting</p>
</td>
</tr>
<tr>
<td>
value<br />
<a href="/docs/graphql/scalars#boolean"><code>Boolean!</code></a>
</td>
<td>
<p>The new value of the setting</p>
</td>
</tr>
</tbody>
</table>

## UpdateViewInput

Input provided when updating a DataHub View

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The name of the View</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional description of the View</p>
</td>
</tr>
<tr>
<td>
definition<br />
<a href="/docs/graphql/inputObjects#datahubviewdefinitioninput"><code>DataHubViewDefinitionInput</code></a>
</td>
<td>
<p>The view definition itself</p>
</td>
</tr>
</tbody>
</table>

## UpsertCustomAssertionInput

Input for upserting a Custom Assertion.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entityUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The entity targeted by this assertion.</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The type of the custom assertion.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The description of this assertion.</p>
</td>
</tr>
<tr>
<td>
fieldPath<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional dataset column name targeted by this assertion.
When set, DataHub builds a schemaField URN from entityUrn + fieldPath.
Omit for dataset-level assertions. Do not pass a full schemaField URN — use the bare column name.
Deprecated: Use fieldPaths instead for multi-column support.</p>
</td>
</tr>
<tr>
<td>
fieldPaths<br />
<a href="/docs/graphql/scalars#string"><code>[String!]</code></a>
</td>
<td>
<p>Optional dataset column names targeted by this assertion.
Use this for assertions involving multiple columns. As with fieldPath, provide bare
column names — DataHub builds the schemaField URNs from entityUrn + each path.</p>
</td>
</tr>
<tr>
<td>
platform<br />
<a href="/docs/graphql/inputObjects#platforminput"><code>PlatformInput!</code></a>
</td>
<td>
<p>The external Platform associated with the assertion.
Required. Provide either PlatformInput.urn or PlatformInput.name (at least one).</p>
</td>
</tr>
<tr>
<td>
externalUrl<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Native platform URL of the Assertion</p>
</td>
</tr>
<tr>
<td>
logic<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Logic comprising a raw, unstructured assertion. for example - custom SQL query for the assertion.</p>
</td>
</tr>
<tr>
<td>
scope<br />
<a href="/docs/graphql/enums#datasetassertionscope"><code>DatasetAssertionScope</code></a>
</td>
<td>
<p>Scope of the assertion (column, rows, schema, etc.). Optional structured metadata for display.</p>
</td>
</tr>
<tr>
<td>
aggregation<br />
<a href="/docs/graphql/enums#assertionstdaggregation"><code>AssertionStdAggregation</code></a>
</td>
<td>
<p>Standardized assertion aggregation / metric.</p>
</td>
</tr>
<tr>
<td>
operator<br />
<a href="/docs/graphql/enums#assertionstdoperator"><code>AssertionStdOperator</code></a>
</td>
<td>
<p>Standardized assertion operator.</p>
</td>
</tr>
<tr>
<td>
parameters<br />
<a href="/docs/graphql/inputObjects#assertionstdparametersinput"><code>AssertionStdParametersInput</code></a>
</td>
<td>
<p>Standard parameters required for the assertion.</p>
</td>
</tr>
<tr>
<td>
nativeType<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Native assertion type (platform-specific), e.g. Great Expectations expectation name.</p>
</td>
</tr>
<tr>
<td>
nativeParameters<br />
<a href="/docs/graphql/inputObjects#stringmapentryinput"><code>[StringMapEntryInput!]</code></a>
</td>
<td>
<p>Native parameters required for the assertion.</p>
</td>
</tr>
</tbody>
</table>

## UpsertDataContractInput

Input required to upsert a Data Contract entity for an asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
entityUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the related entity. Dataset is the only entity type supported today.</p>
</td>
</tr>
<tr>
<td>
freshness<br />
<a href="/docs/graphql/inputObjects#freshnesscontractinput"><code>[FreshnessContractInput!]</code></a>
</td>
<td>
<p>The Freshness / Freshness portion of the contract. If not provided, this will be set to none.
For Dataset Contracts, it is expected that there will not be more than 1 Freshness contract. If there are, only the first will be displayed.</p>
</td>
</tr>
<tr>
<td>
schema<br />
<a href="/docs/graphql/inputObjects#schemacontractinput"><code>[SchemaContractInput!]</code></a>
</td>
<td>
<p>The schema / structural portion of the contract. If not provided, this will be set to none.
For Dataset Contracts, it is expected that there will not be more than 1 Schema contract. If there are, only the first will be displayed.</p>
</td>
</tr>
<tr>
<td>
dataQuality<br />
<a href="/docs/graphql/inputObjects#dataqualitycontractinput"><code>[DataQualityContractInput!]</code></a>
</td>
<td>
<p>The data quality portion of the contract. If not provided, this will be set to none.</p>
</td>
</tr>
<tr>
<td>
state<br />
<a href="/docs/graphql/enums#datacontractstate"><code>DataContractState</code></a>
</td>
<td>
<p>The state of the data contract. If not provided, it will be in ACTIVE mode by default.</p>
</td>
</tr>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>Optional ID of the contract you want to create. Only applicable if this is a create operation. If not provided, a random
id will be generated for you.</p>
</td>
</tr>
</tbody>
</table>

## UpsertDataHubConnectionInput

Input required to upsert a new DataHub connection.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
id<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional ID to use when creating the URN of the connection. If none is provided,
a random UUID will be generated automatically.</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#datahubconnectiondetailstype"><code>DataHubConnectionDetailsType!</code></a>
</td>
<td>
<p>The type or format of connection</p>
</td>
</tr>
<tr>
<td>
platformUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>Urn of the associated platform</p>
</td>
</tr>
<tr>
<td>
json<br />
<a href="/docs/graphql/inputObjects#datahubjsonconnectioninput"><code>DataHubJsonConnectionInput</code></a>
</td>
<td>
<p>A JSON-encoded connection. This must be present when type is JSON.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>An optional name for this connection entity</p>
</td>
</tr>
</tbody>
</table>

## UpsertIncidentInput

Complete editable state for an existing incident. The editor uses this operation so nullable
fields such as priority can be intentionally cleared. The incident type, source, creation audit,
and startedAt value are preserved because they are not editable in this form.

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
title<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The title associated with the incident. Omit or set to null to clear it.</p>
</td>
</tr>
<tr>
<td>
description<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The description associated with the incident. Omit or set to null to clear it.</p>
</td>
</tr>
<tr>
<td>
status<br />
<a href="/docs/graphql/inputObjects#incidentstatusinput"><code>IncidentStatusInput!</code></a>
</td>
<td>
<p>The complete status of the incident.</p>
</td>
</tr>
<tr>
<td>
priority<br />
<a href="/docs/graphql/enums#incidentpriority"><code>IncidentPriority</code></a>
</td>
<td>
<p>An optional priority for the incident. Omit or set to null to clear it.</p>
</td>
</tr>
<tr>
<td>
resourceUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The complete set of resources associated with the incident. It must not be empty.</p>
</td>
</tr>
<tr>
<td>
assigneeUrns<br />
<a href="/docs/graphql/scalars#string"><code>[String!]!</code></a>
</td>
<td>
<p>The complete set of user or group assignee urns. Use an empty list to clear assignees.</p>
</td>
</tr>
</tbody>
</table>

## UpsertLinkInput

Input provided when upsert the association between a Metadata Entity and a Link

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
linkUrl<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The url of the link to add or update</p>
</td>
</tr>
<tr>
<td>
label<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The url of the link to add or update</p>
</td>
</tr>
<tr>
<td>
resourceUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the resource or entity to attach the link to, for example a dataset urn</p>
</td>
</tr>
<tr>
<td>
settings<br />
<a href="/docs/graphql/inputObjects#linksettingsinput"><code>LinkSettingsInput</code></a>
</td>
<td>
<p>Optional settings input for this link</p>
</td>
</tr>
</tbody>
</table>

## UpsertPageModuleInput

Input for creating or updating a DataHub page module

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The URN of the page module to update. If not provided, a new module will be created.</p>
</td>
</tr>
<tr>
<td>
name<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The display name of this module</p>
</td>
</tr>
<tr>
<td>
type<br />
<a href="/docs/graphql/enums#datahubpagemoduletype"><code>DataHubPageModuleType!</code></a>
</td>
<td>
<p>The type of this module</p>
</td>
</tr>
<tr>
<td>
scope<br />
<a href="/docs/graphql/enums#pagemodulescope"><code>PageModuleScope!</code></a>
</td>
<td>
<p>The scope of this module and who can use/see it</p>
</td>
</tr>
<tr>
<td>
params<br />
<a href="/docs/graphql/inputObjects#pagemoduleparamsinput"><code>PageModuleParamsInput!</code></a>
</td>
<td>
<p>The specific parameters stored for this module</p>
</td>
</tr>
</tbody>
</table>

## UpsertPageTemplateInput

Input for adding or updating a DataHubPageTemplate entity

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
urn<br />
<a href="/docs/graphql/scalars#string"><code>String</code></a>
</td>
<td>
<p>The urn of the page template if updating, empty if creating a new page template</p>
</td>
</tr>
<tr>
<td>
rows<br />
<a href="/docs/graphql/inputObjects#pagetemplaterowinput"><code>[PageTemplateRowInput!]!</code></a>
</td>
<td>
<p>The rows of a page template</p>
</td>
</tr>
<tr>
<td>
assetSummary<br />
<a href="/docs/graphql/inputObjects#pagetemplateassetsummaryinput"><code>PageTemplateAssetSummaryInput</code></a>
</td>
<td>
<p>The optional info for asset summaries on this template</p>
</td>
</tr>
<tr>
<td>
scope<br />
<a href="/docs/graphql/enums#pagetemplatescope"><code>PageTemplateScope!</code></a>
</td>
<td>
<p>The scope of the template ie. is it personal or global</p>
</td>
</tr>
<tr>
<td>
surfaceType<br />
<a href="/docs/graphql/enums#pagetemplatesurfacetype"><code>PageTemplateSurfaceType!</code></a>
</td>
<td>
<p>The area that this template is used in</p>
</td>
</tr>
</tbody>
</table>

## UpsertStructuredPropertiesInput

Input for upserting structured properties on a given asset

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
assetUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the asset that we are updating</p>
</td>
</tr>
<tr>
<td>
structuredPropertyInputParams<br />
<a href="/docs/graphql/inputObjects#structuredpropertyinputparams"><code>[StructuredPropertyInputParams!]!</code></a>
</td>
<td>
<p>The list of structured properties you want to upsert on this asset</p>
</td>
</tr>
</tbody>
</table>

## VerifyFormInput

Input for verifying forms on entities

<p style={{ marginBottom: "0.4em" }}><strong>Arguments</strong></p>

<table>
<thead><tr><th>Name</th><th>Description</th></tr></thead>
<tbody>
<tr>
<td>
formUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the form being verified on an entity</p>
</td>
</tr>
<tr>
<td>
entityUrn<br />
<a href="/docs/graphql/scalars#string"><code>String!</code></a>
</td>
<td>
<p>The urn of the entity that is having a form verified on it</p>
</td>
</tr>
</tbody>
</table>

