// ⋕ts.Sp.Op.AMPr.1 ⋕ts.Sp.Op.AMPr.2 ⋕ts.Sp.Op.AMPr.3
export class User {
  private name: string;
  private age: number;

  public constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public getName(): string {
    return this.name;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public getAge(): number {
    return this.age;
  }

  public setAge(age: number): void {
    this.age = age;
  }
}
