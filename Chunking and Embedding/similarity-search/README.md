# Similarity Search & Retrieval Demo

This script implements cosine similarity search to retrieve the top-k most relevant chunks for queries.

## Prerequisites

1. **Embeddings file**: `embeddings_openai.json` or `embeddings_local.json` from embeddings scripts
2. **Chunks file**: `chunks.json` from chunking scripts
3. **Optional**: `@xenova/transformers` for generating query embeddings (if using local models)

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run retrieval demo:**
   ```bash
   npm run retrieve
   # or
   tsx retrieval_demo.ts
   ```

## Configuration

Edit constants in `retrieval_demo.ts`:
- `EMBEDDINGS_FILE`: Path to embeddings JSON file
- `CHUNKS_FILE`: Path to chunks JSON file
- `OUTPUT_FILE`: Path to save results JSON
- `TOP_K`: Number of top results to retrieve (default: 5)
- `QUERIES`: Array of test queries

## Output Format

`retrieval_results.json` contains:

```json
{
  "retrieval_date": "2025-01-15T...",
  "top_k": 5,
  "queries": [
    {
      "query": "What is artificial intelligence?",
      "top_k": [
        {
          "chunk_id": "sample_corpus_chunk_0",
          "score": 0.8234,
          "snippet": "Artificial intelligence has revolutionized...",
          "provenance": {
            "source_doc_id": "sample_corpus",
            "chunk_index": 0
          }
        },
        ...
      ]
    },
    ...
  ]
}
```

## Troubleshooting

### Dimension Mismatch
- Ensure query embeddings use the same model/dimension as document embeddings
- For OpenAI embeddings, you should use OpenAI API to generate query embeddings
- The script includes a simple adjustment, but ideally use matching models

### Scores are all zero or NaN
- Check that embeddings are normalized (many models do this automatically)
- Verify embeddings contain valid numbers (not null/undefined)
- Ensure cosine similarity calculation is correct

### Missing files
- Run embedding generation scripts to create embeddings files
- Ensure chunks.json exists from chunking scripts

### Memory issues
- For large embedding files, consider:
  - Processing queries individually
  - Loading embeddings in batches
  - Using `--max-old-space-size=8192` for Node.js

## Implementation Notes

- Cosine similarity is implemented manually (can also use libraries like `ml-distance`)
- Query embeddings are generated using Transformers.js local models
- For production with OpenAI embeddings, use OpenAI API for query embeddings too
