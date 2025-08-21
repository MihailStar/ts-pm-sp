// ⋕ts.Sp.Op.Acs.1 ⋕ts.Sp.Op.Acs.2
export class User {
  private _name: string;
  private _age: number;

  public constructor(name: string, age: number) {
    this._name = name;
    this._age = age;
  }

  public get name(): string {
    return this._name;
  }

  public get age(): number {
    return this._age;
  }

  public set name(name: string) {
    this._name = name;
  }

  public set age(age: number) {
    if (age < 0 || age > 120) {
      throw new Error();
    }

    this._age = age;
  }
}
