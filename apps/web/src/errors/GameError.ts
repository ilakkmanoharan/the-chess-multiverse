export class GameError extends Error {
  constructor(
    message: string,
    public readonly code?: string
  ) {
    super(message);
    this.name = "GameError";
    Object.setPrototypeOf(this, GameError.prototype);
  }
}
