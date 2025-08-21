// ⋕ts.Sp.If.Exp.1
interface IUser {
  name: string;
  birthday: Date;
}

interface IProgrammer extends IUser {
  salary: number;
  language: string;
}

// ⋕ts.Sp.If.Exp.2
export class Employee implements IProgrammer {
  public language: string;
  public salary: number;
  public name: string;
  public readonly birthday: Date;

  public constructor(
    name: string,
    birthday: Date,
    salary: number,
    language: string,
  ) {
    this.name = name;
    this.birthday = birthday;
    this.salary = salary;
    this.language = language;
  }
}
