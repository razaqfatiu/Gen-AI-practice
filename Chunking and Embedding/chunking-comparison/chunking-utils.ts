/**
 * Shared Chunking Utilities
 * 
 * This file contains chunking functions that are reused
 * across multiple scripts. Avoids code duplication (DRY principle).
 */

export interface ChunkMetadata {
  chunk_id: string;
  source_doc_id: string;
  chunk_text: string;
  start_offset: number;
  end_offset: number;
  chunk_index: number;
}

export function splitIntoSentences(text: string): string[] {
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

export function chunkText(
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

      if (endOffset >= text.length) {
        break;
      }
      startOffset = endOffset - overlap;
    }
  }

  return chunks;
}

