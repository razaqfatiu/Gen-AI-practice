/**
 * Text Chunking Script
 * 
 * This script divides a long text into smaller fragments (chunks).
 * This is essential for AI processing because:
 * 1. Models have token limits
 * 2. Allows efficient processing of long documents
 * 3. Facilitates information search and retrieval
 * 
 * Configurable parameters:
 * - chunkSize: Maximum size of each chunk in characters
 * - overlap: Number of characters that overlap between chunks (prevents context loss)
 * - preserveSentences: If true, tries not to cut in the middle of a sentence
 */

import { readFile, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==========================================
// CONFIGURATION
// ==========================================
interface ChunkingConfig {
  chunkSize: number;
  overlap: number;
  preserveSentences: boolean;
  inputFile: string;
  outputFile: string;
}

const config: ChunkingConfig = {
  chunkSize: 400,
  overlap: 50,
  preserveSentences: true,
  inputFile: join(__dirname, 'sample_corpus.txt'),
  outputFile: join(__dirname, 'chunks.json')
};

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

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function splitIntoSentences(text: string): string[] {
  const sentences = text
    .split(/([.!?]\s+)/)
    .reduce<string[]>((acc, curr, idx, arr) => {
      if (idx % 2 === 0) {
        acc.push(curr + (arr[idx + 1] || ''));
      }
      return acc;
    }, [])
    .map(s => s.trim())
    .filter(s => s.length > 0);
  
  return sentences;
}

function chunkText(
  text: string,
  chunkSize: number,
  overlap: number,
  preserveSentences: boolean
): ChunkMetadata[] {
  const chunks: ChunkMetadata[] = [];
  const sourceDocId = 'sample_corpus';

  if (preserveSentences) {
    const sentences = splitIntoSentences(text);
    let currentChunk = '';
    let startOffset = 0;
    let chunkIndex = 0;

    for (let i = 0; i < sentences.length; i++) {
      const sentence = sentences[i];
      const potentialChunk = currentChunk + (currentChunk ? ' ' : '') + sentence;

      if (potentialChunk.length <= chunkSize) {
        currentChunk = potentialChunk;
      } else {
        if (currentChunk.length > 0) {
          const endOffset = startOffset + currentChunk.length;
          chunks.push({
            chunk_id: `${sourceDocId}_chunk_${chunkIndex}`,
            source_doc_id: sourceDocId,
            chunk_text: currentChunk,
            start_offset: startOffset,
            end_offset: endOffset,
            chunk_index: chunkIndex
          });
          chunkIndex++;

          const overlapText = currentChunk.slice(-overlap);
          currentChunk = overlapText + (overlapText ? ' ' : '') + sentence;
          startOffset = endOffset - overlap;
        } else {
          const remainder = sentence;
          let remaining = remainder;
          while (remaining.length > chunkSize) {
            const chunkText = remaining.slice(0, chunkSize);
            chunks.push({
              chunk_id: `${sourceDocId}_chunk_${chunkIndex}`,
              source_doc_id: sourceDocId,
              chunk_text: chunkText,
              start_offset: startOffset,
              end_offset: startOffset + chunkSize,
              chunk_index: chunkIndex
            });
            chunkIndex++;
            startOffset += chunkSize - overlap;
            remaining = remaining.slice(chunkSize - overlap);
          }
          currentChunk = remaining;
        }
      }
    }

    if (currentChunk.length > 0) {
      const endOffset = startOffset + currentChunk.length;
      chunks.push({
        chunk_id: `${sourceDocId}_chunk_${chunkIndex}`,
        source_doc_id: sourceDocId,
        chunk_text: currentChunk,
        start_offset: startOffset,
        end_offset: endOffset,
        chunk_index: chunkIndex
      });
    }
  } else {
    let startOffset = 0;
    let chunkIndex = 0;

    while (startOffset < text.length) {
      const endOffset = Math.min(startOffset + chunkSize, text.length);
      const chunkText = text.slice(startOffset, endOffset);

      if (chunkText.trim().length > 0) {
        chunks.push({
          chunk_id: `${sourceDocId}_chunk_${chunkIndex}`,
          source_doc_id: sourceDocId,
          chunk_text: chunkText,
          start_offset: startOffset,
          end_offset: endOffset,
          chunk_index: chunkIndex
        });
        chunkIndex++;
      }

      startOffset = endOffset - overlap;
      if (startOffset >= text.length) break;
    }
  }

  return chunks;
}

async function saveChunksToJSON(
  chunks: ChunkMetadata[],
  outputPath: string
): Promise<void> {
  // TODO: Implement the function to save chunks to JSON
  // Hint: Use writeFile to write the file
  // Hint: Convert the chunks array to JSON format
  // Hint: Use JSON format with indentation (2 spaces) for readability
  // Check the video to see how the output JSON is structured
  const jsonContent = JSON.stringify(chunks, null, 2);
  await writeFile(outputPath, jsonContent, 'utf-8');
}

// ==========================================
// MAIN EXECUTION
// ==========================================

async function main() {
  try {
    console.log('📄 Text Chunking\n');

    // TODO: Load the text file using readFile
    // Hint: Use config.inputFile as the file path
    // Hint: Use encoding 'utf-8'
    // Check the video to see how the corpus is loaded
    const corpus = await readFile(config.inputFile, 'utf-8');
    
    console.log(`📖 Corpus loaded: ${corpus.length} characters`);

    // TODO: Call the chunkText function with the correct parameters
    // Hint: Pass corpus, config.chunkSize, config.overlap, config.preserveSentences
    const chunks: ChunkMetadata[] = chunkText(corpus, config.chunkSize, config.overlap, config.preserveSentences);

    console.log(`🔪 Created ${chunks.length} chunks`);
    
    // TODO: Save the chunks using saveChunksToJSON
    // Hint: Pass chunks and config.outputFile
    // Check the video to see how results are saved
    await saveChunksToJSON(chunks, config.outputFile);
    console.log(`💾 Chunks saved to ${config.outputFile}`);
    console.log('✅ Completed\n');
  } catch (error: any) {
    console.error('\n❌ Error:', error.message);
    if (error.code === 'ENOENT') {
      console.error(`   File not found: ${error.path}`);
      console.error('   Make sure sample_corpus.txt exists in the same directory.');
    }
    process.exit(1);
  }
}

main();
