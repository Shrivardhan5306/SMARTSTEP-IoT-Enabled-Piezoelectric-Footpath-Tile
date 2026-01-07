# 🔌 VS Code Extensions for SMARTSTEP - Installation Guide

## 📦 Essential Extensions (Install These First)

### How to Install Extensions in VS Code

**Method 1: Extensions Sidebar**
1. Click the Extensions icon in VS Code sidebar (or press `Ctrl+Shift+X`)
2. Search for the extension name
3. Click "Install"

**Method 2: Command Palette**
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type: `Extensions: Install Extensions`
3. Search and install

**Method 3: Copy-Paste Extension ID**
1. Open Extensions sidebar (`Ctrl+Shift+X`)
2. Paste the extension ID in the search box
3. Click Install

---

## ⚡ Required Extensions

### 1. ES7+ React/Redux/React-Native snippets
```
Extension ID: dsznajder.es7-react-js-snippets
Publisher: dsznajder
```

**What it does:**
- React code snippets and shortcuts
- Type `rafce` → Creates React functional component
- Type `useState` → Creates state hook
- Type `useEffect` → Creates effect hook

**Why you need it:**
- Speeds up React development 10x
- Reduces boilerplate code
- Industry standard for React development

**Install:**
1. Open Extensions (`Ctrl+Shift+X`)
2. Search: `ES7 React`
3. Install the one by **dsznajder**

---

### 2. Tailwind CSS IntelliSense
```
Extension ID: bradlc.vscode-tailwindcss
Publisher: Tailwind Labs
```

**What it does:**
- Autocomplete for Tailwind classes
- Shows color previews
- Class name suggestions
- Linting for Tailwind classes

**Why you need it:**
- Autocomplete saves tons of time
- Preview colors without looking them up
- Catch typos in class names
- Essential for Tailwind development

**Install:**
1. Open Extensions (`Ctrl+Shift+X`)
2. Search: `Tailwind CSS IntelliSense`
3. Install the official one by **Tailwind Labs**

**After Installation:**
- Restart VS Code
- Open any `.tsx` file
- Start typing `className="bg-` and see autocomplete!

---

### 3. ESLint
```
Extension ID: dbaeumer.vscode-eslint
Publisher: Microsoft
```

**What it does:**
- Real-time code linting
- Shows errors and warnings
- Enforces code quality rules
- Auto-fix on save (optional)

**Why you need it:**
- Catches bugs before runtime
- Maintains consistent code style
- Industry standard for JavaScript/TypeScript

**Install:**
1. Open Extensions (`Ctrl+Shift+X`)
2. Search: `ESLint`
3. Install the one by **Microsoft**

**Configure (Optional):**
Add to your VS Code settings (`Ctrl+,`):
```json
{
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ],
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

---

### 4. Prettier - Code Formatter
```
Extension ID: esbenp.prettier-vscode
Publisher: Prettier
```

**What it does:**
- Automatically formats your code
- Consistent style across team
- Format on save
- Supports TypeScript, JSX, CSS, JSON, etc.

**Why you need it:**
- Never worry about code formatting again
- Consistent style = cleaner code
- Saves time on code reviews

**Install:**
1. Open Extensions (`Ctrl+Shift+X`)
2. Search: `Prettier`
3. Install the one by **Prettier**

**Configure:**
1. Open settings (`Ctrl+,`)
2. Search: `Default Formatter`
3. Select: `Prettier - Code formatter`
4. Enable: `Format On Save`

**VS Code Settings:**
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

---

## 🎨 Recommended Extensions (Optional but Helpful)

### 5. Auto Rename Tag
```
Extension ID: formulahendry.auto-rename-tag
Publisher: Jun Han
```

**What it does:**
- Automatically renames paired HTML/JSX tags
- Edit opening tag → closing tag updates automatically

**Example:**
```jsx
<div>Content</div>
// Change <div> to <span>
// Closing </div> automatically becomes </span>
```

**Install:**
1. Search: `Auto Rename Tag`
2. Install by **Jun Han**

---

### 6. Color Highlight
```
Extension ID: naumovs.color-highlight
Publisher: Sergii Naumov
```

**What it does:**
- Highlights colors in your code
- Shows color preview for hex, rgb, hsl

**Example:**
```css
color: #28a745;  ← Shows green color preview
background: rgb(0, 123, 255);  ← Shows blue preview
```

**Install:**
1. Search: `Color Highlight`
2. Install by **Sergii Naumov**

---

### 7. Path Intellisense
```
Extension ID: christian-kohler.path-intellisense
Publisher: Christian Kohler
```

**What it does:**
- Autocomplete for file paths
- Helps with imports

**Example:**
```typescript
import { Button } from "./components/ui/button";
//                     ↑ Autocomplete suggests paths
```

**Install:**
1. Search: `Path Intellisense`
2. Install by **Christian Kohler**

---

### 8. GitLens (If Using Git)
```
Extension ID: eamodio.gitlens
Publisher: GitKraken
```

**What it does:**
- Shows git blame inline
- Visualizes git history
- Compare branches and commits

**Why you need it (if using git):**
- See who changed what and when
- Track code history easily
- Essential for team collaboration

**Install:**
1. Search: `GitLens`
2. Install by **GitKraken**

---

### 9. Error Lens
```
Extension ID: usernamehw.errorlens
Publisher: Alexander
```

**What it does:**
- Shows errors inline (next to the line)
- No need to hover to see errors
- Makes debugging faster

**Install:**
1. Search: `Error Lens`
2. Install by **Alexander**

---

### 10. Material Icon Theme
```
Extension ID: PKief.material-icon-theme
Publisher: Philipp Kief
```

**What it does:**
- Better file icons in sidebar
- Visual distinction between file types
- Makes navigation easier

**Install:**
1. Search: `Material Icon Theme`
2. Install by **Philipp Kief**
3. When prompted, click "Activate"

---

## 🚀 Quick Install Commands

If you prefer command line, install all at once:

### Windows/Linux:
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension formulahendry.auto-rename-tag
code --install-extension naumovs.color-highlight
code --install-extension christian-kohler.path-intellisense
code --install-extension eamodio.gitlens
code --install-extension usernamehw.errorlens
code --install-extension PKief.material-icon-theme
```

### Mac:
Same commands, just make sure `code` is in your PATH.

---

## ⚙️ Recommended VS Code Settings

After installing extensions, add these to your settings:

### How to Open Settings:
1. Press `Ctrl+,` (Windows/Linux) or `Cmd+,` (Mac)
2. Click the `{}` icon (top right) to open `settings.json`
3. Add the settings below

### Recommended Settings:
```json
{
  // Editor
  "editor.fontSize": 14,
  "editor.fontFamily": "'Fira Code', 'Cascadia Code', Consolas, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.tabSize": 2,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.wordWrap": "on",
  "editor.minimap.enabled": true,
  "editor.linkedEditing": true,

  // Files
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  "files.trimTrailingWhitespace": true,
  "files.insertFinalNewline": true,

  // TypeScript
  "typescript.updateImportsOnFileMove.enabled": "always",
  "typescript.suggest.autoImports": true,

  // Tailwind CSS
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ],
  "tailwindCSS.emmetCompletions": true,

  // ESLint
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ],

  // Prettier
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },

  // Terminal
  "terminal.integrated.fontSize": 13,
  "terminal.integrated.fontFamily": "'Cascadia Code', Consolas, monospace",

  // Workbench
  "workbench.iconTheme": "material-icon-theme",
  "workbench.colorTheme": "Default Dark+", // or your preferred theme

  // Error Lens
  "errorLens.enabledDiagnosticLevels": [
    "error",
    "warning"
  ]
}
```

---

## ✅ Verify Extensions Are Working

After installation, test each extension:

### 1. Test React Snippets
1. Create new file: `test.tsx`
2. Type: `rafce` and press Tab
3. ✅ Should generate React component

### 2. Test Tailwind IntelliSense
1. Open any `.tsx` file
2. Type: `className="bg-`
3. ✅ Should show autocomplete with colors

### 3. Test ESLint
1. Open any `.tsx` file
2. Add unused variable: `const unused = 123;`
3. ✅ Should show yellow warning underline

### 4. Test Prettier
1. Open any file
2. Make it messy (bad indentation)
3. Save file (`Ctrl+S`)
4. ✅ Should auto-format on save

### 5. Test Auto Rename Tag
1. Open any `.tsx` file with JSX
2. Edit opening tag name
3. ✅ Closing tag should update automatically

---

## 🎯 Priority Installation Order

If you want to install one at a time:

1. **ES7 React Snippets** (Most important for development)
2. **Tailwind CSS IntelliSense** (Essential for styling)
3. **ESLint** (Catches errors)
4. **Prettier** (Keeps code clean)
5. **Auto Rename Tag** (Quality of life)
6. Rest are optional based on preference

---

## 🔧 Troubleshooting Extensions

### Extension not working?

**Solution 1: Reload Window**
1. Press `Ctrl+Shift+P`
2. Type: `Reload Window`
3. Press Enter

**Solution 2: Restart VS Code**
1. Close VS Code completely
2. Reopen the project

**Solution 3: Reinstall Extension**
1. Go to Extensions
2. Find the extension
3. Click "Uninstall"
4. Click "Install" again

**Solution 4: Check Extension Requirements**
- Some extensions need workspace trust
- Click "Trust" button if prompted

---

## 📋 Extension Summary Checklist

- [ ] ES7+ React Snippets installed
- [ ] Tailwind CSS IntelliSense installed
- [ ] ESLint installed
- [ ] Prettier installed
- [ ] Auto Rename Tag installed (optional)
- [ ] Color Highlight installed (optional)
- [ ] Path Intellisense installed (optional)
- [ ] VS Code settings configured
- [ ] Format on save enabled
- [ ] All extensions tested and working

---

## 🎉 You're Ready!

With these extensions installed, you'll have:
- ⚡ Faster React development
- 🎨 Better Tailwind CSS workflow
- 🐛 Real-time error detection
- ✨ Auto-formatting on save
- 🚀 Professional development environment

**Total setup time**: 10-15 minutes  
**Productivity boost**: 10x

---

## 📞 Need Help?

If extensions aren't working:
1. Check you're using **VS Code** (not VS Codium or other editors)
2. Update VS Code to latest version
3. Restart VS Code after installing extensions
4. Check extension requirements in marketplace

---

**Happy Coding! 🚀**

---

**Last Updated**: November 28, 2025  
**VS Code Version**: 1.85+ recommended
