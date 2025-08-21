// ⋕ts.Sp.Op.AMRd.1
class User {
  public readonly age: number;

  public constructor(age: number) {
    this.age = age;
  }
}

const user = new User(33);

console.log(user.age);
