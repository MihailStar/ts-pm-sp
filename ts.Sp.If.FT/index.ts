// ⋕ts.Sp.If.FT.1
interface IFunc1 {
  (strA: string, strB: string): string;
}

export const func1: IFunc1 = (stringA: string, stringB: string): string =>
  `${stringA} ${stringB}`;

// ⋕ts.Sp.If.FT.2
interface IFunc2 {
  (num: number): number[];
}

export const func2: IFunc2 = (num: number): number[] => {
  const divisors: number[] = [];

  for (let divisor = 1; divisor <= num; divisor += 1) {
    if (num % divisor === 0) {
      divisors.push(divisor);
    }
  }

  return divisors;
};

// ⋕ts.Sp.If.FT.3
interface IFunc3 {
  (str: string): string[];
}

export const func3: IFunc3 = (string: string): string[] => string.split(' ');
