/**
 * Similarity Search and Retrieval Demo
 *
 * This script implements:
 * 1. Loads embeddings and chunks from JSON files
 * 2. Implements cosine similarity search
 * 3. Retrieves the top-k most similar chunks for queries
 * 4. Saves results in JSON
 *
 * What is cosine similarity?
 * It's a metric that measures the angle between two vectors in multidimensional space.
 * Value 1 = identical vectors (same meaning)
 * Value 0 = orthogonal vectors (no relation)
 * Value -1 = opposite vectors (opposite meanings)
 *
 * In text embeddings, similar texts have values close to 1.
 */

import { readFile, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { pipeline } from '@xenova/transformers';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==========================================
// CONFIGURATION
// ==========================================
const EMBEDDINGS_FILE = join(__dirname, 'embeddings_openai.json');
const CHUNKS_FILE = join(__dirname, 'chunks.json');
const OUTPUT_FILE = join(__dirname, 'retrieval_results.json');
const TOP_K = 5;

const QUERIES = [
  'What is artificial intelligence?',
  'How does machine learning work?',
  'What are the benefits of cloud computing?',
];

// ==========================================
// TYPES
// ==========================================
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

interface ChunkMetadata {
  chunk_id: string;
  source_doc_id: string;
  chunk_text: string;
  start_offset: number;
  end_offset: number;
  chunk_index: number;
}

interface RetrievalResult {
  query: string;
  top_k: Array<{
    chunk_id: string;
    score: number;
    snippet: string;
    provenance: {
      source_doc_id: string;
      chunk_index: number;
    };
  }>;
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

async function loadEmbeddings(
  filePath: string
): Promise<Map<string, EmbeddingRecord>> {
  // TODO: Implement loading embeddings from JSON
  // Hint: Use readFile to read the file with encoding 'utf-8'
  // Hint: Split content by lines using split('\n')
  // Hint: For each line, use JSON.parse to convert it to EmbeddingRecord
  // Hint: Use a Map with chunk_id as the key
  // Check the video to see how embeddings are loaded (JSONL format)
  const content = await readFile(filePath, 'utf-8');
  const lines = content.split('\n').filter(Boolean);

  const embeddings = new Map<string, EmbeddingRecord>();
  for (const line of lines) {
    const record = JSON.parse(line) as EmbeddingRecord;

    embeddings.set(record.chunk_id, record);
  }

  return embeddings;
}

async function loadChunks(
  filePath: string
): Promise<Map<string, ChunkMetadata>> {
  const content = await readFile(filePath, 'utf-8');
  const chunkList: ChunkMetadata[] = JSON.parse(content);

  const chunks = new Map<string, ChunkMetadata>();
  for (const chunk of chunkList) {
    chunks.set(chunk.chunk_id, chunk);
  }

  return chunks;
}

function cosineSimilarity(a: number[], b: number[]): number {
  // TODO: Implement cosine similarity calculation
  // Hint: Verify that both vectors have the same length
  // Hint: Calculate dot product: sum of a[i] * b[i]
  // Hint: Calculate norms: sqrt(sum of a[i]²) and sqrt(sum of b[i]²)
  // Hint: Return dotProduct / (normA * normB)
  // Hint: Handle the case where norms are 0 (return 0)
  // Check the video to see the cosine similarity formula
  throw new Error(
    'cosineSimilarity not implemented - complete according to the video'
  );
}

async function generateQueryEmbedding(
  query: string,
  modelName: string = 'Xenova/all-MiniLM-L6-v2'
): Promise<number[]> {
  try {
    const extractor = await pipeline('feature-extraction', modelName);
    const output = await extractor(query, {
      pooling: 'mean',
      normalize: true,
    });

    const embedding = Array.from(output.data) as number[];
    return embedding;
  } catch (error: any) {
    console.error(`   Error generating embedding:`, error.message);
    throw error;
  }
}

async function retrieveTopK(
  query: string,
  queryEmbedding: number[],
  embeddings: Map<string, EmbeddingRecord>,
  chunks: Map<string, ChunkMetadata>,
  k: number
): Promise<RetrievalResult['top_k']> {
  // TODO: Implement retrieval of top-k most similar chunks
  // Hint: Create an array of scores: { chunkId, score }
  // Hint: Iterate over all embeddings and calculate cosine similarity with queryEmbedding
  // Hint: Sort scores from highest to lowest
  // Hint: Take the first k results
  // Hint: For each result, create an object with chunk_id, score, snippet, provenance
  // Hint: snippet should be the first 200 characters of chunk_text
  // Hint: provenance should include source_doc_id and chunk_index
  // Check the video to see how top-k retrieval is implemented
  throw new Error(
    'retrieveTopK not implemented - complete according to the video'
  );
}

// ==========================================
// MAIN EXECUTION
// ==========================================

async function main() {
  try {
    console.log('🔍 Similarity Search\n');

    const embeddings = await loadEmbeddings(EMBEDDINGS_FILE);
    const chunks = await loadChunks(CHUNKS_FILE);

    if (embeddings.size === 0 || chunks.size === 0) {
      throw new Error('No embeddings or chunks were loaded');
    }

    const firstEmbedding = Array.from(embeddings.values())[0];
    const embeddingDim = firstEmbedding.embedding.length;
    const modelName =
      firstEmbedding.metadata.model.includes('openai') ||
      firstEmbedding.metadata.model.includes('text-embedding')
        ? 'Xenova/all-mpnet-base-v2'
        : firstEmbedding.metadata.model;

    console.log(
      `📊 ${embeddings.size} indexed vectors (${embeddingDim} dimensions)\n`
    );

    const allResults: RetrievalResult[] = [];

    // TODO: Implement processing of each query
    // Hint: Iterate over QUERIES
    // Hint: For each query:
    //   1. Generate query embedding using generateQueryEmbedding
    //   2. Adjust dimensions if necessary (check length)
    //   3. Call retrieveTopK to get top-k results
    //   4. Display results in console
    //   5. Add result to allResults
    // Check the video to see how queries are processed

    for (let i = 0; i < QUERIES.length; i++) {
      const query = QUERIES[i];
      console.log(`🔍 Query ${i + 1}: "${query}"`);

      try {
        // TODO: Implement query processing
        const queryEmbedding = await generateQueryEmbedding(query, modelName);

        // TODO: Adjust dimensions if necessary
        let adjustedEmbedding = queryEmbedding;
        // Hint: Compare queryEmbedding.length with embeddingDim
        // Hint: If they are different, adjust the embedding

        // TODO: Get top-k results
        const topK: RetrievalResult['top_k'] = []; // TODO: Replace with call to retrieveTopK

        console.log(`   Top ${TOP_K} results:`);
        topK.forEach((result, idx) => {
          console.log(
            `   ${idx + 1}. Score: ${result.score.toFixed(4)} | ${
              result.chunk_id
            }`
          );
        });

        allResults.push({ query, top_k: topK });
        console.log();
      } catch (error: any) {
        console.error(`   ❌ Error:`, error.message);
      }
    }

    const output = {
      retrieval_date: new Date().toISOString(),
      top_k: TOP_K,
      queries: allResults,
    };

    // TODO: Save results to JSON
    // Hint: Use writeFile to write the file
    // Hint: Convert output to JSON using JSON.stringify with indentation (2 spaces)
    // Hint: Use encoding 'utf-8'
    // Check the video to see how results are saved
    // await writeFile(...);
    console.log(`✅ Results saved: ${OUTPUT_FILE}\n`);
  } catch (error: any) {
    console.error('\n❌ Error:', error.message);

    if (error.code === 'ENOENT') {
      console.error(`   File not found: ${error.path}`);
      console.error(
        '   Make sure the JSON files for embeddings and chunks exist.'
      );
      console.error('   Run the embedding generation scripts first.');
    }

    process.exit(1);
  }
}

main();
