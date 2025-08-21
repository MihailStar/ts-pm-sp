// ⋕ts.Pm.Bs.LFI.1
const obj = { a: 1, b: 2, c: 3 };
let res = 0;

function isKeyInObject<O extends object>(
  key: PropertyKey,
  object: O,
): key is keyof O {
  return Object.prototype.hasOwnProperty.call(object, key);
}

for (const key in obj) {
  if (isKeyInObject(key, obj)) {
    const elem = obj[key];
    res += elem;
  }
}

console.log(res);
