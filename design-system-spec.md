# Logistics Dashboard Design System Specification

Derived from Figma file `Logistics-dashboard`, node `161:14131` (`Fleetops dashboard - overview`) on 2026-05-12.

## 1. Purpose

This specification converts the analyzed dashboard UI into a reusable design system foundation before any new screens are generated. It is intended to support:

- consistent dashboard shells
- repeatable operational cards and data modules
- light-theme analytics layouts
- fast extension into fleet, routes, deliveries, and inventory screens

## 2. Product UI Character

The UI language is:

- operational, not decorative
- light, dense, and information-forward
- softly rounded with low-contrast dividers
- mostly monochrome with orange reserved for active emphasis
- dependent on compact typography and small spacing increments

## 3. Core Layout Model

### App shell

- Canvas width: `1440px`
- Canvas height in source screen: `1257px`
- Left sidebar width: `220px`
- Top utility bar height: `60px`
- Main content starts at `x = 236px`, `y = 76px`
- Main content working width: `1188px`

### Main page rhythm

- Outer content gap: `16px`
- Module gap between major blocks: `16px`
- Primary module radius: `12px`
- Secondary interactive radius: `8px`
- Pill radius: `50px`

### Recommended responsive breakpoints

- `desktop-lg`: `1440+`
- `desktop`: `1280-1439`
- `tablet`: `768-1279`
- `mobile`: `<768`

### Responsive shell rules

- Desktop: fixed sidebar, fixed top bar, 12-column content grid
- Tablet: collapsible sidebar or icon rail
- Mobile: stacked modules, top bar actions collapse into overflow

## 4. Token System

Only two explicit Figma variables were surfaced directly by the file (`Red/Red 100`, `Yellow/Yellow 100`). The rest below are inferred from repeated usage in the analyzed components and should be formalized as semantic tokens.

### 4.1 Color primitives

```text
orange/500  #F66211
green/50    #ECFDF3
green/600   #0AB86D
green/700   #037847
red/100     #FED3D3
red/500     #FD514E
red/700     #BB2422
yellow/100  #FCEBD6
yellow/700  #A15A00
neutral/0   #FFFFFF
neutral/25  #FAFAFA
neutral/400 #969696
neutral/900 #000000
```

### 4.2 Semantic colors

```text
color/bg/app             = neutral/25
color/bg/surface         = neutral/0
color/bg/surface-muted   = neutral/25
color/bg/selected        = neutral/0
color/bg/accent-soft     = orange/500 at low emphasis only when needed

color/text/primary       = neutral/900
color/text/secondary     = #969696
color/text/tertiary      = #969696
color/text/brand         = orange/500

color/border/subtle      = neutral/900 at 4%
color/border/default     = neutral/900 at 6%
color/divider/subtle     = neutral/900 at 4%

color/status/success/bg  = green/50
color/status/success/fg  = green/700
color/status/gain/fg     = green/600
color/status/danger/bg   = red/100
color/status/danger/fg   = red/700
color/status/loss/fg     = red/500
color/status/warn/bg     = yellow/100
color/status/warn/fg     = yellow/700
```

### 4.3 Spacing scale

```text
space/2   = 2px
space/4   = 4px
space/6   = 6px
space/8   = 8px
space/10  = 10px
space/12  = 12px
space/14  = 14px
space/16  = 16px
space/18  = 18px
space/20  = 20px
space/24  = 24px
space/32  = 32px
```

### 4.4 Radius scale

```text
radius/sm   = 4px
radius/md   = 8px
radius/lg   = 12px
radius/pill = 50px
```

### 4.5 Border tokens

```text
border/subtle = 1px solid color/border/subtle
border/default = 1px solid color/border/default
```

## 5. Typography System

The updated system should use `Geist` as the production typeface. A few legacy `SF Pro` labels still appear in the source file, but implementation should normalize all UI text to `Geist` so the product stays cohesive and web-safe.

### Font families

- Primary UI font: `Geist`
- Secondary utility font: none

### Type tokens

```text
type/page-title
  size: 18-20px
  weight: 500-600
  tracking: tight

type/module-title
  size: 14px
  weight: 500
  tracking: slight negative

type/metric-value
  size: 24px
  weight: 600
  tracking: -0.48px

type/body-sm
  size: 12px
  weight: 400-500
  tracking: slight negative

type/caption
  size: 11px
  weight: 400
  tracking: slight negative

type/micro
  size: 10px
  weight: 500
  tracking: slight negative
```

### Text color rules

- Titles and primary numeric values use `color/text/primary`
- Support labels and metadata use `color/text/secondary`
- Active nav labels use `color/text/brand`
- Status values use status foreground tokens

## 6. Elevation and Surface Rules

This system is intentionally flat.

- No heavy shadows detected in the analyzed screen
- Separation is created with:
  - white cards on soft gray app background
  - subtle 1px borders
  - internal dividers
  - spacing

Recommended token:

```text
shadow/none = none
```

## 7. Icon System

### Icon sizing

- Inline nav and module icons: `14px` to `16px`
- Circular utility icon buttons: icon `14px` inside `24px` or `32px` containers

### Icon style

- Thin outline or simple filled glyphs
- No multicolor icons
- Icons should inherit semantic emphasis:
  - default: secondary
  - active: brand
  - status-specific only inside badges or alerts

### Production asset rule

For a stable SaaS prototype or public test link, do not depend on temporary Figma asset URLs at runtime.

- Export reusable icons as local `SVG` assets
- Store them in the app codebase, not in Figma-only references
- Prefer a single icon source folder such as `assets/icons`
- In this project, the canonical local folder is `/Users/wuraola/Documents/Codex/2026-05-12-i-want-to-do-a-prototype/assets/icons`
- Keep naming aligned with the design language, for example:
  - `truck-fill.svg`
  - `truck-line.svg`
  - `map-line.svg`
  - `notification-4-fill.svg`
  - `arrow-right-long-line.svg`

### Export guidance

- Format: `SVG`
- Scale: `1x`
- Export only reusable icon assets, not full cards or full screen fragments
- Preserve the original viewbox and proportions
- Use one canonical file per icon

## 8. Component Inventory

### 8.1 App shell

`DashboardShell`

Props:

- `brand`
- `navigation`
- `topbar`
- `content`
- `sidebarCollapsed`

Structure:

- `Sidebar`
- `TopBar`
- `MainContent`

### 8.2 Sidebar

`Sidebar`

Specs:

- width `220px`
- background `color/bg/app`
- logo row at top
- search row under logo
- grouped navigation sections
- support section anchored toward bottom

Subcomponents:

- `SidebarBrand`
- `SidebarSearchTrigger`
- `NavSectionLabel`
- `NavItem`

#### `NavItem`

Variants:

- `default`
- `active`
- `hover`
- `collapsed`

Props:

- `label`
- `icon`
- `active`
- `badge`
- `shortcut`

Visual rules:

- height roughly `31-32px`
- horizontal padding `8px`
- gap `6px`
- radius `8px`
- active state uses white surface, subtle border, orange text/icon

### 8.3 Top utility bar

`TopBar`

Contents:

- current page label
- refresh action
- theme toggle cluster
- notifications action

Subcomponents:

- `PageLabel`
- `IconButton`
- `ThemeToggle`
- `NotificationButton`

### 8.4 Welcome and action header

`PageIntroHeader`

Contents:

- welcome title
- AI insight strip
- action buttons

Subcomponents:

- `PageTitle`
- `InsightInlineMessage`
- `ActionButton`

#### `ActionButton`

Variants:

- `ghost`
- `secondary`
- `primary`

Observed source screen uses compact button rows around `30px` tall with icon-left format.

### 8.5 KPI strip

`MetricCardRow`

Observed as one container holding four equal metrics separated by vertical dividers.

Specs:

- outer card radius `12px`
- card padding `14px`
- internal metric width `260px`
- metric height `104px`

Subcomponents:

- `MetricCard`
- `MetricDeltaPill`
- `MetricDivider`

#### `MetricCard`

Props:

- `label`
- `icon`
- `value`
- `valueSuffix`
- `comparisonLabel`
- `deltaValue`
- `deltaTone`
- `menu`

Variants:

- `positive`
- `negative`
- `warning`
- `neutral`

### 8.6 Content card

`DataCard`

Base container for timeline, charts, summaries, and tables.

Specs:

- background `color/bg/surface`
- border `border/default`
- radius `12px`
- title row height about `52px`

Props:

- `title`
- `actions`
- `children`
- `density`

### 8.7 Timeline / schedule module

`ScheduleTimelineCard`

Observed left-column card for "Today’s delivery schedule".

Subcomponents:

- `CardHeader`
- `Timeline`
- `TimelineEvent`
- `TimelineConnector`

#### `TimelineEvent`

Props:

- `vehicleTypeIcon`
- `driverName`
- `time`
- `referenceId`
- `origin`
- `destination`
- `status`
- `muted`

Variants:

- `active`
- `upcoming`
- `deemphasized`

### 8.8 Status badge system

`StatusBadge`

Observed variants:

- `in-transit`
- `delayed`
- `idle`
- `upcoming`

Recommended semantic API:

- `success-soft`
- `danger-soft`
- `warning-soft`
- `neutral-outline`

Props:

- `label`
- `tone`
- `icon`
- `size`

Sizes:

- `sm`: table usage
- `md`: filter or summary usage

### 8.9 Table system

The screen includes a dense operational table with alternating rows, compact headers, route cells, time cells, and status cells.

Reusable components:

- `DataTable`
- `TableHeaderCell`
- `TableTextCell`
- `TableRouteCell`
- `TableTimeCell`
- `TableStatusCell`

#### Table rules

- row height about `54px`
- alternating background by row
- subtle bottom borders
- padding `16px`
- metadata text can pair with small dot markers and route arrows

## 9. Grid Templates For Future Screens

### Template A: Executive overview

- Intro header
- KPI strip
- 3-column analytics body
- mixed cards below

### Template B: Operations management

- Filter/action header
- summary cards
- large data table
- side detail rail

### Template C: Entity detail

- title and status
- stat summary row
- timeline/activity stream
- related records table

## 10. Interaction Rules

- Hover should increase clarity, not visual drama
- Active navigation must rely on:
  - orange foreground
  - white card background
  - subtle border
- Buttons remain compact and rectangular or softly rounded
- Status never relies on color alone when possible; label text must stay explicit
- Dense data modules should preserve scanability through consistent alignment and row rhythm

## 11. Accessibility Rules

- Do not depend on 40% black for critical information on production builds without contrast validation
- Increase text contrast for dense tables if this ships beyond prototype
- Maintain minimum `44px` touch targets on mobile adaptations
- Pair status color with text labels
- Use focus-visible outlines for every interactive element

## 12. Naming Convention

Recommended token naming:

```text
color/bg/*
color/text/*
color/border/*
color/status/*
space/*
radius/*
type/*
```

Recommended component naming:

```text
DashboardShell
Sidebar
NavItem
TopBar
ActionButton
MetricCard
DataCard
ScheduleTimelineCard
TimelineEvent
DataTable
StatusBadge
```

## 13. Screen Generation Guardrails

Before generating new screens:

- reuse `DashboardShell` for every dashboard view
- keep module corners and border treatment identical
- use the KPI row pattern consistently
- prefer white cards on soft gray background
- reserve orange for active emphasis and brand moments
- use status colors only for operational meaning
- keep table density compact and structured

## 14. Gaps And Assumptions

- The analyzed file exposed only two formal Figma variables directly, so most tokens above are normalized from observed styles rather than imported from a complete existing token library.
- Typography is still slightly mixed in the source, but implementation should normalize everything to `Geist`.
- The analyzed node is strongly desktop-first. Responsive behavior is specified here as a system recommendation rather than something fully authored in the source file.

## 15. Stable Build Requirements

If this prototype is going to be shared by link and tested by other people, treat these as non-optional:

- local icon assets instead of temporary Figma-hosted asset URLs
- a licensed and consistently loaded `SF Pro Display` strategy, or an approved fallback if browser delivery becomes a constraint
- reusable component primitives before page expansion
- responsive behavior for at least desktop and tablet
- stable routing and seeded demo data so testers always see a coherent product state
- no screen should depend on manual Figma exports after the app is deployed

## 16. Recommended Next Step

Create the design system in this order:

1. Foundations: colors, type, spacing, radius, borders
2. Shell primitives: sidebar, top bar, action buttons, icon buttons
3. Content primitives: data card, metric card, badge, timeline item, table cells
4. Page templates: overview, operations, detail
5. Screen generation using only those components
