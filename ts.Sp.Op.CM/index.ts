// ⋕ts.Sp.Op.CM.1
export class Student {
  public name: string = '';
  public age: number = 0;

  public getName(): string {
    return this.name;
  }

  public getAge(): number {
    return this.age;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public setAge(age: number): void {
    this.age = age;
  }
}
