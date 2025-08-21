// ⋕ts.Sp.Op.ACl.1
abstract class Figure {
  public perimeter: number = 0;
  public area: number = 0;
}

// ⋕ts.Sp.Op.ACl.2
export class Square extends Figure {}

// ⋕ts.Sp.Op.ACl.3
export class Rectangle extends Figure {}
