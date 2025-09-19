const fs = require('fs');
const path = require('path');

// Define the new organization structure
const organization = {
  // ATOMS - Basic building blocks
  atoms: {
    buttons: [
      'button.tsx',
      'toggle.tsx',
      'toggle-group.tsx'
    ],
    inputs: [
      'input.tsx',
      'textarea.tsx',
      'input-otp.tsx',
      'checkbox.tsx',
      'radio-group.tsx',
      'switch.tsx',
      'slider.tsx'
    ],
    displays: [
      'badge.tsx',
      'avatar.tsx',
      'skeleton.tsx',
      'progress.tsx',
      'separator.tsx',
      'aspect-ratio.tsx'
    ],
    feedback: [
      'alert.tsx',
      'sonner.tsx'
    ]
  },
  
  // MOLECULES - Combinations of atoms
  molecules: {
    forms: [
      'form.tsx',
      'label.tsx'
    ],
    navigation: [
      'breadcrumb.tsx',
      'pagination.tsx',
      'menubar.tsx',
      'navigation-menu.tsx'
    ],
    overlays: [
      'dialog.tsx',
      'alert-dialog.tsx',
      'popover.tsx',
      'hover-card.tsx',
      'tooltip.tsx',
      'drawer.tsx',
      'sheet.tsx'
    ],
    data: [
      'select.tsx',
      'command.tsx',
      'dropdown-menu.tsx',
      'context-menu.tsx',
      'collapsible.tsx',
      'accordion.tsx',
      'tabs.tsx'
    ]
  },
  
  // ORGANISMS - Complex components
  organisms: {
    'data-display': [
      'table.tsx',
      'chart.tsx',
      'carousel.tsx',
      'scroll-area.tsx',
      'resizable.tsx'
    ],
    layout: [
      'card.tsx',
      'sidebar.tsx',
      'calendar.tsx'
    ]
  },
  
  // UTILITIES - Helper files
  utils: [
    'utils.ts',
    'use-mobile.ts'
  ]
};

// Function to move files
function moveFiles() {
  const srcDir = path.join(__dirname, 'src', 'components', 'ui');
  
  // Create directories
  Object.keys(organization).forEach(category => {
    if (category === 'utils') {
      const utilsDir = path.join(srcDir, 'utils');
      if (!fs.existsSync(utilsDir)) {
        fs.mkdirSync(utilsDir, { recursive: true });
      }
    } else {
      Object.keys(organization[category]).forEach(subcategory => {
        const dir = path.join(srcDir, category, subcategory);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      });
    }
  });
  
  // Move files
  Object.keys(organization).forEach(category => {
    if (category === 'utils') {
      organization[category].forEach(file => {
        const srcFile = path.join(srcDir, file);
        const destFile = path.join(srcDir, 'utils', file);
        if (fs.existsSync(srcFile)) {
          fs.renameSync(srcFile, destFile);
          console.log(`Moved ${file} to utils/`);
        }
      });
    } else {
      Object.keys(organization[category]).forEach(subcategory => {
        organization[category][subcategory].forEach(file => {
          const srcFile = path.join(srcDir, file);
          const destFile = path.join(srcDir, category, subcategory, file);
          if (fs.existsSync(srcFile)) {
            fs.renameSync(srcFile, destFile);
            console.log(`Moved ${file} to ${category}/${subcategory}/`);
          }
        });
      });
    }
  });
}

// Run the organization
moveFiles();
console.log('✅ UI components organized successfully!');
