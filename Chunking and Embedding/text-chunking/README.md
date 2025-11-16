# Text Chunking Script

This folder contains the chunking script that processes text from `sample_corpus.txt` and generates chunks with metadata.

## Overview

The `chunking.ts` script chunks text with configurable parameters:
- `chunkSize`: Maximum characters per chunk (default: 400)
- `overlap`: Number of characters to overlap between chunks (default: 50)
- `preserveSentences`: Try to preserve sentence boundaries (default: true)

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the chunking script:**
   ```bash
   npm run chunk
   # or
   tsx chunking.ts
   ```

## Configuration

Edit the `config` object in `chunking.ts` to change parameters:

```typescript
const config: ChunkingConfig = {
  chunkSize: 400,        // Change this
  overlap: 50,           // Change this
  preserveSentences: true, // Change this
  inputFile: 'sample_corpus.txt',
  outputFile: 'chunks.json'
};
```

## Output Format

The script generates `chunks.json` (JSON format) with each line containing:

```json
{
  "chunk_id": "sample_corpus_chunk_0",
  "source_doc_id": "sample_corpus",
  "chunk_text": "Text content here...",
  "start_offset": 0,
  "end_offset": 400,
  "chunk_index": 0
}
```

## Troubleshooting

### Script runs out of memory
- Reduce `chunkSize` in the config
- Process in batches (modify script)
- Increase Node.js memory: `node --max-old-space-size=4096 chunking.ts`

### JSON save fails
- Ensure file write uses UTF-8 encoding (already configured)
- Check file permissions

### preserveSentences has no effect
- The current implementation uses simple regex-based sentence splitting
- For better results, install `natural` or `compromise`:
  ```bash
  npm install natural
  ```
  Then modify `splitIntoSentences` function to use the library
