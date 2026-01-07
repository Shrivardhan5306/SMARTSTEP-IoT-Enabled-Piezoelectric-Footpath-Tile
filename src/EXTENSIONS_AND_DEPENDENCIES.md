# 🔌 VS Code Extensions & npm Dependencies

## 📦 Required Software

### 1. Node.js & npm
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Download**: https://nodejs.org/

**Check Installation**:
```bash
node --version
npm --version
```

### 2. Visual Studio Code
- **Download**: https://code.visualstudio.com/
- **Version**: Latest stable

---

## 🔌 VS Code Extensions

### Essential Extensions (Required)

#### 1. ES7+ React/Redux/React-Native snippets
- **ID**: `dsznajder.es7-react-js-snippets`
- **Purpose**: React code snippets and auto-completion
- **Install**:
  ```bash
  code --install-extension dsznajder.es7-react-js-snippets
  ```

#### 2. Tailwind CSS IntelliSense
- **ID**: `bradlc.vscode-tailwindcss`
- **Purpose**: Auto-completion for Tailwind CSS classes
- **Install**:
  ```bash
  code --install-extension bradlc.vscode-tailwindcss
  ```

#### 3. ESLint
- **ID**: `dbaeumer.vscode-eslint`
- **Purpose**: JavaScript/TypeScript linting and error detection
- **Install**:
  ```bash
  code --install-extension dbaeumer.vscode-eslint
  ```

#### 4. Prettier - Code formatter
- **ID**: `esbenp.prettier-vscode`
- **Purpose**: Automatic code formatting
- **Install**:
  ```bash
  code --install-extension esbenp.prettier-vscode
  ```

### Recommended Extensions (Optional but Helpful)

#### 5. Path Intellisense
- **ID**: `christian-kohler.path-intellisense`
- **Purpose**: Auto-completion for file paths in imports
- **Install**:
  ```bash
  code --install-extension christian-kohler.path-intellisense
  ```

#### 6. Auto Rename Tag
- **ID**: `formulahendry.auto-rename-tag`
- **Purpose**: Automatically rename paired HTML/JSX tags
- **Install**:
  ```bash
  code --install-extension formulahendry.auto-rename-tag
  ```

#### 7. Material Icon Theme
- **ID**: `pkief.material-icon-theme`
- **Purpose**: Better file icons in VS Code explorer
- **Install**:
  ```bash
  code --install-extension pkief.material-icon-theme
  ```

#### 8. GitLens (if using Git)
- **ID**: `eamodio.gitlens`
- **Purpose**: Enhanced Git integration
- **Install**:
  ```bash
  code --install-extension eamodio.gitlens
  ```

#### 9. Error Lens
- **ID**: `usernamehw.errorlens`
- **Purpose**: Highlight errors and warnings inline
- **Install**:
  ```bash
  code --install-extension usernamehw.errorlens
  ```

### Install All Extensions at Once
```bash
code --install-extension dsznajder.es7-react-js-snippets && \
code --install-extension bradlc.vscode-tailwindcss && \
code --install-extension dbaeumer.vscode-eslint && \
code --install-extension esbenp.prettier-vscode && \
code --install-extension christian-kohler.path-intellisense && \
code --install-extension formulahendry.auto-rename-tag && \
code --install-extension pkief.material-icon-theme
```

---

## 📦 npm Dependencies

### Core Dependencies (Already in package.json)

#### Frontend Framework
- **react** (^18.3.1) - React library
- **react-dom** (^18.3.1) - React DOM rendering

#### Backend & Database
- **firebase** (^11.0.2) - Firebase SDK
  - Firebase Authentication (Email/Password, Google)
  - Firebase Realtime Database

#### UI & Styling
- **tailwindcss** (^4.0.0) - Utility-first CSS framework
- **@tailwindcss/vite** (^4.0.0) - Tailwind Vite plugin
- **lucide-react** (^0.462.0) - Icon library
- **class-variance-authority** (^0.7.1) - CSS class utilities
- **clsx** (^2.1.1) - Conditional className utility
- **tailwind-merge** (^2.6.0) - Merge Tailwind classes

#### Charts & Visualization
- **recharts** (^2.15.0) - Charting library for React

#### Animation
- **motion** (^11.15.0) - Animation library (formerly Framer Motion)

#### Forms & Validation
- **react-hook-form** (7.55.0) - Form state management
- **sonner** (2.0.3) - Toast notifications

#### UI Component Libraries (Radix UI)
- **@radix-ui/react-accordion** (^1.2.2)
- **@radix-ui/react-alert-dialog** (^1.1.4)
- **@radix-ui/react-aspect-ratio** (^1.1.1)
- **@radix-ui/react-avatar** (^1.1.2)
- **@radix-ui/react-checkbox** (^1.1.3)
- **@radix-ui/react-collapsible** (^1.1.2)
- **@radix-ui/react-context-menu** (^2.2.4)
- **@radix-ui/react-dialog** (^1.1.4)
- **@radix-ui/react-dropdown-menu** (^2.1.4)
- **@radix-ui/react-hover-card** (^1.1.4)
- **@radix-ui/react-label** (^2.1.1)
- **@radix-ui/react-menubar** (^1.1.4)
- **@radix-ui/react-navigation-menu** (^1.2.3)
- **@radix-ui/react-popover** (^1.1.4)
- **@radix-ui/react-progress** (^1.1.1)
- **@radix-ui/react-radio-group** (^1.2.2)
- **@radix-ui/react-scroll-area** (^1.2.1)
- **@radix-ui/react-select** (^2.1.4)
- **@radix-ui/react-separator** (^1.1.1)
- **@radix-ui/react-slider** (^1.2.1)
- **@radix-ui/react-slot** (^1.1.1)
- **@radix-ui/react-switch** (^1.1.2)
- **@radix-ui/react-tabs** (^1.1.2)
- **@radix-ui/react-toast** (^1.2.4)
- **@radix-ui/react-toggle** (^1.1.1)
- **@radix-ui/react-toggle-group** (^1.1.1)
- **@radix-ui/react-tooltip** (^1.1.6)

#### Utilities
- **date-fns** (^4.1.0) - Date manipulation
- **embla-carousel-react** (^8.5.2) - Carousel component
- **input-otp** (^1.4.1) - OTP input component
- **react-day-picker** (^9.4.3) - Date picker
- **react-resizable-panels** (^2.1.8) - Resizable panel layouts
- **vaul** (^1.1.2) - Drawer component

### Dev Dependencies

#### Build Tools
- **vite** (^6.0.3) - Build tool and dev server
- **@vitejs/plugin-react** (^4.3.4) - React plugin for Vite

#### TypeScript
- **typescript** (^5.7.2) - TypeScript compiler
- **@types/react** (^18.3.18) - React type definitions
- **@types/react-dom** (^18.3.5) - React DOM type definitions

#### CSS Processing
- **autoprefixer** (^10.4.20) - Add vendor prefixes to CSS

#### Code Quality
- **eslint** (^9.17.0) - JavaScript/TypeScript linter

---

## 🚀 Installation Commands

### Install All Dependencies
```bash
npm install
```

### Install Individual Dependency
```bash
npm install <package-name>
```

### Install Dev Dependency
```bash
npm install --save-dev <package-name>
```

### Update All Dependencies
```bash
npm update
```

### Check for Outdated Packages
```bash
npm outdated
```

### Audit for Security Issues
```bash
npm audit
npm audit fix
```

---

## 📊 Dependency Overview

### Total Dependencies: 56
- **Production**: 46
- **Development**: 10

### Total Size: ~150 MB (in node_modules)

### Key Categories:
1. **React & Core**: 3 packages
2. **Firebase**: 1 package (but includes Auth + Database)
3. **UI Components**: 28 packages (Radix UI)
4. **Styling**: 4 packages (Tailwind + utilities)
5. **Charts**: 1 package (Recharts)
6. **Animation**: 1 package (Motion)
7. **Forms**: 2 packages
8. **Utilities**: 6 packages
9. **Build Tools**: 10 packages (dev)

---

## 🔍 Verify Installation

### Check Node & npm
```bash
node --version    # Should be v18.0.0+
npm --version     # Should be v9.0.0+
```

### Check Installed Extensions
```bash
code --list-extensions
```

Should include:
- `dsznajder.es7-react-js-snippets`
- `bradlc.vscode-tailwindcss`
- `dbaeumer.vscode-eslint`
- `esbenp.prettier-vscode`

### Check Installed Dependencies
```bash
npm list --depth=0
```

Should show all packages from `package.json` without errors.

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: VS Code Extension Not Working
**Solution**:
1. Reload VS Code: `Ctrl+Shift+P` → "Reload Window"
2. Check if extension is enabled: Extensions panel → Check enabled
3. Reinstall extension

### Issue: npm Install Fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Use legacy peer deps (if needed)
npm install --legacy-peer-deps
```

### Issue: Tailwind Intellisense Not Working
**Solution**:
1. Open Command Palette: `Ctrl+Shift+P`
2. Type: "Tailwind CSS: Show Output"
3. Check for errors
4. Restart VS Code

---

## ✅ Installation Checklist

- [ ] Node.js v18+ installed
- [ ] npm v9+ installed
- [ ] VS Code installed
- [ ] Essential extensions installed:
  - [ ] ES7+ React snippets
  - [ ] Tailwind CSS IntelliSense
  - [ ] ESLint
  - [ ] Prettier
- [ ] Recommended extensions installed (optional)
- [ ] All npm dependencies installed (`npm install`)
- [ ] No errors in `npm list --depth=0`
- [ ] Dev server starts successfully (`npm run dev`)

---

## 📚 Additional Resources

### Official Documentation
- **React**: https://react.dev/
- **Firebase**: https://firebase.google.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vite**: https://vitejs.dev/
- **TypeScript**: https://www.typescriptlang.org/docs

### VS Code
- **Extension Marketplace**: https://marketplace.visualstudio.com/vscode
- **VS Code Docs**: https://code.visualstudio.com/docs

### npm
- **npm Docs**: https://docs.npmjs.com/
- **Package Search**: https://www.npmjs.com/

---

**SMARTSTEP Team** | © 2025 | Dependencies & Extensions Guide
