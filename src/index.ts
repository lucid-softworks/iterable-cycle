/** Caches one traversal, then repeats it times times (Infinity by default). */
export function* cycle<T>(
  iterable: Iterable<T>,
  times: number = Number.POSITIVE_INFINITY,
): IterableIterator<T> {
  if (
    times !== Number.POSITIVE_INFINITY &&
    (!Number.isInteger(times) || times < 0)
  ) {
    throw new RangeError(
      "Cycle count must be a non-negative integer or Infinity",
    );
  }
  if (times === 0) return;
  const cache: T[] = [];
  for (const value of iterable) {
    cache.push(value);
    yield value;
  }
  if (cache.length === 0) return;
  for (let cycleIndex = 1; cycleIndex < times; cycleIndex += 1) yield* cache;
}
