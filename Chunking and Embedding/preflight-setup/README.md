# Preflight Setup Verification

This folder contains scripts to verify your development environment is ready for the embeddings and text chunking lesson.

## Prerequisites

- **Node.js 18+** installed (check with `node --version`)
- **npm** or **yarn** package manager
- Git client (for cloning repositories, optional)

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run all verification checks:**
   ```bash
   npm run verify-all
   ```

   Or run individual checks:
   ```bash
   npm run check-env       # Verify dependencies installation
   npm run check-api-key   # Check OpenAI API key (optional)
   ```

## Scripts Overview

### `check-environment.ts`
Checks that all required dependencies are installed:
- TypeScript and tsx
- openai
- @xenova/transformers

Also tests that modules can be imported successfully.

**Usage:**
```bash
tsx check-environment.ts
npm run check-env
```

### `check-openai-key.ts`
Verifies that `OPENAI_API_KEY` environment variable is set. This is optional - you can use local transformers if you don't have an API key.

**Usage:**
```bash
tsx check-openai-key.ts
npm run check-api-key
```

## Setting Up OpenAI API Key

### macOS/Linux (bash/zsh):
```bash
export OPENAI_API_KEY=sk_xxx
```

### Windows (PowerShell):
```powershell
$env:OPENAI_API_KEY="sk_xxx"
```

### Windows (CMD):
```cmd
set OPENAI_API_KEY=sk_xxx
```

### Using .env file (recommended):
1. Install dotenv: `npm install dotenv`
2. Create `.env` file in project root:
   ```
   OPENAI_API_KEY=sk_xxx
   ```
3. Load in your scripts:
   ```typescript
   import 'dotenv/config';
   ```

## Troubleshooting

### ModuleNotFoundError
```bash
npm install
# or
npm install --legacy-peer-deps
```

### TypeScript compilation errors
- Ensure `tsconfig.json` exists and is properly configured
- Use `tsx` for direct execution: `tsx script.ts`

### ESM vs CommonJS errors
- This project uses ESM (`"type": "module"` in package.json)
- Use `.js` extensions in imports if needed

### Permission errors during npm install
```bash
npm install --legacy-peer-deps
# or fix npm permissions
```

## Next Steps

Once all checks pass:
1. ✅ Dependencies installed and importable
2. ⚠️  OpenAI API key set (optional)

You're ready to proceed with the lesson videos!

