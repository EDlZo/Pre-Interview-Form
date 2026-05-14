import { merge } from "./merge";

describe("merge", () => {
  test("basic case", () => {
    const col1 = [1, 3, 5];      // ascending
    const col2 = [6, 4, 2];      // descending
    const col3 = [7, 8, 9];      // ascending
    expect(merge(col1, col2, col3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("with duplicate values", () => {
    const col1 = [1, 2, 2];
    const col2 = [5, 3, 2];
    const col3 = [2, 6, 7];
    expect(merge(col1, col2, col3)).toEqual([1, 2, 2, 2, 2, 3, 5, 6, 7]);
  });

  test("one of the arrays is empty", () => {
    const col1 = [1, 4];
    const col2: number[] = [];
    const col3 = [2, 3];
    expect(merge(col1, col2, col3)).toEqual([1, 2, 3, 4]);
  });

  test("all arrays empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("single element each", () => {
    expect(merge([3], [2], [1])).toEqual([1, 2, 3]);
  });

  test("all zeros", () => {
    expect(merge([0, 0], [0, 0], [0, 0])).toEqual([0, 0, 0, 0, 0, 0]);
  });
});
