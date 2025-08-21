// ⋕ts.Sp.If.Mt.1
interface IUser {
  checkAge(age: number): boolean;
}

export const user: IUser = {
  checkAge(age: number): boolean {
    return age >= 18;
  },
};

console.log('доступ ' + user.checkAge(17) ? 'разрешен' : 'запрещен');

// ⋕ts.Sp.If.Mt.2
interface IMath {
  num1: number;
  num2: number;
  getSum(): number;
}

export const math: IMath = {
  num1: 1,
  num2: 2,
  getSum(): number {
    return this.num1 + this.num2;
  },
};
