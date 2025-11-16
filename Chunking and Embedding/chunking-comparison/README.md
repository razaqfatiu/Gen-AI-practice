# Compare Chunking Strategies

This folder contains scripts to compare two chunking strategies: fixed-size sliding window vs boundary-aware (preserve_sentences).

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run comparison:**
   ```bash
   npm run compare
   # or
   tsx comparison.ts
   ```

   This will:
   - Run chunking with `preserveSentences=false` (fixed-size)
   - Run chunking with `preserveSentences=true` (boundary-aware)
   - Save results to `chunks_fixed.json` and `chunks_boundary.json`
   - Display comparison statistics

3. **Generate summary JSON:**
   ```bash
   npm run summary
   # or
   tsx summary.ts
   ```

   This generates `comparison_summary.json` with:
   - Strategy names
   - Chunk counts
   - Average word counts
   - Average character counts

## Output Files

- `chunks_fixed.json`: Chunks from fixed-size sliding window strategy
- `chunks_boundary.json`: Chunks from boundary-aware strategy
- `comparison_summary.json`: Summary statistics in JSON format

## Summary Format

```json
{
  "comparison_date": "2025-01-15T...",
  "strategies": [
    {
      "strategy": "fixed-size",
      "chunk_count": 15,
      "avg_words": 65.23,
      "avg_chars": 380.45
    },
    {
      "strategy": "boundary-aware",
      "chunk_count": 14,
      "avg_words": 68.50,
      "avg_chars": 395.20
    }
  ],
  "parameters": {
    "chunk_size": 400,
    "overlap": 50
  }
}
```
