/**
 * Compare Two Chunking Strategies
 *
 * This script compares two different chunking strategies:
 * 1. Fixed-size sliding window
 * 2. Boundary-aware (preserves sentence boundaries)
 *
 * Saves the results in separate JSON files and displays comparative statistics.
 */

import { readFile, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { chunkText, ChunkMetadata } from './chunking-utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==========================================
// CONFIGURATION
// ==========================================
const INPUT_FILE = join(__dirname, 'sample_corpus.txt');
const CHUNK_SIZE = 400;
const OVERLAP = 50;

async function saveChunksToJSON(
  chunks: ChunkMetadata[],
  outputPath: string
): Promise<void> {
  try {
    await writeFile(outputPath, JSON.stringify(chunks, null, 2), 'utf-8');
  } catch (error) {
    throw new Error('Fail to write chunks to JSON');
  }
}

function calculateStats(chunks: ChunkMetadata[]): {
  chunk_count: number;
  avg_words: number;
  avg_chars: number;
} {
  // TODO: Implement statistics calculation
  // Hint: Calculate total words by splitting each chunk_text and counting words
  // Hint: Calculate total characters by summing chunk_text.length for all chunks
  // Hint: Calculate averages: totalWords / chunks.length, totalChars / chunks.length
  // Hint: Round averages to 2 decimal places using Math.round(value * 100) / 100
  // Check the video to see how statistics are calculated

  const totalWords = chunks.reduce((acc, chunk) => {
    return acc + chunk.chunk_text.split(/\s+/).filter(Boolean).length;
  }, 0);

  const totalChars = chunks.reduce((acc, chunk) => {
    return acc + chunk.chunk_text.length;
  }, 0);

  const avg_words = Math.round((totalWords / chunks.length) * 100) / 100;
  const avg_chars = Math.round((totalChars / chunks.length) * 100) / 100;

  return {
    chunk_count: chunks.length, // TODO: Replace with chunks.length
    avg_words: avg_words, // TODO: Calculate average words per chunk
    avg_chars: avg_chars, // TODO: Calculate average characters per chunk
  };
}

async function main() {
  try {
    console.log('📊 Chunking Strategies Comparison\n');

    // TODO: Load the corpus file using readFile
    // Hint: Use INPUT_FILE as the file path
    // Hint: Use encoding 'utf-8'
    // Check the video to see how the corpus is loaded
    const corpus = await readFile(INPUT_FILE, 'utf-8');

    console.log(`📖 Corpus: ${corpus.length} characters`);

    console.log('🔪 Strategy 1: Fixed-size...');
    // TODO: Generate chunks using chunkText with preserveSentences=false
    // Hint: Call chunkText(corpus, CHUNK_SIZE, OVERLAP, false)
    const fixedChunks: ChunkMetadata[] = chunkText(
      corpus,
      CHUNK_SIZE,
      OVERLAP,
      false
    );

    // TODO: Calculate statistics for fixed chunks
    // const fixedStats = { chunk_count: 0, avg_words: 0, avg_chars: 0 }; // TODO: Replace with calculateStats call
    const fixedStats = calculateStats(fixedChunks);

    // TODO: Save fixed chunks to JSON
    // Hint: Use saveChunksToJSON with output path 'chunks_fixed.json'
    // Check the video to see how chunks are saved
    await saveChunksToJSON(fixedChunks, 'chunks_fixed.json');
    console.log(
      `   ${fixedStats.chunk_count} chunks (avg ${fixedStats.avg_words.toFixed(
        1
      )} words)`
    );

    console.log('🔪 Strategy 2: Boundary-aware...');
    // TODO: Generate chunks using chunkText with preserveSentences=true
    // Hint: Call chunkText(corpus, CHUNK_SIZE, OVERLAP, true)
    const boundaryChunks: ChunkMetadata[] = chunkText(
      corpus,
      CHUNK_SIZE,
      OVERLAP,
      true
    ); // TODO: Replace with chunkText call

    // TODO: Calculate statistics for boundary chunks
    // const boundaryStats = { chunk_count: 0, avg_words: 0, avg_chars: 0 }; // TODO: Replace with calculateStats call
    const boundaryStats = calculateStats(boundaryChunks); // TODO: Replace with calculateStats call

    // TODO: Save boundary chunks to JSON
    // Hint: Use saveChunksToJSON with output path 'chunks_boundary.json'
    await saveChunksToJSON(boundaryChunks, 'chunks_boundary.json');

    console.log(
      `   ${
        boundaryStats.chunk_count
      } chunks (avg ${boundaryStats.avg_words.toFixed(1)} words)\n`
    );

    console.log('📈 Comparison:');
    console.log(
      `   Fixed-size:        ${
        fixedStats.chunk_count
      } chunks, ${fixedStats.avg_words.toFixed(1)} words/chunk`
    );
    console.log(
      `   Boundary-aware:    ${
        boundaryStats.chunk_count
      } chunks, ${boundaryStats.avg_words.toFixed(1)} words/chunk\n`
    );

    console.log('✅ Completed\n');
  } catch (error: any) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main();
