# UI Component Library

A professionally organized component library following Atomic Design principles.

## 📁 Structure

```
ui/
├── atoms/                    # Basic building blocks
│   ├── buttons/             # Button components
│   │   ├── button.tsx
│   │   ├── toggle.tsx
│   │   └── toggle-group.tsx
│   ├── inputs/              # Input components
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── checkbox.tsx
│   │   ├── radio-group.tsx
│   │   ├── switch.tsx
│   │   └── slider.tsx
│   ├── displays/            # Display components
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   ├── skeleton.tsx
│   │   ├── progress.tsx
│   │   ├── separator.tsx
│   │   └── aspect-ratio.tsx
│   └── feedback/            # Feedback components
│       ├── alert.tsx
│       └── sonner.tsx
├── molecules/               # Combinations of atoms
│   ├── forms/              # Form components
│   │   ├── form.tsx
│   │   └── label.tsx
│   ├── navigation/         # Navigation components
│   │   ├── breadcrumb.tsx
│   │   ├── pagination.tsx
│   │   ├── menubar.tsx
│   │   └── navigation-menu.tsx
│   ├── overlays/           # Overlay components
│   │   ├── dialog.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── popover.tsx
│   │   ├── hover-card.tsx
│   │   ├── tooltip.tsx
│   │   ├── drawer.tsx
│   │   └── sheet.tsx
│   └── data/               # Data components
│       ├── select.tsx
│       ├── command.tsx
│       ├── dropdown-menu.tsx
│       ├── context-menu.tsx
│       ├── collapsible.tsx
│       ├── accordion.tsx
│       └── tabs.tsx
├── organisms/              # Complex components
│   ├── data-display/       # Data display components
│   │   ├── table.tsx
│   │   ├── chart.tsx
│   │   ├── carousel.tsx
│   │   ├── scroll-area.tsx
│   │   └── resizable.tsx
│   └── layout/             # Layout components
│       ├── card.tsx
│       ├── sidebar.tsx
│       └── calendar.tsx
├── utils/                  # Utility files
│   ├── utils.ts
│   └── use-mobile.ts
└── index.ts                # Main export file
```

## 🎯 Design Principles

### Atomic Design Methodology
- **Atoms**: Basic building blocks (buttons, inputs, badges)
- **Molecules**: Simple combinations of atoms (forms, navigation items)
- **Organisms**: Complex UI components (tables, cards, sidebars)

### Organization Benefits
- **Scalability**: Easy to find and add new components
- **Maintainability**: Clear separation of concerns
- **Reusability**: Components are organized by complexity
- **Consistency**: Standardized structure across the project

## 📦 Usage

### Import Individual Components
```typescript
import { Button } from '@/components/ui/atoms/buttons/button';
import { Card } from '@/components/ui/organisms/layout/card';
```

### Import by Category
```typescript
import { Button, Toggle } from '@/components/ui/atoms';
import { Dialog, Popover } from '@/components/ui/molecules';
import { Table, Chart } from '@/components/ui/organisms';
```

### Import Everything
```typescript
import { Button, Card, Dialog } from '@/components/ui';
```

## 🔧 Development Guidelines

### Adding New Components
1. **Determine the component's atomic level**:
   - Atom: Basic, single-purpose component
   - Molecule: Combination of 2-3 atoms
   - Organism: Complex component with multiple molecules

2. **Place in appropriate directory**:
   - Follow the existing categorization
   - Create new subdirectories if needed

3. **Update index files**:
   - Add export to the specific category index
   - Add export to the main index.ts

### Naming Conventions
- **Files**: kebab-case (e.g., `toggle-group.tsx`)
- **Components**: PascalCase (e.g., `ToggleGroup`)
- **Directories**: kebab-case (e.g., `data-display`)

### Component Structure
```typescript
// Component file structure
interface ComponentProps {
  // Props interface
}

export function Component({ ...props }: ComponentProps) {
  // Component implementation
}

Component.displayName = 'Component';
```

## 🚀 Benefits

- **Professional Structure**: Industry-standard organization
- **Easy Navigation**: Find components quickly
- **Scalable**: Add new components without confusion
- **Maintainable**: Clear separation of concerns
- **Team-Friendly**: Easy for new developers to understand
