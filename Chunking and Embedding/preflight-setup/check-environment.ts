/**
 * Check Environment Setup
 * 
 * This script verifies that the environment is correctly configured:
 * 1. Verifies that node_modules exists (dependencies installed)
 * 2. Verifies that TypeScript is installed
 * 3. Verifies that required packages are available
 * 4. Tests that modules can be imported correctly
 */

import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔍 Verifying environment...\n');

const nodeModulesPath = join(__dirname, 'node_modules');
if (!existsSync(nodeModulesPath)) {
  console.error('❌ node_modules not found. Run: npm install');
  process.exit(1);
}

try {
  const typescriptPath = join(nodeModulesPath, 'typescript');
  if (!existsSync(typescriptPath)) {
    console.error('❌ TypeScript not found. Run: npm install typescript tsx @types/node');
    process.exit(1);
  }
} catch (error) {
  console.error('❌ Error verifying TypeScript:', error);
  process.exit(1);
}

const requiredPackages = ['openai', '@xenova/transformers'];
for (const pkg of requiredPackages) {
  const pkgPath = join(nodeModulesPath, pkg);
  if (!existsSync(pkgPath)) {
    console.error(`❌ ${pkg} not found. Run: npm install ${pkg}`);
    process.exit(1);
  }
}

try {
  await import('@xenova/transformers');
  await import('openai');
  
  console.log('✅ Environment verified correctly\n');
  process.exit(0);
} catch (error: any) {
  console.error('❌ Error importing modules:', error.message);
  console.error('Run: npm install\n');
  process.exit(1);
}

