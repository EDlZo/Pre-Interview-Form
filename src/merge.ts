function mergeTwoAscending(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i++]);
    } else {
      result.push(b[j++]);
    }
  }

  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);

  return result;
}

function reverseArray(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    result[left] = arr[right];
    result[right] = arr[left];
    left++;
    right--;
  }

  return result;
}

export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const col2Asc = reverseArray(collection_2);
  const partial = mergeTwoAscending(collection_1, col2Asc);
  return mergeTwoAscending(partial, collection_3);
}
