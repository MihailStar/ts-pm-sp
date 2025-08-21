// ⋕ts.Sp.Op.AMt.1
abstract class Figure {
  public abstract calculatePerimeter(): number;
  public abstract calculateArea(): number;
}

// ⋕ts.Sp.Op.AMt.2
export class Square extends Figure {
  public side: number;

  public constructor(side: number) {
    super();

    this.side = side;
  }

  public calculatePerimeter(): number {
    return this.side * 4;
  }

  public calculateArea(): number {
    return this.side * this.side;
  }
}

export class Rectangle extends Figure {
  public sideA: number;
  public sideB: number;

  public constructor(sideA: number, sideB: number) {
    super();

    this.sideA = sideA;
    this.sideB = sideB;
  }

  public calculatePerimeter(): number {
    return this.sideA * 2 + this.sideB * 2;
  }

  public calculateArea(): number {
    return this.sideA * this.sideB;
  }
}
