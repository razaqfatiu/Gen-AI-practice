/**
 * Generate Embeddings with OpenAI
 *
 * This script:
 * 1. Loads chunks from a JSON file
 * 2. Generates embeddings using the OpenAI API
 * 3. Saves embeddings with metadata in JSON format
 *
 * What are embeddings?
 * Embeddings are vector representations (arrays of numbers) of text.
 * Similar texts have similar embeddings (close in vector space).
 * This allows semantic searches: finding related texts by meaning,
 * not just by matching words.
 */

import OpenAI from 'openai';
import dotenv from 'dotenv';
import { readFile, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==========================================
// CONFIGURATION
// ==========================================
const CHUNKS_FILE = join(__dirname, 'chunks.json');
const OUTPUT_FILE = join(__dirname, 'embeddings_openai.json');
const BATCH_SIZE = 32;
const MODEL = 'text-embedding-3-large';

// ==========================================
// TYPES
// ==========================================
interface ChunkMetadata {
  chunk_id: string;
  source_doc_id: string;
  chunk_text: string;
  start_offset: number;
  end_offset: number;
  chunk_index: number;
}

interface EmbeddingRecord {
  chunk_id: string;
  embedding: number[];
  metadata: {
    source_doc_id: string;
    chunk_index: number;
    model: string;
    dimensions: number;
  };
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function checkApiKey(): boolean {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('\n❌ OPENAI_API_KEY not found in environment');
    return false;
  }

  const masked =
    apiKey.length > 11
      ? `${apiKey.substring(0, 7)}...${apiKey.substring(apiKey.length - 4)}`
      : '***';
  console.log(`✅ OPENAI_API_KEY found (${masked})\n`);
  return true;
}

async function loadChunks(filePath: string): Promise<ChunkMetadata[]> {
  // TODO: Implement loading chunks from JSON
  // Hint: Use readFile to read the file with encoding 'utf-8'
  // Hint: Use JSON.parse to convert the content to an array of ChunkMetadata
  // Check the video to see how chunks are loaded
  const fileContent = await readFile(filePath, 'utf-8');
  const chunks: ChunkMetadata[] = JSON.parse(fileContent);
  return chunks;
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateEmbeddingsBatch(
  client: OpenAI,
  texts: string[],
  batchNum: number,
  totalBatches: number
): Promise<number[][]> {
  try {
    // TODO: Implement the OpenAI API call to generate embeddings
    // Hint: Use client.embeddings.create() with model: MODEL and input: texts
    // Hint: Extract embeddings from response.data using map
    // Hint: Each item has an 'embedding' property
    // Check the video to see how the batch API call is made

    const embeddingsResponse = await client.embeddings.create({
      model: MODEL,
      input: texts,
    });

    // const embeddings: number[][] = []; // TODO: Replace with the API call

    const embeddings = embeddingsResponse.data.map((item) => item.embedding);

    console.log(`   Batch ${batchNum + 1}/${totalBatches} completed`);

    await sleep(100);
    return embeddings;
  } catch (error: any) {
    // TODO: Implement rate limit handling (error 429)
    // Hint: If error.status === 429, show message, wait 2000ms and retry
    // Hint: Use sleep() to wait and recursion to retry
    // Check the video to see how rate limits are handled

    if (error.status === 429) {
      console.warn(
        `   ⚠️ Rate limit exceeded in batch ${
          batchNum + 1
        }. Waiting 2 seconds before retrying...`
      );
      await sleep(2000);
      return generateEmbeddingsBatch(client, texts, batchNum, totalBatches);
    }
    throw error;
  }
}

async function saveEmbeddingsToJSON(
  embeddings: EmbeddingRecord[],
  outputPath: string
): Promise<void> {
  // TODO: Implement the function to save embeddings to JSON
  // Hint: Convert each embedding to a JSON line using JSON.stringify
  // Hint: Join all lines with '\n' (JSONL format - JSON Lines)
  // Hint: Use writeFile to write the file with encoding 'utf-8'
  // Check the video to see the output format (one line per embedding)

  const jsonLines = embeddings
    .map((record) => JSON.stringify(record))
    .join('\n');
  await writeFile(outputPath, jsonLines, 'utf-8');
}

// ==========================================
// MAIN EXECUTION
// ==========================================

async function main() {
  try {
    console.log('🔮 OpenAI Embeddings Generator\n');

    if (!checkApiKey()) {
      console.log('ℹ️  Use local transformers as an alternative\n');
      process.exit(0);
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAPI_BASE_URL || undefined,
    });

    const chunks = await loadChunks(CHUNKS_FILE);
    const sampleChunks = chunks.slice(0, 100);
    console.log(`📖 Loaded ${sampleChunks.length} chunks\n`);

    console.log(`🔮 Generating embeddings (${MODEL})...`);

    // TODO: Calculate the total number of batches
    // Hint: Use Math.ceil with sampleChunks.length / BATCH_SIZE
    const totalBatches = Math.ceil(sampleChunks.length / BATCH_SIZE); // TODO: Replace with the calculation

    const embeddings: EmbeddingRecord[] = [];

    // TODO: Implement the loop to process chunks in batches
    // Hint: Use a for loop that advances by BATCH_SIZE
    // Hint: In each iteration:
    //   1. Extract a batch of chunks using slice
    //   2. Extract texts from the batch using map
    //   3. Calculate the batch number
    //   4. Call generateEmbeddingsBatch
    //   5. Create EmbeddingRecord for each chunk in the batch
    // Check the video to see how batches are processed

    for (let i = 0; i < sampleChunks.length; i += BATCH_SIZE) {
      // TODO: Implement batch processing
      const batch = sampleChunks.slice(i, i + BATCH_SIZE);
      const batchTexts = batch.map((chunk) => chunk.chunk_text);
      const batchNum = Math.floor(i / BATCH_SIZE);

      try {
        const batchEmbeddings = await generateEmbeddingsBatch(
          client,
          batchTexts,
          batchNum,
          totalBatches
        );

        // TODO: Create EmbeddingRecord for each chunk in the batch
        // Hint: Use a loop to create objects with chunk_id, embedding and metadata
        // Hint: metadata should include source_doc_id, chunk_index, model, dimensions
        // Check the video to see how EmbeddingRecord is structured

        batch.forEach((chunk, index) => {
          const record: EmbeddingRecord = {
            chunk_id: chunk.chunk_id,
            embedding: batchEmbeddings[index],
            metadata: {
              source_doc_id: chunk.source_doc_id,
              chunk_index: chunk.chunk_index,
              model: MODEL,
              dimensions: batchEmbeddings[index].length,
            },
          };
          embeddings.push(record);
        });
        
      } catch (error: any) {
        console.error(`❌ Error in batch ${batchNum + 1}:`, error.message);
        if (error.status === 401) {
          console.error('   Invalid API key\n');
        } else if (error.status === 429) {
          console.error('   Rate limit exceeded\n');
        }
        throw error;
      }
    }

    console.log(`✅ ${embeddings.length} embeddings generated`);
    await saveEmbeddingsToJSON(embeddings, OUTPUT_FILE);
    console.log('✅ Completed\n');
  } catch (error: any) {
    console.error('\n❌ Error:', error.message);

    if (error.code === 'ENOENT') {
      console.error(`   File not found: ${error.path}`);
      console.error(
        '   Make sure chunks.json exists. Run the chunking script first.'
      );
    }

    process.exit(1);
  }
}

main();
