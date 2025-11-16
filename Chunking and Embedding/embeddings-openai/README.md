# Generate Embeddings with OpenAI

This script generates embeddings using the OpenAI API for chunks loaded from a JSON file.

## Prerequisites

1. **OpenAI API Key**: Set `OPENAI_API_KEY` environment variable
   ```bash
   export OPENAI_API_KEY=sk_xxx
   ```

2. **Chunks file**: You need `chunks.json` from a chunking script

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run embedding generation:**
   ```bash
   npm run embeddings
   # or
   tsx embeddings_openai.ts
   ```

## Configuration

Edit constants in `embeddings_openai.ts`:
- `CHUNKS_FILE`: Path to input chunks JSON file
- `OUTPUT_FILE`: Path to output embeddings JSON file
- `BATCH_SIZE`: Number of texts to process per API call (default: 32)
- `MODEL`: OpenAI model name (default: `text-embedding-3-large`)

## Models

- `text-embedding-3-large`: 1536 dimensions (recommended)
- `text-embedding-3-small`: 512 dimensions (faster, smaller)

## Output Format

`embeddings_openai.json` contains one line per chunk:

```json
{
  "chunk_id": "sample_corpus_chunk_0",
  "embedding": [0.123, -0.456, ...],
  "metadata": {
    "source_doc_id": "sample_corpus",
    "chunk_index": 0,
    "model": "text-embedding-3-large",
    "dimensions": 1536
  }
}
```

## Troubleshooting

### 401 Unauthorized
- Check that `OPENAI_API_KEY` is set correctly
- Verify the API key is valid and has credits

### 429 Rate Limit
- Reduce `BATCH_SIZE`
- Add longer delays between batches (modify `sleep()` in code)
- The script includes automatic retry logic

### Missing chunks.json
- Run a chunking script first to generate chunks.json
- Or copy chunks.json from the text-chunking folder

## Fallback

If you don't have an OpenAI API key, use local embeddings with Transformers.js.
