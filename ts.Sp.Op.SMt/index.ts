// ⋕ts.Sp.Op.SMt.1
export class Calc {
  public static getSum(nums: number[]): number {
    return nums.reduce((acc, num) => acc + num, 0);
  }

  public static getSumSquares(nums: number[]): number {
    return nums.reduce((acc, num) => acc + num ** 2, 0);
  }

  public static getSumCubes(nums: number[]): number {
    return nums.reduce((acc, num) => acc + num ** 3, 0);
  }
}
