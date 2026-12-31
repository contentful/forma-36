---
title: What's new
slug: '/whats-new'
section: 'introduction'
---

The Changelog gives an overview of the changes we've made to Forma 36

<!-- CHANGELOG:INSERT -->

## 31-12-2026

**F36 Icon** `v6.37.3`

- Fix Phosphor-based icons being unmounted and remounted on every render. The `as` component passed to `Icon` was recreated on each render, so any re-render (for example a `Tooltip` opening on an `IconButton`) replaced the `<svg>` node. When that happened between mousedown and mouseup, the browser did not dispatch `click` and the first click was lost.

## 19-12-2026

**F36 Modal** `v6.37.2`

- DisplayModal: make `children` optional and only render the content and controls wrappers when `children` / `controls` are provided. Vertical spacing between Modal elements is no longer handled by individual components but by the containers flex gap property.

## 18-12-2026

**F36 Modal** `v6.37.1`

- Adjust spacing for oversized illustrations and long titles.

## 12-12-2026

**F36 Icons** `v6.37.0`

- Add TrafficSignIcon from Phosphor with Default/Active variants

## 02-12-2026

**F36 Modal** `v6.35.0`

- Add `modalHeaderProps` to BasicModal for consistency with DisplayModal and ConfirmationModal. `headerProps` is deprecated and will be removed in v7.

**F36 Modal** `v6.36.0`

- Add `shouldDisableCloseButton` to `Modal` to disable the header close button, e.g. while an async action is pending.

## 28-11-2026

**F36 Icons** `v6.34.0`

- Add ScrollIcon from Phosphor

## 25-11-2026

**F36 Codemod** `v7.1.0`

- Improve the Modal interface, add the ModalBasic and DisplayModal variants, and rename ModalConfirm to ConfirmationModal (ModalConfirm is still exported but deprecated). Add codemods to migrate.

**F36 Core** `v6.33.0`

- Improve the Modal interface, add the ModalBasic and DisplayModal variants, and rename ModalConfirm to ConfirmationModal (ModalConfirm is still exported but deprecated). Add codemods to migrate.

**F36 Modal** `v6.33.0`

- Improve the Modal interface, add the ModalBasic and DisplayModal variants, and rename ModalConfirm to ConfirmationModal (ModalConfirm is still exported but deprecated). Add codemods to migrate.

## 24-11-2026

**F36 Menu** `v6.32.0`

- Add Menu.TriggerButton component as new standard trigger

**F36 Popover** `v6.32.0`

- export PopoverTriggerButton and PopoverTriggerButtonProps

## 18-11-2026

**F36 Navbar** `v6.31.2`

- Fix accessible menu trigger semantics for icon-only navbar items and account menus

## 14-11-2026

**F36 Popover** `v6.31.0`

- Add Popover.TriggerButton component as new standard trigger

**F36 Icons** `v6.31.1`

- feat(icons): add PlayIcon

**F36 Codemod** `v7.0.0`

- Upgrade execa to v10 and require Node.js 22 or newer. Update the package update flow to use execa's supported command API.

## 05-11-2026

**F36 Button** `v6.30.0`

- Add a transparent ToggleButton variant.

## 31-10-2026

**F36 Icons** `v6.29.0`

- Add ArrowsMergeRightIcon with default and active variants.

## 30-10-2026

**F36 Tooltip** `v6.28.1`

- Standardize tooltip layout with start-aligned text, consistent padding, and a 240px default maximum width.

## 23-10-2026

**F36 Modal** `v6.28.0`

- Improves the accessibility of Modals by automatic linking of title and subtitle to aria-labelledby and aria-describedby.

## 17-10-2026

**F36 Empty State** `v6.27.1`

- Declare `@contentful/f36-core` as a dependency so its types are referenced instead of being inlined into the bundled type declarations.

## 15-10-2026

**F36 Icons** `v6.27.0`

- Add CaretDownUpIcon with default and active variants.

## 14-10-2026

**F36 Layout** `v6.25.0`

- Change prop type of new HeaderInner (alpha) component to accept ReactElements and not only strings for title

**F36 Button** `v6.26.0`

- Add tiny and icon-only ToggleButton variants.

## 09-10-2026

**F36 Icons** `v6.24.0`

- Add ToggleLeftIcon from Phosphor with Default/Active variants

## 06-10-2026

**F36 Icons** `v6.23.0`

- Add SignpostIcon from Phosphor with Default/Active variants

## 19-09-2026

**F36 List** `v6.22.1`

- feat: 🎸 add ref prop to ListItem

## 11-09-2026

**F36 Icons** `v6.21.0`

- Add LayoutIcon and RulerIcon from Phosphor

**F36 Icons** `v6.22.0`

- Add ScalpelRectangleDashedIcon and SlotIcon custom icons

## 10-09-2026

**F36 Accordion** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Asset** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Autocomplete** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Avatar** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Badge** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Button** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Card** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Collapse** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Copybutton** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Datepicker** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Datetime** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Drag Handle** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Empty State** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Entity List** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Forms** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Header** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Image** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Layout** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 List** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Menu** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Modal** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Multiselect** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Navbar** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Navlist** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Note** `v6.20.2`

- chore: replace tsup build with tsdown build

**F36 Notification** `v6.20.2`

- chore: replace tsup build with tsdown build

## 27-08-2026

**F36 Navbar** `v6.20.1`

- refactor(navbar): remove environment icon resizing

## 22-08-2026

**F36 Tokens** `v6.3.1`

- fix: 🐛 restore CSS and JSON exports in f36-tokens package

## 21-08-2026

**F36 Forms** `v6.19.1`

- Add semantic input color tokens `color-text-input-value` (gray900) and `color-text-input-placeholder` (gray500). Update TextInput, Textarea, Select, Autocomplete, and MultiSelect to use them, replacing direct gray700/gray500 references.

**F36 Tokens** `v6.3.0`

- Add semantic input color tokens `color-text-input-value` (gray900) and `color-text-input-placeholder` (gray500). Update TextInput, Textarea, Select, Autocomplete, and MultiSelect to use them, replacing direct gray700/gray500 references.

**F36 Icons** `v6.20.0`

- Add SlidersHorizontalIcon and GraphIcon from Phosphor and add custom ScalesEvenIcon with Default/Active variants (NT-3981)

## 13-08-2026

**F36 Navbar** `v6.19.0`

- This deprecates the Navbar component, because horizontal main navigation is discontinued. The component will be removed without a replacement in the next Major version.

## 10-08-2026

**F36 Icons** `v6.18.0`

- Add FlaskUserIcon.

## 07-08-2026

**F36 Icons** `v6.17.0`

- Adds `ArrowsClockwiseIcon` from Phosphor.

**F36 Navbar** `v6.17.0`

- Adds `as` property to allow overwriting of the default wrapper tag, which is set to `header`

## 25-07-2026

**F36 Table** `v6.16.2`

- Fixes the missing border for scrollable Tables

## 23-07-2026

**F36 Layout** `v6.15.1`

- fix: 🐛 correct responsive header top spacing

**F36 Button** `v6.16.0`

- feat(button): add `tiny` size variant to IconButton

**F36 Layout** `v6.16.1`

- fix: 🐛 adjust responsiv header spacing

## 21-07-2026

**F36 Layout** `v6.15.0`

- feat: 🎸 add responsive header component Layout.HeaderInner

## 15-07-2026

**F36 Skeleton** `v6.14.1`

- Fix the `SkeletonBodyText` display name

## 14-07-2026

**F36 Table** `v6.14.0`

- Extends the Table component with a third layout option `scrollable` which allows for overflow on the x axis. Additonally, in combination with the new layout option, engineers can define the first column as sticky to enable for better orientation inside the scrolling table.

## 09-07-2026

**F36 Button** `v6.13.0`

- feat(button): add `tiny` size variant

## 30-06-2026

**F36 Tokens** `v6.2.1`

- feat(tokens): add semantic data visualization tokens

## 26-06-2026

**F36 Tokens** `v6.2.0`

- feat(tokens): introduce data visualization tokens

## 24-06-2026

**F36 Icons** `v6.12.0`

- Add UserCircleDashedIcon, ChartBarIcon, BroadcastIcon, and PresentationChartIcon from Phosphor

## 16-06-2026

**F36 Collapse** `v6.11.1`

- feat(collapse): introduce the transition duration property

**F36 Tokens** `v6.1.3`

- feat(collapse): introduce the transition duration property

## 13-06-2026

`@contentful/f36-components@6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Accordion** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Asset** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Autocomplete** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Avatar** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Badge** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Button** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Card** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Collapse** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Copybutton** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Core** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Datepicker** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Datetime** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Drag Handle** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Empty State** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Entity List** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Forms** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Header** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Icon** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Icons** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Image** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Layout** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 List** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Menu** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Modal** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Multiselect** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Navbar** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Navlist** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Note** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Notification** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Pagination** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Pill** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Popover** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Progress Stepper** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Skeleton** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Spinner** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Table** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Tabs** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Text Link** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Tooltip** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Typography** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Usage Card** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Usage Count** `v6.10.1`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Utils** `v6.1.2`

- Fixes a unmatched peer dependency issue with react 18 vs 19 by making sure all packages and internal package references define both as accepted versions

**F36 Icons** `v6.11.0`

- feat(icons): add SidebarSimple icon

## 12-06-2026

**F36 Popover** `v6.10.0`

- Add `closeOnScroll` to allow popovers to stay open when an ancestor scrolls.

## 09-06-2026

**F36 Codemod** `v6.0.1`

- fix: 🤖 add missing dependencies for codemode CLI

## 04-06-2026

**F36 Card** `v6.9.0`

- Restore `actionsButtonProps['aria-label']` override behavior for card action buttons.- Pass `actionsButtonProps` through the `Card` header action path.

**F36 Pill** `v6.9.0`

- **Deprecated**
- `Pill`: Deprecated in favor of `PillNext` from `@contentful/f36-pill-next`. Will be removed in the next major version (v7).- Migration guide available at: https://f36.contentful.com/components/pill#migration

**F36 Card** `v6.9.1`

- Fixes the versioning of the released packages

## 01-05-2026

**F36 Icons** `v6.8.0`

- Added the `GitBranchIcon` component
- Added the `VariantIcon` component

## 25-04-2026

**F36 Typography** `v6.7.4`

- fix: removed default `wrap` value from typography components' `textWrap` property

## 23-04-2026

**F36 Typography** `v6.7.3`

- feat: added `textWrap` property to typography components (`Caption`, `DisplayText`, `Heading`, `Paragraph`, `SectionHeading`, `Subheading`, and `Text`)

## 22-04-2026

**F36 Icons** `v6.7.2`

- feat: add BuildingBlock icon

## 01-04-2026

**F36 Utils** `v6.1.1`

- feat: allow react 18.3+ peer dependency

## 25-02-2026

**F36 Avatar** `v6.7.0`

- Add a `withTriggerWrapper` prop to Tooltip to allow configuring whether to inject an extra wrapper element around the trigger.

**F36 Button** `v6.7.0`

- Add a `withTriggerWrapper` prop to Tooltip to allow configuring whether to inject an extra wrapper element around the trigger.

**F36 Copybutton** `v6.7.0`

- Add a `withTriggerWrapper` prop to Tooltip to allow configuring whether to inject an extra wrapper element around the trigger.

**F36 Tooltip** `v6.7.0`

- Add a `withTriggerWrapper` prop to Tooltip to allow configuring whether to inject an extra wrapper element around the trigger.

**F36 Tooltip** `v6.7.1`

- fix: tooltip return type

## 24-02-2026

**F36 Accordion** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Asset** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Autocomplete** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Avatar** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Badge** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Button** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Card** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Collapse** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Copybutton** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Datepicker** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Datetime** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Drag Handle** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Empty State** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Entity List** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Forms** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Header** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Icon** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Icons** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Image** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Layout** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 List** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Menu** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Modal** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Multiselect** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Navbar** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Navlist** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Note** `v6.6.1`

- feat: allow react 18.3+ peer dependency

**F36 Notification** `v6.6.1`

- feat: allow react 18.3+ peer dependency

## 21-02-2026

**F36 Icons** `v6.6.0`

- add calendar x icon

## 20-02-2026

**F36 Button** `v6.5.1`

- fix(button): adjust merged `IconButton` when a tooltip is used with a `ButtonGroup`.

**F36 Tokens** `v6.1.2`

- chore(tokens): update build process

## 19-02-2026

**F36 Tokens** `v6.1.1`

- fix(tokens): re-export default []

## 18-02-2026

**F36 Badge** `v6.4.0`

- Add explicit `as` prop to Badge component for TypeScript support. While the prop was previously functional through the spread operator, it now has proper type definitions, allowing developers to customize the underlying HTML element (e.g., render as `span` instead of `div`) with full IDE autocomplete and type checking. This resolves HTML validation issues when Badge needs to be used within inline contexts.

**F36 Notification** `v6.5.0`

- feat(notification-item): deprecate `withCloseButton`

## 16-02-2026

**F36 Autocomplete** `v6.3.2`

- fix(autocomplete): adjust popover container width

**F36 Popover** `v6.3.2`

- fix(autocomplete): adjust popover container width

## 16-02-2026

**F36 Icons** `v6.2.0`

- Added the QrCodeIcon to the icon library.

**F36 Menu** `v6.3.0`

- Make the useTypeahead feature of floating-ui a controllable property and disabled per default.

**F36 Tooltip** `v6.3.1`

- chore(tooltip): adjust vertical offset

## 16-02-2026

`@contentful/f36-components@6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Accordion** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Asset** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Autocomplete** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Avatar** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Badge** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Button** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Card** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Collapse** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Copybutton** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Core** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Datepicker** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Datetime** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Drag Handle** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Empty State** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Entity List** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Forms** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Header** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Icon** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Icons** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Image** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Layout** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 List** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Menu** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Modal** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Multiselect** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Navbar** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Navlist** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Note** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Notification** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Pagination** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Pill** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Popover** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Progress Stepper** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Skeleton** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Spinner** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Table** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Tabs** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Text Link** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Tokens** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Tooltip** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Typography** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Usage Card** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Usage Count** `v6.1.0`

- Exit pre-release mode and release first major version 6

**F36 Utils** `v6.1.0`

- Exit pre-release mode and release first major version 6

## 29-11-2025

**F36 Icons** `v5.9.0`

- add FadersHorizontalIcon to icon library

## 19-11-2025

**F36 Pagination** `v5.8.1`

- feat(Pagination): add support for custom total items label

## 11-11-2025

**F36 Icons** `v5.8.0`

- new icons for app logo

## 08-11-2025

**F36 Icons** `v5.7.0`

- feat: add square split horizontal icon

## 30-09-2025

**F36 Badge** `v5.6.0`

- Adds global util function for mapping component variant to color token

**F36 Button** `v5.6.0`

- Adds global util function for mapping component variant to color token

**F36 Forms** `v5.6.0`

- Adds global util function for mapping component variant to color token

**F36 Note** `v5.6.0`

- Adds global util function for mapping component variant to color token

**F36 Utils** `v5.2.0`

- Adds global util function for mapping component variant to color token

## 24-09-2025

**F36 Icons** `v5.5.0`

- Add `TrayArrowUpIcon`
- Add `TrayArrowDownIcon`

## 18-09-2025

**F36 Pagination** `v5.4.1`

- Improves the accessibility and the test coverage of the Pagination component

## 12-09-2025

**F36 Usage Card** `v5.3.0`

- Adds includedLabel prop to UsageCount; Fixes tooltip type in UsageCard

**F36 Usage Count** `v5.3.0`

- Adds includedLabel prop to UsageCount; Fixes tooltip type in UsageCard

**F36 Usage Count** `v5.4.0`

- Makes quota of type string and number

## 11-09-2025

**F36 Icons** `v5.2.0`

- Add `GlobeXIcon`

## 09-09-2025

**F36 Icons** `v5.1.1`

- fix(icons): pin phosphor to version with new names and working ESM build

## 30-08-2025

`@contentful/f36-components@5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Accordion** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Asset** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Autocomplete** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Avatar** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Badge** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Button** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Card** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Collapse** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Copybutton** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Core** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Datepicker** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Datetime** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Drag Handle** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Empty State** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Entity List** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Forms** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Header** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Icon** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Icons** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Image** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Layout** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 List** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Menu** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Modal** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Multiselect** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Navbar** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Navlist** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Note** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Notification** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Pagination** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Pill** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Popover** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Progress Stepper** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Skeleton** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Spinner** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Table** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Tabs** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Text Link** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Tokens** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Tooltip** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Typography** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Usage Card** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Usage Count** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

**F36 Utils** `v5.1.0`

- Bumping one minor version to prevent conflicts with the previously major release that happened by mistake 3 years ago.

## 30-07-2025

**F36 Core** `v4.81.1`

- fix(core): adjust Grid, Grid.Item and Flex components alignment properties

## 23-07-2025

**F36 Datepicker** `v4.81.0`

- Add custom placeholder prop for datepicker placeholder override

## 12-07-2025

**F36 Usage Card** `v4.1.0`

- Introduces UsageCard component for rendering usage data.

## 11-07-2025

**F36 Usage Count** `v4.1.0`

- Introduces UsageCount component for rendering usage related values.

## 04-07-2025

**F36 Multiselect** `v4.80.5`

- feat: [] fix multiselect release

## 03-07-2025

**F36 Multiselect** `v4.26.2`

- feat: add triggerbuttonprops to multiselect

## 24-06-2025

**F36 Autocomplete** `v4.80.4`

- chore: bump remnants of vulnerable babel-runtime version

**F36 Icons** `v4.29.1`

- Fixes the viewbox of the Subscript Icon to display the icon correctly.

## 20-05-2025

**F36 Autocomplete** `v4.80.3`

- Fix vulnerability issue with babel-runtime dev dependency

## 17-05-2025

**F36 Multiselect** `v4.26.1`

- Enable localisation of the Multiselect component by offering new optional properties

## 14-05-2025

**F36 Table** `v4.80.2`

- Enables localization of sortable table cells by adding aria-label prop for sort button.

## 08-05-2025

**F36 Pagination** `v4.80.0`

- Enables localisation of Pagination Component by introducing new optional properties for labels.

**F36 Pill** `v4.80.0`

- Enables localisation of Pill component by offering new optional props for aria-label on the close button.

**F36 Notification** `v4.80.1`

- Enables localization of NotificationItem component by offering new optional props for aria-label on the close button.

## 07-05-2025

**F36 Note** `v4.79.2`

- Enables overwriting the aria-label on the close button.

## 25-03-2025

**F36 Typography** `v4.79.1`

- Remove enforced text transformations which caused wrong formatting for uppercase words insie the SectionHeading component

## 20-03-2025

**F36 Menu** `v4.79.0`

- Allow overwriting placement and isAutoalignmentEnabled for Submenu component

## 11-03-2025

**F36 Multiselect** `v4.26.0`

- feat(multiselect): allow passing React children instead of string labels to options

## 26-02-2025

**F36 Autocomplete** `v4.78.0`

- Unifies the applied styles of the following Components: Autocomplete, Menu, Multiselect, Navlist.
- Exposes a new utility styling function `getMenuItemStyles({isActive?:boolean, isDisabled?: boolean })`

**F36 Core** `v4.78.0`

- Unifies the applied styles of the following Components: Autocomplete, Menu, Multiselect, Navlist.
- Exposes a new utility styling function `getMenuItemStyles({isActive?:boolean, isDisabled?: boolean })`

**F36 Menu** `v4.78.0`

- Unifies the applied styles of the following Components: Autocomplete, Menu, Multiselect, Navlist.
- Exposes a new utility styling function `getMenuItemStyles({isActive?:boolean, isDisabled?: boolean })`

**F36 Multiselect** `v4.25.1`

- Unifies the applied styles of the following Components: Autocomplete, Menu, Multiselect, Navlist.
- Exposes a new utility styling function `getMenuItemStyles({isActive?:boolean, isDisabled?: boolean })`

## 15-02-2025

**F36 Core** `v4.77.5`

- feat(GlobalStyles): improve lowercase L (l) and uppercase i (I) readability

**F36 Typography** `v4.77.5`

- feat(GlobalStyles): improve lowercase L (l) and uppercase i (I) readability

## 04-02-2025

**F36 Entity List** `v4.77.4`

- fix(EntityListItem): skeleton loader height, drag handle shrinking, and card action and badge wrapping

## 11-01-2025

**F36 Header** `v4.77.3`

- Enables a dynamic string for the aria-label on the BackButton in the Header Component.

## 10-01-2025

**F36 Core** `v4.76.0`

- add Geist typeface as new default

**F36 Tokens** `v4.2.0`

- add Geist typeface as new default

**F36 Avatar** `v4.77.0`

- Update default show delay

**F36 Tooltip** `v4.77.0`

- Update default show delay

**F36 Autocomplete** `v4.77.1`

- Enable dynamic `aria-label` value

**F36 Modal** `v4.77.2`

- Enable dynamic `aria-label` value

## 08-01-2025

**F36 Menu** `v4.75.4`

- Don’t focus menu if menu has just been removed

## 07-01-2025

**F36 Menu** `v4.75.3`

- Fix menu with all items disabled not closing on blur

## 17-12-2024

**F36 Copybutton** `v4.75.2`

- Enable dynamic `aria-label` values.

## 13-12-2024

**F36 Avatar** `v4.75.1`

- Improves contrast ratio of Avatar default border color.

## 12-12-2024

**F36 Typography** `v4.75.0`

- Enables overwriting of fontColor and marginBottom props on Typography components: Caption, DisplayText, Heading, Paragraph, SectionHeading, Subheading
- Omits 'color' default property from Text component, in favor of 'fontColor' property.
- Improves Types for Caption, DisplayText, Heading, Paragraph, SectionHeading, Subheading to fix Type mismatch with "as" proptery.

## 28-11-2024

**F36 Button** `v4.74.3`

- docs(IconButton): update public documentation + prop API

## 19-11-2024

**F36 Button** `v4.74.2`

- We keep startIcon visible even when isLoading flag is true, we replace only endIcon with loading icon

## 07-11-2024

**F36 Multiselect** `v4.25.0`

- improve option label highlighting by trimming the search value
- show option label if there is no match with the search value

## 17-10-2024

**F36 Table** `v4.74.1`

- fix(table): add f36-utils dependency

## 11-10-2024

**F36 Avatar** `v4.74.0`

- increase inner white padding for app variant

## 10-10-2024

**F36 Tokens** `v4.1.0`

- feat(tokens): smaller font-size-2xl
- feat(display-text): smaller line-height to match new font-size-2xl size

**F36 Typography** `v4.72.0`

- feat(tokens): smaller font-size-2xl
- feat(display-text): smaller line-height to match new font-size-2xl size

**F36 Header** `v4.73.0`

- feat(header): render title as h1

## 08-10-2024

**F36 Avatar** `v4.71.2`

- Shrink image to reduce overlapping with the color border
- Round overlay icon for app variant

## 27-09-2024

`@contentful/f36-components@4.71.1`

- fix: add className prop to progressStepper component

## 21-09-2024

**F36 Avatar** `v4.71.0`

- Avatar size and loading skeleton
- Allow custom size

## 13-09-2024

**F36 Avatar** `v4.70.0`

- always render contrast border

## 12-09-2024

**F36 Header** `v4.69.2`

- The header component exports now a fixed header height constant

## 10-09-2024

**F36 Notification** `v4.69.1`

- chore: remove swc helpers

## 03-09-2024

**F36 Button** `v4.69.0`

- Offers new `withTooltip:boolean` `tooltipProps: TooltipProps` properties on the IconButton to show a built-in `Tooltip` as well to pass down additional properties. Showing of the Tooltip has a delay of 600ms. It uses the provided `aria-label` as default content.

## 08-08-2024

**F36 Typography** `v4.68.0`

- Update styling of SectionHeading component

**F36 Entity List** `v4.68.1`

- fix(EntityListItem): differentiate click events for entire entity card, and actions menu
- It was previously impossible to differentiate when a user was clicking the menu trigger/menu
- and when they were clicking anywhere else in the entity card, because events that occur in
- the trigger/menu were also bubbling up the to the onclick handler for the entire card.
- This PR also resolves a react validateDOM() warning, because when rendering an action menu,
- we were rendering a button within a button.
- The solution was to create a fragment container with 2 children, the first containing the
- actual entity card elements like thumbnail, title, description etc. and the second
- containing the optional actions menu. That way, click events from either component do not
- clash with eachother.

## 31-07-2024

**F36 Modal** `v4.67.4`

- refactor: adjust modal header border-color to `gray/200`

## 23-07-2024

**F36 Entity List** `v4.67.3`

- remove v5-alpha icons dependency

**F36 Icons** `v4.29.0`

- add paintbrush icon

## 13-07-2024

**F36 Entity List** `v4.67.2`

- feat(entity-list-item): add support for Experience type entity

## 05-07-2024

**F36 Multiselect** `v4.24.0`

- feat: add clear selection button to multiselect
- Adds a new property to show a shortcut link to clear the current selection. The link only is visible when there is more than one option selected.

## 28-06-2024

**F36 Collapse** `v4.67.1`

- Fix issue on Collapse with animating and flashing on initial render

## 11-06-2024

**F36 Card** `v4.67.0`

- Add support for a custom badge to the `AssetCard`

## 07-06-2024

**F36 Modal** `v4.66.0`

- `closeAll()` awaits for all modals to be closed

## 06-06-2024

`@contentful/f36-components@4.65.9`

- Move Header from alpha package to automatic release.

**F36 Header** `v4.65.9`

- Move Header from alpha package to automatic release.

## 29-05-2024

**F36 Button** `v4.65.8`

- Pass color prop to icon from button

## 24-05-2024

`@contentful/f36-components@4.65.7`

- feat(changesets): move avatar from alpha package to automatic release [AHOY-3166]

**F36 Avatar** `v4.65.7`

- feat(changesets): move avatar from alpha package to automatic release [AHOY-3166]

**F36 Image** `v4.65.7`

- feat(changesets): move avatar from alpha package to automatic release [AHOY-3166]

## 14-05-2024

**F36 Navbar** `v4.2.0`

- Introduce new notification 'info' variant for NavbarAccount component

**F36 Navbar** `v4.65.6`

- Add "@contentful/f36-navbar" to umbrella package as a fixed dependency

## 04-05-2024

**F36 Menu** `v4.65.5`

- Fix MenuItem component to proxy 'isDisabled' prop as native 'disabled' prop to the underlying component

## 01-05-2024

`@contentful/f36-components@4.65.4`

- Add disabled attribute to NavList.Item when isDisabled is passed

## 30-04-2024

**F36 Core** `v4.65.2`

- feat: add custom omit utility type

**F36 Core** `v4.65.3`

- fix: export type

## 27-04-2024

**F36 Badge** `v4.65.1`

- fix(badge): restore default text transform capitalizing only the first word

## 26-04-2024

**F36 Icons** `v4.28.2`

- Un-deprecate icons that will be migrated by codemod in the future

## 25-04-2024

**F36 Badge** `v4.65.0`

- add prop to customize CSS text transforms

**F36 Icons** `v4.28.1`

- Deprecate icons that will be removed in a future breaking change

## 12-04-2024

**F36 Codemod** `v4.5.0`

- Deprecate trimmed icon variations

**F36 Icon** `v4.63.0`

- Deprecate trimmed icon variations

**F36 Icons** `v4.28.0`

- Deprecate trimmed icon variations

**F36 Autocomplete** `v4.64.0`

- Add `showClearButton` prop to manually control clear button visibility

## 11-04-2024

**F36 Codemod** `v4.4.0`

- feat(f36-codemod): ESM

## 06-04-2024

**F36 Card** `v4.62.0`

- Entry Card supports custom action button

## 04-04-2024

**F36 Tokens** `v4.0.5`

- update default warning variant color

## 01-03-2024

**F36 Modal** `v4.61.0`

- Modal.Header now accepts children prop.

## 29-02-2024

`@contentful/f36-components@4.60.3`

- chore(f36-components): bump navbar package to latest

## 27-02-2024

**F36 Datetime** `v4.60.2`

- fix: drop transformation to UTC when creating machine readable datetime (#2680)

**F36 Multiselect** `v4.23.1`

- Allows now setting an individual itemId for the SelectAllOption component which is a divert from MultiselectOption

## 23-02-2024

**F36 Modal** `v4.60.1`

- The ModalConfirm should always render a x close button in the modal header.
- This is accomplished by passing the onClose prop from ModalConfirm to Modal.Header to ensure that the header will render a close icon to dismiss the modal.

## 17-02-2024

**F36 Multiselect** `v4.23.0`

- MultiSelect now forwards `popoverProps.onClose` providing a listener to the popover closing

## 15-02-2024

**F36 Card** `v4.60.0`

- The EntryCard component will now accept a new option Badge. This will enable users to add custom badges on the card for entities that do not share the same statuses as a contentful Entry.

## 08-02-2024

**F36 Forms** `v4.59.3`

- fix: normalize styles on elements inside an InputGroup

## 07-02-2024

**F36 Navbar** `v4.1.1`

- feat(Navbar): update Contentful logo

**F36 Button** `v4.59.2`

- fix: remove maxHeight from buttons

## 01-02-2024

**F36 Workbench** `v4.21.1`

- fix rendering glitch on Safari 17.x

**F36 Autocomplete** `v4.59.1`

- fix: update button height on autocomplete

## 31-01-2024

**F36 Button** `v4.59.0`

- Add high density support for TextInput and InputGroup

**F36 Forms** `v4.59.0`

- Add high density support for TextInput and InputGroup

## 27-01-2024

**F36 Multiselect** `v4.22.0`

- Deprecates some props that are now accepted as sub-component props searchProps- Separates the search input from the multiselect component as its own sub-component for easier to read and maintain code- Adds new property resetSearchRef as part of sub-component props

## 19-01-2024

**F36 Forms** `v4.58.4`

- Remove alpha DensityContainer component for DensityProvider usage.

**F36 Typography** `v4.58.4`

- Remove alpha DensityContainer component for DensityProvider usage.

**F36 Utils** `v4.24.3`

- Remove alpha DensityContainer component for DensityProvider usage.

## 18-01-2024

**F36 Forms** `v4.58.3`

- Add high-density support to Select (for `medium` size).- Add ellipsis text-overflow support to Select.

## 16-01-2024

**F36 Forms** `v4.58.2`

- Add high-density `font-size` and `line-height` tokens.- Add high-density support to Caption, Heading, Paragraph, Section Heading, and Subheading components.- Adjust high-density tokens for BaseCheckbox, FormLabel, HelpText, and ValidationMessage components.

**F36 Tokens** `v4.0.4`

- Add high-density `font-size` and `line-height` tokens.- Add high-density support to Caption, Heading, Paragraph, Section Heading, and Subheading components.- Adjust high-density tokens for BaseCheckbox, FormLabel, HelpText, and ValidationMessage components.

**F36 Typography** `v4.58.2`

- Add high-density `font-size` and `line-height` tokens.- Add high-density support to Caption, Heading, Paragraph, Section Heading, and Subheading components.- Adjust high-density tokens for BaseCheckbox, FormLabel, HelpText, and ValidationMessage components.

## 13-01-2024

**F36 Forms** `v4.58.1`

- Add high-density support to FormControl components (FormLabel, HelpText and ValidationMessage).
- Add high-density support to Checkbox and Radio components.

## 10-01-2024

**F36 Forms** `v4.58.0`

- Reduce top margin spacing of ValidationMessage component

## 03-01-2024

**F36 Card** `v4.57.0`

- fix styling for entry cards on smaller widths

## 12-12-2023

**F36 Tokens** `v4.0.3`

- feat(Text): add `letterSpacing` support

**F36 Typography** `v4.56.2`

- feat(Text): add `letterSpacing` support

## 09-12-2023

**F36 Core** `v4.56.1`

- Map gap 'none' to 0px

## 07-12-2023

**F36 Button** `v4.55.1`

- fix(Button): default padding for small size

**F36 Badge** `v4.56.0`

- Allow passing icons to Badge component with small size

## 06-12-2023

**F36 Copybutton** `v4.55.0`

- Make CopyButton component visual props less strict

## 02-12-2023

**F36 Button** `v4.54.5`

- Consume density context on buttons

**F36 Utils** `v4.24.2`

- Add density context to utils package

## 30-11-2023

**F36 Forms** `v4.54.4`

- Replaced hardcoded margin right with column gap

## 25-11-2023

**F36 Forms** `v4.54.3`

- fix(Radio): adjust width for large copy

## 23-11-2023

`@contentful/f36-components@4.54.2`

- Make `@types/react` & `@types/react-dom` peer dependencies

## 11-11-2023

**F36 Button** `v4.54.1`

- Fix IconButton size prop type.

## 02-11-2023

**F36 Autocomplete** `v4.54.0`

- add test ID prop for suggestion box popover to Aucomplete component

## 28-10-2023

**F36 Button** `v4.53.0`

- simplify BaseCard badge and ButtonGroup child props type

**F36 Card** `v4.53.0`

- simplify BaseCard badge and ButtonGroup child props type

## 25-10-2023

**F36 Multiselect** `v4.21.0`

- fix(Multiselect): scrolling issue

## 12-10-2023

**F36 Button** `v4.52.3`

- IconButton: adjust size, deprecate `size="large"` and `children` props.

## 11-10-2023

**F36 Icon** `v4.52.2`

- fix: add react-dom peer dependency

**F36 List** `v4.52.2`

- fix: add react-dom peer dependency

**F36 Multiselect** `v4.20.13`

- fix: add react-dom peer dependency

**F36 Pagination** `v4.52.2`

- fix: add react-dom peer dependency

**F36 Popover** `v4.52.2`

- fix: add react-dom peer dependency

**F36 Spinner** `v4.52.2`

- fix: add react-dom peer dependency

**F36 Text Link** `v4.52.2`

- fix: add react-dom peer dependency

**F36 Typography** `v4.52.2`

- fix: add react-dom peer dependency

## 30-09-2023

**F36 Text Link** `v4.52.1`

- fix(TextLink): vertical alignment when used within flexbox container

## 20-09-2023

**F36 Tooltip** `v4.51.0`

- Support ReactElement as content for Tooltips

**F36 Tooltip** `v4.52.0`

- Fix: Make content optional again

## 12-09-2023

**F36 Button** `v4.50.2`

- fix(Button): transparent variant loading icon color

## 09-09-2023

**F36 Text Link** `v4.50.1`

- fix(TextLink): vertical alignment when used in list

## 31-08-2023

**F36 Autocomplete** `v4.50.0`

- Add new props: `textOnAfterSelect?: 'clear' | 'preserve' | 'replace'`, `isOpen?: boolean; onOpen?: () => void; onClose?: () => void`, `inputValue?: string`

## 29-08-2023

**F36 Button** `v4.49.1`

- chore: remove blue border on hover; change background color on hover

## 26-08-2023

**F36 Button** `v4.49.0`

- chore: full height button group divider; remove positive/primary button border color

## 25-08-2023

**F36 Asset** `v4.48.2`

- fix(asset): set full width on Asset root

**F36 Card** `v4.48.2`

- fix(inline-entry-card): remove unsupported size prop

## 22-08-2023

**F36 Multiselect** `v4.20.12`

- Multiselect: apply style refresh to multiselect

## 17-08-2023

**F36 Button** `v4.48.1`

- chore: [F36-893] change Button border color of active and focused states

## 20-07-2023

**F36 Icon** `v4.48.0`

- Add new premium variant to Note, TextLink, Icon- Add new Diamond Icon, used as default icon for Note with premium variant

**F36 Icons** `v4.27.0`

- Add new premium variant to Note, TextLink, Icon- Add new Diamond Icon, used as default icon for Note with premium variant

**F36 Note** `v4.48.0`

- Add new premium variant to Note, TextLink, Icon- Add new Diamond Icon, used as default icon for Note with premium variant

**F36 Text Link** `v4.48.0`

- Add new premium variant to Note, TextLink, Icon- Add new Diamond Icon, used as default icon for Note with premium variant

## 19-07-2023

**F36 Datepicker** `v4.47.3`

- refactor: internal Calendar caption layout logic

## 18-07-2023

**F36 Autocomplete** `v4.47.2`

- Revert "chore: bump downshift from 6.1.12 to 7.6.0 (#2527)"

**F36 Icons** `v4.26.0`

- Add appearance icon

## 14-07-2023

**F36 Note** `v4.47.0`

- feat(note): add 'icon' prop

**F36 Datepicker** `v4.47.1`

- fix(datepicker): prevent auto scrolling to open popover

## 13-07-2023

**F36 Autocomplete** `v4.46.0`

- Update combobox aria roles- Bump downshift from 6.1.12 to 7.6.0

## 01-07-2023

**F36 Codemod** `v4.3.2`

- chore: bump semver to 7.5.3

## 30-06-2023

`@contentful/f36-components@4.45.0`

- Release Navbar stable version, include Navbar to the umbrella @contentful/f36-components package

**F36 Navbar** `v4.1.0`

- Release Navbar stable version, include Navbar to the umbrella @contentful/f36-components package

## 22-06-2023

**F36 Forms** `v4.44.0`

- Fix text overlapping for small Selects

## 09-06-2023

**F36 Core** `v4.43.0`

- add new `useImageLoaded` hook

## 08-06-2023

**F36 Button** `v4.42.0`

- feat(button): restyle negative variant
- feat(textarea): change hue of invalid border color
- feat(validation-message): change hue of negative color
- feat(icon): change hue of negative color
- feat(icon): change hue of positive color
- feat(tokens): change hue of semantic colors

**F36 Forms** `v4.42.0`

- feat(button): restyle negative variant
- feat(textarea): change hue of invalid border color
- feat(validation-message): change hue of negative color
- feat(icon): change hue of negative color
- feat(icon): change hue of positive color
- feat(tokens): change hue of semantic colors

**F36 Icon** `v4.42.0`

- feat(button): restyle negative variant
- feat(textarea): change hue of invalid border color
- feat(validation-message): change hue of negative color
- feat(icon): change hue of negative color
- feat(icon): change hue of positive color
- feat(tokens): change hue of semantic colors

**F36 Tokens** `v4.0.2`

- feat(button): restyle negative variant
- feat(textarea): change hue of invalid border color
- feat(validation-message): change hue of negative color
- feat(icon): change hue of negative color
- feat(icon): change hue of positive color
- feat(tokens): change hue of semantic colors

## 01-06-2023

**F36 Table** `v4.40.7`

- fix: differentiate th color from td
- Fix Table.Body children type

**F36 Pill** `v4.41.0`

- feat(pill): add isDraggable prop

**F36 Table** `v4.41.1`

- Fix Table.Body types

## 25-05-2023

**F36 Badge** `v4.40.4`

- feat(entity-status-badge): add isScheduled prop

**F36 Drag Handle** `v4.40.5`

- Remove background color on hover of transparent drag handle

**F36 Button** `v4.40.6`

- fix(button): keep transparent button focus background

## 23-05-2023

**F36 Button** `v4.40.3`

- fix(button): tweak transparent variant backgrounds

## 18-05-2023

**F36 Drag Handle** `v4.40.1`

- Fix DragHandle component dependencies

**F36 Modal** `v4.40.2`

- fix(modal): use border-box for controls to avoid overflow

## 16-05-2023

**F36 Drag Handle** `v4.40.0`

- Introduce style variants to DragHandle component

## 12-05-2023

**F36 Modal** `v4.38.1`

- fix animation when closing modal

**F36 Modal** `v4.39.0`

- feat: add subtitle prop to Modal

## 11-05-2023

**F36 Modal** `v4.38.0`

- New fullscreen variant for modal

## 28-04-2023

**F36 Modal** `v4.37.1`

- fix: close modal when clicking outside closely

## 26-04-2023

`@contentful/f36-components@4.36.0`

- updat changeset

**F36 Empty State** `v4.25.0`

- updat changeset

`@contentful/f36-components@4.37.0`

- (chore) -> update versions

**F36 Empty State** `v4.37.0`

- (chore) -> update versions

## 14-04-2023

**F36 Menu** `v4.35.0`

- add possibility to add icons on menu items

## 05-04-2023

**F36 Badge** `v4.34.1`

- fix(entity-status-badge): use secondary Badge variant for Archived

## 30-03-2023

**F36 Table** `v4.34.0`

- feat(table): add sorting props

## 29-03-2023

**F36 Autocomplete** `v4.33.0`

- feat(autocomplete): expose onFocus and onBlur events

## 25-03-2023

**F36 Menu** `v4.32.0`

- Improve Popover and Menu components onBlur logic. So when a user clicks outside of the document or uses some browser features, like search (with cmd/ctrl+F combination) the dropdown is not collapsing. It's also handy for developers if they want to debug dropdown content.

**F36 Popover** `v4.32.0`

- Improve Popover and Menu components onBlur logic. So when a user clicks outside of the document or uses some browser features, like search (with cmd/ctrl+F combination) the dropdown is not collapsing. It's also handy for developers if they want to debug dropdown content.

## 24-03-2023

**F36 Modal** `v4.31.0`

- Focussing child elements should not use an arbitrary timeout

## 17-03-2023

**F36 Copybutton** `v4.30.3`

- fix(copy-button): copy in environments without clipboard API permission

## 16-03-2023

**F36 Badge** `v4.30.1`

- feat(badge): fix letter case
- feat(entity-status-badge): fix letter case

**F36 Table** `v4.30.2`

- fix(table-cell): set background colour

## 15-03-2023

**F36 Icons** `v4.25.0`

- feat(environment): update icon
- feat(environment-alias): update icon
- feat(sort-ascending): new icon
- feat(sort-descending): new icon
- feat(sort): new icon

## 14-03-2023

**F36 Menu** `v4.29.0`

- feat(menu): new look and feel
- feat(menu-item): add `isActive` and `isDisabled` props

**F36 Table** `v4.30.0`

- Add new `verticalAlign` prop to control vertical alignment of table cell content.
- Table styles minor update.

## 11-03-2023

**F36 Badge** `v4.28.0`

- update styling of Badge and EntityStatusBadge components

## 07-03-2023

**F36 Typography** `v4.27.0`

- feat: Caption component

## 03-02-2023

**F36 Utils** `v4.24.1`

- add autoescape special characters on getStringMatch

## 01-02-2023

**F36 Utils** `v4.24.0`

- feat: add hexToRGBA utility function

## 28-01-2023

**F36 Icons** `v4.24.0`

- add ArrowDownward Icon

## 26-01-2023

**F36 Copybutton** `v4.25.2`

- chore(copy-button): omit more Button props

**F36 Tabs** `v4.26.0`

- Introduce `forceMount` prop for `Tabs.Panel` component

## 25-01-2023

**F36 Copybutton** `v4.25.0`

- feat(copy-button): implementation is now based on the Button component, making it possible to pass ButtonProps to the CopyButton.

**F36 Copybutton** `v4.25.1`

- fix(copy-button): omit native HTML onCopy prop

## 17-01-2023

**F36 Tooltip** `v4.24.1`

- Normalise text transform and letter spacing

## 23-12-2022

**F36 Badge** `v4.24.0`

- enable adding icons to badges

## 21-12-2022

**F36 Multiselect** `v4.20.10`

- Extend the Multiselect Component with a Select All possibility

**F36 Multiselect** `v4.20.11`

- Fix for multiselect example in documentation

## 03-12-2022

**F36 Forms** `v4.23.3`

- fix(base-check-box): align items to flex-start

## 30-11-2022

**F36 Workbench** `v4.21.0`

- Make WorkbenchHeader description prop accept ReactElement

## 25-11-2022

**F36 Menu** `v4.23.2`

- fix(menu): Safari issue on closing menu clicking on trigger

**F36 Popover** `v4.23.2`

- fix(menu): Safari issue on closing menu clicking on trigger

## 23-11-2022

**F36 Entity List** `v4.23.0`

- Show divider for when entity card has a description

**F36 Tooltip** `v4.23.1`

- Fix tooltip sticky behavior issue

## 21-11-2022

**F36 Workbench** `v4.20.6`

- Bump package to fix the latest release

## 19-11-2022

**F36 Entity List** `v4.22.0`

- Update entity list item to include entity type on card

## 18-11-2022

**F36 Forms** `v4.21.8`

- Remove unused prop from types

## 17-11-2022

**F36 Tooltip** `v4.21.6`

- Fix tooltip show/hide logic with delays

**F36 Skeleton** `v4.21.7`

- feat(Skeleton): add and expose raduis properties

## 09-11-2022

**F36 Tabs** `v4.21.5`

- fix: update tabs library for React 18 compatibility

## 08-11-2022

**F36 Accordion** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Asset** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Autocomplete** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Badge** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Button** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Card** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Collapse** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Copybutton** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Core** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Datepicker** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Datetime** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Drag Handle** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Entity List** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Forms** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Icon** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Icons** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Menu** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Note** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Pill** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Skeleton** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Table** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Tabs** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Tooltip** `v4.21.4`

- fix: specify react-dom as peer dependency

**F36 Workbench** `v4.20.5`

- fix: specify react-dom as peer dependency

## 28-10-2022

**F36 Accordion** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Button** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Card** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Copybutton** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Drag Handle** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Entity List** `v4.21.3`

- fix: remove default margin in safari for buttons

**F36 Text Link** `v4.21.3`

- fix: remove default margin in safari for buttons

## 27-10-2022

**F36 Button** `v4.21.2`

- feat(button): allow icon variant for transparent buttons
- fix(datepicker): change calendar button icon variant

**F36 Datepicker** `v4.21.2`

- feat(button): allow icon variant for transparent buttons
- fix(datepicker): change calendar button icon variant

## 26-10-2022

**F36 Text Link** `v4.21.1`

- Fix vertical alignment when icon is aligned at start

## 12-10-2022

**F36 Icons** `v4.21.0`

- New Entry and Page Icons

## 07-10-2022

**F36 Multiselect** `v4.20.9`

- Update Multiselect Version

**F36 Tooltip** `v4.20.9`

- feat(tooltip): add showDelay

**F36 Codemod** `v4.3.1`

- fix issues on text-field and select codemods

## 01-10-2022

`@contentful/f36-components@4.20.8`

- Version bump to force publishing new version

## 28-09-2022

**F36 Forms** `v4.20.7`

- fix zIndex handling on TextInput.Group

## 17-09-2022

**F36 Workbench** `v4.20.4`

- Fix Workbench styles to prevent additional scroll on a page

**F36 Notification** `v4.20.5`

- fix: break long words in new lines

**F36 Icons** `v4.20.6`

- Add ToggleIcon

## 15-09-2022

**F36 Modal** `v4.20.2`

- Expose some ModalLauncher types

**F36 Core** `v4.20.3`

- fix: add button margin reset on GlobalStyles

## 14-09-2022

`@contentful/f36-components@4.20.0`

- Build to ES6

**F36 Datepicker** `v4.20.1`

- build: add datepicker package to changeset

## 13-09-2022

**F36 Accordion** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Asset** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Autocomplete** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Badge** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Button** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Card** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Collapse** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Copybutton** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Datepicker** `v4.2.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Datetime** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Drag Handle** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Entity List** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Forms** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Icon** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Icons** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 List** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Menu** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Modal** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Note** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Notification** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Pagination** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Pill** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Popover** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Skeleton** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Spinner** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Table** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Tabs** `v4.19.1`

- build: build ESM to JS file - legacy output
- fix(notification): use type imports

**F36 Datepicker** `v4.2.2`

- fix(text): truncated styles
- fix(datepicker): update react-day-picker

**F36 Typography** `v4.19.2`

- fix(text): truncated styles
- fix(datepicker): update react-day-picker

## 09-09-2022

**F36 Notification** `v4.19.0`

- Upgrade react-animate-height to fix f36-notification

## 08-09-2022

`@contentful/f36-components@4.18.0`

- Release Datepicker stable version, include Datepicker to the umbrella @contentful/f36-components pkg

**F36 Datepicker** `v4.2.0`

- Release Datepicker stable version, include Datepicker to the umbrella @contentful/f36-components pkg

## 02-09-2022

**F36 Skeleton** `v4.17.0`

- feat(skeleton): enable compound component pattern

## 01-09-2022

**F36 Modal** `v4.16.0`

- Add 'overlayProps' to Modal component

## 27-08-2022

**F36 Autocomplete** `v4.15.1`

- fix(autocomplete): hide list component when when items and search value are empty

## 17-08-2022

**F36 Icon** `v4.15.0`

- feat: adding xlarge icon size

## 05-08-2022

**F36 Note** `v4.14.0`

- feat: Introducing acnew "neutral" variant for the Note component.

## 02-08-2022

**F36 Notification** `v4.13.0`

- Add 'info' variant to 'Notification' component

## 21-07-2022

**F36 Datetime** `v4.12.0`

- exported formatRelativeDateTime function

## 13-07-2022

**F36 Datepicker** `v4.1.0-beta.2`

- fix(datepicker): allow passing input props

**F36 Autocomplete** `v4.11.0`

- feat: allow passing custom icons to autocomplete

**F36 Datepicker** `v4.1.0`

- add new Calendar and Datepicker Components https://f36.contentful.com/components/calendar
- fix(datepicker): allow passing input props

## 12-07-2022

**F36 Autocomplete** `v4.11.0-beta.0`

- feat: allow passing custom icons to autocomplete

## 06-07-2022

**F36 Datepicker** `v5.0.0-beta.1`

- feat: add new Calendar and Datepicker Components https://f36.contentful.com/components/calendar

## 25-06-2022

**F36 Datepicker** `v4.0.0`

- feat: Datepicker component

**F36 Icon** `v4.10.5`

- feat: Datepicker component

**F36 Icons** `v4.10.5`

- feat: Datepicker component

**F36 Menu** `v4.10.5`

- feat: Datepicker component

**F36 Popover** `v4.10.5`

- feat: Datepicker component

## 24-06-2022

**F36 Autocomplete** `v4.10.4`

- Enable controlling the dropdown menu open and close state after select with new property "closeAfterSelect"

## 17-06-2022

**F36 Popover** `v4.10.3`

- bump popper version

**F36 Tooltip** `v4.10.3`

- bump popper version

## 16-06-2022

**F36 Codemod** `v4.3.0`

- Add support for binary conditional on TextField validation mesasge
- Add tranformer to selectProps for SelectField codemod

## 12-06-2022

**F36 Pill** `v4.10.2`

- feat: use tooltip component in the pill component

## 11-06-2022

`@contentful/f36-components@4.10.1`

- fix: remove exports key from package.json

## 02-06-2022

**F36 Button** `v4.10.0`

- Add stacking context for the ButtonGroup and InputGroup components. It should fix the bug when the group elements are stacking not within the Group’s context, but within the context of the parent element (because the ButtonGroup/InputGroup itself didn't create a stacking context)

**F36 Forms** `v4.10.0`

- Add stacking context for the ButtonGroup and InputGroup components. It should fix the bug when the group elements are stacking not within the Group’s context, but within the context of the parent element (because the ButtonGroup/InputGroup itself didn't create a stacking context)

## 19-05-2022

**F36 Autocomplete** `v4.9.0`

- Enable Autocomplete as a controlled input by using selectedItem property

## 17-05-2022

**F36 Workbench** `v4.8.2`

- fix: workbench head icon alignments

## 10-05-2022

**F36 Asset** `v4.8.1`

- Fix issue with types being generated wrongly

**F36 Typography** `v4.8.1`

- Fix issue with types being generated wrongly

## 28-04-2022

`@contentful/f36-components@4.8.0`

- feat: add pagination export to f36-components

**F36 Autocomplete** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Card** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Entity List** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 List** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Modal** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Notification** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Pagination** `v4.8.0`

- feat: remove beta tag from pagination

**F36 Skeleton** `v4.8.0`

- Fix issue with types being generated wrongly

**F36 Workbench** `v4.8.0`

- Fix issue with types being generated wrongly

## 23-04-2022

**F36 Core** `v4.7.0`

- Update Parcel to fix f36-core package build

**F36 Notification** `v4.7.0`

- Update Parcel to fix f36-core package build

## 21-04-2022

**F36 Modal** `v4.6.2`

- fix(modal): fix scaling issues for modals with size "zen"

## 14-04-2022

**F36 Modal** `v4.6.0`

- fix(modal): custom classname before modal root styles

**F36 Modal** `v4.6.1`

- force scale for modal

## 13-04-2022

`@contentful/f36-components@4.5.0`

- feat: add React 18 as a peer dependency

**F36 Utils** `v4.5.0`

- feat: add React 18 as a peer dependency

## 06-04-2022

**F36 Workbench** `v4.4.1`

- fix(workbench-header): support undefined icon prop

## 25-03-2022

**F36 Accordion** `v4.4.0`

- Controlled behaviour for Accordion component. Refactored Menu component.

**F36 Core** `v4.4.0`

- Controlled behaviour for Accordion component. Refactored Menu component.

**F36 Menu** `v4.4.0`

- Controlled behaviour for Accordion component. Refactored Menu component.

## 24-03-2022

**F36 Autocomplete** `v4.3.10`

- don't put cursor to the end on every change event

**F36 Forms** `v4.3.10`

- allow passing HTML attributes to input

**F36 Forms** `v4.3.11`

- fix(base-checkbox): explicitly allow data-test-id on HTML element

## 17-03-2022

`@contentful/f36-components@4.3.9`

- bump packages versions to have consistent versioning

**F36 Accordion** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Asset** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Autocomplete** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Badge** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Button** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Card** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Collapse** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Copybutton** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Core** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Datetime** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Drag Handle** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Entity List** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Forms** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Icon** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Icons** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 List** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Menu** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Modal** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Note** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Notification** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Pagination** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Pill** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Popover** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Skeleton** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Spinner** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Table** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Tabs** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Text Link** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Tooltip** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Typography** `v4.3.9`

- bump packages versions to have consistent versioning

**F36 Workbench** `v4.3.9`

- bump packages versions to have consistent versioning
