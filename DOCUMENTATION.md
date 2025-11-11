# NexUI Documentation

Complete documentation for the NexUI CSS Framework.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Utility Classes](#utility-classes)
3. [Components](#components)
4. [JavaScript](#javascript)
5. [Theming](#theming)
6. [Customization](#customization)

## Getting Started

### Installation

Include the NexUI stylesheet in your HTML:

\`\`\`html
<link rel="stylesheet" href="path/to/nexui.css">
\`\`\`

### Project Structure

\`\`\`
nexui/
├── nexui.css                 # Main CSS file (include this)
├── nexui/
│   ├── core/
│   │   ├── reset.css        # CSS reset
│   │   └── variables.css    # Design tokens
│   ├── utilities/           # Utility classes
│   │   ├── display.css
│   │   ├── flexbox.css
│   │   ├── grid.css
│   │   ├── spacing.css
│   │   ├── typography.css
│   │   ├── colors.css
│   │   ├── borders.css
│   │   ├── sizing.css
│   │   ├── position.css
│   │   └── effects.css
│   ├── components/          # Component styles
│   │   ├── button.css
│   │   ├── card.css
│   │   ├── input.css
│   │   ├── badge.css
│   │   ├── alert.css
│   │   ├── modal.css
│   │   ├── dropdown.css
│   │   ├── navbar.css
│   │   ├── table.css
│   │   ├── spinner.css
│   │   ├── toast.css
│   │   ├── tabs.css
│   │   └── accordion.css
│   ├── js/                  # JavaScript components
│   │   ├── modal.js
│   │   ├── dropdown.js
│   │   ├── tabs.js
│   │   ├── toast.js
│   │   ├── accordion.js
│   │   └── navbar.js
│   └── nexui.js             # Main JavaScript file
├── examples/                # Example pages
└── README.md
\`\`\`

## Utility Classes

### Display

Control the display property of elements:

\`\`\`html
<div class="block">Block</div>
<div class="inline-block">Inline Block</div>
<div class="flex">Flex</div>
<div class="inline-flex">Inline Flex</div>
<div class="grid">Grid</div>
<div class="hidden">Hidden</div>
\`\`\`

### Flexbox

Flexbox utilities for layouts:

\`\`\`html
<!-- Direction -->
<div class="flex flex-row">Row</div>
<div class="flex flex-col">Column</div>

<!-- Justify Content -->
<div class="flex justify-start">Start</div>
<div class="flex justify-center">Center</div>
<div class="flex justify-end">End</div>
<div class="flex justify-between">Between</div>
<div class="flex justify-around">Around</div>

<!-- Align Items -->
<div class="flex items-start">Start</div>
<div class="flex items-center">Center</div>
<div class="flex items-end">End</div>
<div class="flex items-stretch">Stretch</div>

<!-- Gap -->
<div class="flex gap-2">Gap 8px</div>
<div class="flex gap-4">Gap 16px</div>
<div class="flex gap-6">Gap 24px</div>

<!-- Wrap -->
<div class="flex flex-wrap">Wrap</div>
<div class="flex flex-nowrap">No Wrap</div>
\`\`\`

### Grid

CSS Grid utilities:

\`\`\`html
<!-- Grid Columns -->
<div class="grid grid-cols-1">1 Column</div>
<div class="grid grid-cols-2">2 Columns</div>
<div class="grid grid-cols-3">3 Columns</div>
<div class="grid grid-cols-4">4 Columns</div>

<!-- Responsive Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive Grid
</div>

<!-- Gap -->
<div class="grid gap-4">Gap 16px</div>
<div class="grid gap-6">Gap 24px</div>
\`\`\`

### Spacing

Margin and padding utilities follow a consistent scale:

\`\`\`html
<!-- Padding -->
<div class="p-2">Padding 8px</div>
<div class="p-4">Padding 16px</div>
<div class="px-4">Padding X 16px</div>
<div class="py-4">Padding Y 16px</div>
<div class="pt-4">Padding Top 16px</div>
<div class="pr-4">Padding Right 16px</div>
<div class="pb-4">Padding Bottom 16px</div>
<div class="pl-4">Padding Left 16px</div>

<!-- Margin -->
<div class="m-2">Margin 8px</div>
<div class="m-4">Margin 16px</div>
<div class="mx-4">Margin X 16px</div>
<div class="my-4">Margin Y 16px</div>
<div class="mt-4">Margin Top 16px</div>
<div class="mr-4">Margin Right 16px</div>
<div class="mb-4">Margin Bottom 16px</div>
<div class="ml-4">Margin Left 16px</div>

<!-- Auto Margin -->
<div class="mx-auto">Center horizontally</div>
\`\`\`

Spacing scale: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24
(Corresponds to: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px)

### Typography

Text styling utilities:

\`\`\`html
<!-- Font Size -->
<p class="text-xs">Extra Small (12px)</p>
<p class="text-sm">Small (14px)</p>
<p class="text-base">Base (16px)</p>
<p class="text-lg">Large (18px)</p>
<p class="text-xl">Extra Large (20px)</p>
<p class="text-2xl">2XL (24px)</p>
<p class="text-3xl">3XL (30px)</p>
<p class="text-4xl">4XL (36px)</p>
<p class="text-5xl">5XL (48px)</p>

<!-- Font Weight -->
<p class="font-normal">Normal (400)</p>
<p class="font-medium">Medium (500)</p>
<p class="font-semibold">Semibold (600)</p>
<p class="font-bold">Bold (700)</p>

<!-- Text Alignment -->
<p class="text-left">Left</p>
<p class="text-center">Center</p>
<p class="text-right">Right</p>

<!-- Line Height -->
<p class="leading-tight">Tight (1.25)</p>
<p class="leading-normal">Normal (1.5)</p>
<p class="leading-relaxed">Relaxed (1.75)</p>

<!-- Text Transform -->
<p class="uppercase">Uppercase</p>
<p class="lowercase">Lowercase</p>
<p class="capitalize">Capitalize</p>
\`\`\`

### Colors

Color utilities for text and backgrounds:

\`\`\`html
<!-- Text Colors -->
<p class="text-primary">Primary text</p>
<p class="text-secondary">Secondary text</p>
<p class="text-tertiary">Tertiary text</p>
<p class="text-heading">Heading text</p>

<!-- Background Colors -->
<div class="bg-primary">Primary background</div>
<div class="bg-secondary">Secondary background</div>
<div class="bg-tertiary">Tertiary background</div>
<div class="bg-elevated">Elevated background</div>

<!-- Brand Colors -->
<span class="text-blue">Blue</span>
<span class="text-green">Green</span>
<span class="text-red">Red</span>
<span class="text-yellow">Yellow</span>
\`\`\`

### Borders

Border utilities:

\`\`\`html
<!-- Border Width -->
<div class="border">Border all sides</div>
<div class="border-t">Border top</div>
<div class="border-r">Border right</div>
<div class="border-b">Border bottom</div>
<div class="border-l">Border left</div>

<!-- Border Radius -->
<div class="rounded-sm">Small radius (4px)</div>
<div class="rounded-md">Medium radius (6px)</div>
<div class="rounded-lg">Large radius (8px)</div>
<div class="rounded-xl">XL radius (12px)</div>
<div class="rounded-full">Full radius (999px)</div>
\`\`\`

## Components

See component examples in the `/examples` directory for detailed usage.

## JavaScript

### Initialization

JavaScript components are automatically initialized on page load. You can also initialize them manually:

\`\`\`javascript
// Manual initialization
const modal = new NexModal(document.querySelector('.modal'));
const dropdown = new NexDropdown(document.querySelector('.dropdown'));
const tabs = new NexTabs(document.querySelector('[data-tabs]'));
\`\`\`

### API Methods

Each component exposes methods for programmatic control. See individual component documentation for details.

## Theming

### CSS Custom Properties

All colors and design tokens are defined as CSS custom properties in `nexui/core/variables.css`. You can override them to create custom themes.

### Dark/Light Mode

Toggle between themes:

\`\`\`javascript
NexUI.setTheme('dark');
NexUI.setTheme('light');
NexUI.toggleTheme();
\`\`\`

## Customization

### Override Variables

Create a custom stylesheet after NexUI:

\`\`\`css
:root {
  --color-primary: #your-color;
  --font-sans: 'Your Font', sans-serif;
}
\`\`\`

### Extend Components

Add your own component styles following the NexUI patterns:

\`\`\`css
.my-component {
  padding: var(--space-4);
  background-color: var(--bg-elevated);
  border-radius: var(--radius-lg);
}
