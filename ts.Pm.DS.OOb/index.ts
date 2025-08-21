// ⋕ts.Pm.DS.OOb.1
interface Position {
  name: string;
  salary: number;
}

interface Address {
  country: string;
  city: string;
}

interface Employee {
  name: string;
  potision: Position;
  addr: Address;
}

const employee: Employee = {
  name: 'andrew',
  potision: {
    name: 'programmer',
    salary: 1000,
  },
  addr: {
    country: 'Belarus',
    city: 'minsk',
  },
};

// ⋕ts.Pm.DS.OOb.2
interface Parent {
  name: string;
  age: number;
  parents: Parents | null;
}

interface Parents {
  mother: Parent;
  father: Parent;
}

interface User {
  name: string;
  age: number;
  parents: Parents;
}

const user: User = {
  name: 'john',
  age: 30,
  parents: {
    mother: {
      name: 'jane',
      age: 30,
      parents: null,
    },
    father: {
      name: 'eric',
      age: 30,
      parents: null,
    },
  },
};
