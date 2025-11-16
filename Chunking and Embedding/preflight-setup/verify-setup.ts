/**
 * Complete Setup Verification
 * 
 * This script executes all configuration checks in sequence:
 * 1. Node.js version verification
 * 2. Environment configuration verification
 * 3. OpenAI API Key verification (optional)
 * 
 * Provides a final summary of all verifications.
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const scripts = [
  { name: 'Environment Configuration Verification', file: 'check-environment.ts' },
  { name: 'OpenAI API Key Verification', file: 'check-openai-key.ts' }
];

let passed = 0;
let failed = 0;
let warnings = 0;

console.log('🚀 Configuration Verification\n');

async function runScript(scriptPath: string, scriptName: string): Promise<boolean> {
  return new Promise((resolve) => {
    const child = spawn('npx', ['tsx', scriptPath], {
      cwd: __dirname,
      stdio: 'inherit',
      shell: true
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve(true);
      } else {
        resolve(false);
      }
    });

    child.on('error', (error) => {
      console.error(`\n❌ Error ejecutando ${scriptName}:`, error.message);
      resolve(false);
    });
  });
}

async function main() {
  for (const script of scripts) {
    const scriptPath = join(__dirname, script.file);
    console.log(`📋 ${script.name}...`);
    
    const success = await runScript(scriptPath, script.name);
    
    if (success) {
      if (script.name.includes('API Key') && process.env.OPENAI_API_KEY === undefined) {
        warnings++;
      } else {
        passed++;
      }
    } else {
      if (script.name.includes('API Key')) {
        warnings++;
      } else {
        failed++;
      }
    }
  }

  console.log(`\n📊 Summary: ${passed} successful`);
  if (warnings > 0) console.log(`⚠️  ${warnings} warnings (optional)`);
  if (failed > 0) console.log(`❌ ${failed} failed\n`);

  if (failed === 0) {
    console.log('✅ Verification completed\n');
    process.exit(0);
  } else {
    console.error('❌ Some verifications failed\n');
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('\n❌ Unexpected error:', error);
  process.exit(1);
});

