// ⋕ts.Pm.Fn.FT.1
interface Func {
  (text: string): void;
}

const func: Func = function func(text: string): void {
  alert(text);
};

// ⋕ts.Pm.Fn.FT.1
type Func1 = (x: number, y: number, z: number) => number;

const sum: Func1 = function sum(a: number, b: number, c: number): number {
  return a + b + c;
};

// ⋕ts.Pm.Fn.FT.2
type Func2 = (num: number, nums: number[]) => number[];
