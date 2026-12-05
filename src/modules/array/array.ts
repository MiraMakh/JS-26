export const sumArray = (arr: number[]) =>
  arr.reduce((acc, val) => acc + val, 0);

export const maxValue = (arr: number[]) => Math.max(...arr);
