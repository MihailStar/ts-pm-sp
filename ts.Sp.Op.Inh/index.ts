// ⋕ts.Sp.Op.Inh.1
class User {
  public name: string;

  public constructor(name: string) {
    this.name = name;
  }
}

export class Employee extends User {
  public name2: string;
  public age: number;
  public salary: number;

  public constructor(name: string, name2: string, age: number, salary: number) {
    super(name);

    this.name2 = name2;
    this.age = age;
    this.salary = salary;
  }
}
