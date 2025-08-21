// ⋕ts.Sp.Op.AMPrt.1
class User {
  protected name: string;
  protected surn: string;

  public constructor(name: string, surn: string) {
    this.name = name;
    this.surn = surn;
  }
}

export class Employee extends User {
  protected salary: number;

  public constructor(name: string, surn: string, salary: number) {
    super(name, surn);

    this.salary = salary;
  }

  public getName(): string {
    return this.name;
  }

  public getSurn(): string {
    return this.surn;
  }

  public getSalary(): number {
    return this.salary;
  }
}
