// ⋕ts.Pm.DS.AOO.1
const regularExpressions: RegExp[] = [
  /some regular expression/,
  /some regular expression/,
];

// ⋕ts.Pm.DS.AOO.2
const promises: Promise<string>[] = [
  Promise.resolve('some string'),
  Promise.resolve('some string'),
];

// ⋕ts.Pm.DS.AOO.3
interface Employee {
  name: string;
  potision: {
    name: string;
    salary: number;
  };
  addr: {
    country: string;
    city: string;
  };
}

const employees: Employee[] = [
  {
    name: 'Andrew',
    potision: {
      name: 'programmer',
      salary: 1000,
    },
    addr: {
      country: 'Belarus',
      city: 'Minsk',
    },
  },
  {
    name: 'Andrew',
    potision: {
      name: 'programmer',
      salary: 1000,
    },
    addr: {
      country: 'Belarus',
      city: 'Minsk',
    },
  },
];
