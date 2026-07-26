import { describe, expect, it } from "vitest";

import { cycle } from "../src/index.js";

describe("cycle", () => {
  it("cycles a source a finite number of times", () => {
    expect([...cycle([1, 2], 3)]).toEqual([1, 2, 1, 2, 1, 2]);
    expect([...cycle([1], 0)]).toEqual([]);
    expect([...cycle([], 3)]).toEqual([]);
  });
  it("supports an infinite default lazily", () => {
    const iterator = cycle(["a", "b"]);
    expect([
      iterator.next().value,
      iterator.next().value,
      iterator.next().value,
    ]).toEqual(["a", "b", "a"]);
    iterator.return?.();
  });
  it.each([-1, 1.5])("rejects invalid count %s", (times) => {
    expect(() => cycle([1], times).next()).toThrow(RangeError);
  });
});
