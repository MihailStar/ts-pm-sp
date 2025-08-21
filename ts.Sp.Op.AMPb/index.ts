// ⋕ts.Sp.Op.AMPb.1
export class User {
  public name: string;
  public yearOfBirth: number;

  public constructor(name: string, yearOfBirth: number) {
    this.name = name;
    this.yearOfBirth = yearOfBirth;
  }

  public getAge(): number {
    return new Date().getFullYear() - this.yearOfBirth;
  }
}
