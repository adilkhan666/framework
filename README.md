# NexUI CSS Framework

A modern, utility-first CSS framework for rapid UI development with a comprehensive component library and JavaScript enhancements.

## Features

- **Utility-First Approach** - Comprehensive utility classes for layout, spacing, typography, and more
- **Component Library** - Pre-built components including buttons, cards, forms, modals, and more
- **Dark Mode Support** - Built-in theming system with dark mode by default
- **Responsive Design** - Mobile-first approach with responsive utilities
- **JavaScript Enhancements** - Optional JavaScript for interactive components
- **Accessibility** - ARIA attributes and keyboard navigation support
- **Customizable** - CSS custom properties for easy theming

## Quick Start

### Installation

Include NexUI CSS in your HTML:

\`\`\`html
<link rel="stylesheet" href="nexui.css">
\`\`\`

For interactive components, include the JavaScript files:

\`\`\`html
<script src="nexui/js/modal.js"></script>
<script src="nexui/js/dropdown.js"></script>
<script src="nexui/js/tabs.js"></script>
<script src="nexui/js/toast.js"></script>
<script src="nexui/js/accordion.js"></script>
<script src="nexui/js/navbar.js"></script>
<script src="nexui/nexui.js"></script>
\`\`\`

### Basic Usage

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My NexUI App</title>
  <link rel="stylesheet" href="nexui.css">
</head>
<body>
  <div class="container py-12">
    <h1 class="text-4xl font-bold text-heading mb-4">Hello NexUI!</h1>
    <p class="text-secondary mb-6">Build beautiful interfaces quickly.</p>
    <button class="btn btn-primary">Get Started</button>
  </div>
</body>
</html>
\`\`\`

## Components

### Buttons

\`\`\`html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-ghost">Ghost</button>
\`\`\`

### Cards

\`\`\`html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-description">Card description</p>
  </div>
  <div class="card-body">
    Card content goes here
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Action</button>
  </div>
</div>
\`\`\`

### Forms

\`\`\`html
<input type="text" class="input" placeholder="Enter text">
<textarea class="input textarea" placeholder="Enter message"></textarea>
<button type="submit" class="btn btn-primary">Submit</button>
\`\`\`

### Modals

\`\`\`html
<!-- Trigger -->
<button class="btn btn-primary" data-modal-target="#my-modal">Open Modal</button>

<!-- Modal -->
<div class="modal-overlay" id="my-modal" style="display: none;">
  <div class="modal">
    <div class="modal-header">
      <h3 class="modal-title">Modal Title</h3>
      <button class="modal-close" data-modal-close>&times;</button>
    </div>
    <div class="modal-body">
      Modal content
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary">Confirm</button>
      <button class="btn btn-ghost" data-modal-close>Cancel</button>
    </div>
  </div>
</div>
\`\`\`

### Alerts

\`\`\`html
<div class="alert alert-info">
  <div class="alert-content">
    <div class="alert-title">Info</div>
    <div class="alert-description">This is an informational message.</div>
  </div>
</div>
\`\`\`

### Badges

\`\`\`html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-danger">Danger</span>
\`\`\`

## Utility Classes

### Display

\`\`\`html
<div class="block">Block</div>
<div class="flex">Flex</div>
<div class="grid">Grid</div>
<div class="hidden">Hidden</div>
\`\`\`

### Flexbox

\`\`\`html
<div class="flex items-center justify-between gap-4">
  <!-- Content -->
</div>
\`\`\`

### Grid

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <!-- Grid items -->
</div>
\`\`\`

### Spacing

\`\`\`html
<div class="p-4">Padding</div>
<div class="m-4">Margin</div>
<div class="px-6 py-4">Padding X and Y</div>
\`\`\`

### Typography

\`\`\`html
<h1 class="text-4xl font-bold text-heading">Heading</h1>
<p class="text-base text-secondary">Paragraph</p>
<span class="text-sm text-tertiary">Small text</span>
\`\`\`

### Colors

\`\`\`html
<div class="bg-primary text-white">Primary background</div>
<div class="bg-secondary text-primary">Secondary background</div>
<p class="text-primary">Primary text</p>
<p class="text-secondary">Secondary text</p>
\`\`\`

## Theming

NexUI includes a built-in theming system with dark mode support.

### Toggle Theme

\`\`\`javascript
// Toggle between light and dark theme
NexUI.toggleTheme();

// Set specific theme
NexUI.setTheme('light');
NexUI.setTheme('dark');

// Get current theme
const theme = NexUI.getTheme();
\`\`\`

### Custom Theme

Customize the theme by overriding CSS custom properties:

\`\`\`css
:root {
  --color-primary: #3b82f6;
  --bg-primary: #0a0a0a;
  --text-primary: #fafafa;
  /* ... more variables */
}
\`\`\`

## JavaScript Components

### Toast Notifications

\`\`\`javascript
// Show toast
nexToast.success('Action completed successfully!');
nexToast.error('Something went wrong!');
nexToast.warning('Please be careful!');
nexToast.info('Here is some information.');

// Custom options
nexToast.show({
  message: 'Custom toast',
  type: 'success',
  duration: 5000,
  dismissible: true
});
\`\`\`

### Modals

Modals are automatically initialized. Use data attributes to control them:

\`\`\`html
<button data-modal-target="#my-modal">Open Modal</button>
<button data-modal-close>Close Modal</button>
\`\`\`

Or use JavaScript:

\`\`\`javascript
const modal = document.querySelector('#my-modal');
modal._nexModal.open();
modal._nexModal.close();
modal._nexModal.toggle();
\`\`\`

### Dropdowns

\`\`\`html
<div class="dropdown">
  <button class="btn btn-primary" data-dropdown-trigger>
    Open Menu
  </button>
  <div class="dropdown-menu">
    <div class="dropdown-item">Item 1</div>
    <div class="dropdown-item">Item 2</div>
    <div class="dropdown-divider"></div>
    <div class="dropdown-item danger">Delete</div>
  </div>
</div>
\`\`\`

### Tabs

\`\`\`html
<div data-tabs>
  <div class="tabs-list">
    <button class="tabs-trigger" data-tab>Tab 1</button>
    <button class="tabs-trigger" data-tab>Tab 2</button>
    <button class="tabs-trigger" data-tab>Tab 3</button>
  </div>
  <div class="tabs-content" data-tab-panel>Content 1</div>
  <div class="tabs-content" data-tab-panel>Content 2</div>
  <div class="tabs-content" data-tab-panel>Content 3</div>
</div>
\`\`\`

### Accordion

\`\`\`html
<div data-accordion>
  <div data-accordion-item>
    <button data-accordion-trigger class="accordion-trigger">
      Section 1
      <span class="accordion-icon">▼</span>
    </button>
    <div data-accordion-content class="accordion-content">
      <div class="accordion-content-inner">Content 1</div>
    </div>
  </div>
  <!-- More items -->
</div>
\`\`\`

## Browser Support

NexUI supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Examples

Check out the `/examples` directory for complete component demonstrations:

- `buttons.html` - Button variants and states
- `cards.html` - Card layouts and styles
- `forms.html` - Form inputs and validation
- `modals.html` - Modal dialogs

## License

MIT License - feel free to use NexUI in your projects!

## Version

Current version: 1.0.0
