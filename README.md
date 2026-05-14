# Merge Sorted Arrays

TypeScript implementation of `merge(collection_1, collection_2, collection_3): number[]` that merges three integer arrays into one sorted ascending array — without using any sort function.

## Given

- `collection_1`, `collection_3` — already sorted ascending (min → max)
- `collection_2` — already sorted descending (max → min)

## Approach

1. Reverse `collection_2` using two-pointer (no sort)
2. Merge all three arrays using two-pointer merge (same as merge sort)

## Setup

```bash
npm install
```

## Run Unit Tests

```bash
npm test
```
