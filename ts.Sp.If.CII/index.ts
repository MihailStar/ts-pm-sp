// ⋕ts.Sp.If.CII.1
interface IMath {
  num1: number;
  num2: number;
  getDiv(): number;
}

// ⋕ts.Sp.If.CII.2
export class Math implements IMath {
  public num1: number;
  public num2: number;

  public constructor(num1: number, num2: number) {
    this.num1 = num1;
    this.num2 = num2;
  }

  public getDiv(): number {
    return this.num1 / this.num2;
  }
}
