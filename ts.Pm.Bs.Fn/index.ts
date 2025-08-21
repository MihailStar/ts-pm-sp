// ⋕ts.Pm.Bs.Fn.1
function sum(x: number, y: number): number {
  return x + y;
}

// ⋕ts.Pm.Bs.Fn.2
function sum(nums: number[]): number {
  let res = 0;

  for (const num of nums) {
    res += num;
  }

  return res;
}
