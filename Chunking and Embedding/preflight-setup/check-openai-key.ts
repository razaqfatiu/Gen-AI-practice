/**
 * Check OpenAI API Key
 *
 * Este script verifica si la variable de entorno OPENAI_API_KEY está configurada.
 * Si está configurada, muestra una versión enmascarada de la clave por seguridad.
 * Si no está configurada, muestra instrucciones de cómo configurarla.
 *
 * Nota: Esta verificación es opcional - puedes usar modelos locales como alternativa.
 */

import { configDotenv } from 'dotenv';
import OpenAI from 'openai';

configDotenv();

const apiKey = process.env.OPENAI_API_KEY;
const baseURL =
  process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';

console.log('🔍 Verifying OpenAI API Key...\n');

if (apiKey) {
  const masked =
    apiKey.length > 11
      ? `${apiKey.substring(0, 7)}...${apiKey.substring(apiKey.length - 4)}`
      : '***';

  console.log(`✅ OPENAI_API_KEY configurada (${masked})`);
  // process.exit(0);
} else {
  console.log('⚠️  OPENAI_API_KEY no configurada');
  // process.exit(0);
}

try {
  OpenAI;
  const client = new OpenAI({
    baseURL,
    apiKey,
  });

  const response = await client.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: 'Say hello!' }],
    max_completion_tokens: 15,
  });

  const answer = response.choices[0].message?.content ?? 'No Response';
  console.log(answer);
  process.exit(0);
} catch (error) {
  console.log(
    'Open API key validation failed',
    error instanceof Error ? error?.message : error
  );
}
