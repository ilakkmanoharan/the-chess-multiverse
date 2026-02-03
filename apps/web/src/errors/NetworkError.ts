import { GameError } from "./GameError.js";

export class NetworkError extends GameError {
  constructor(message: string, code?: string) {
    super(message, code ?? "NETWORK_ERROR");
    this.name = "NetworkError";
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}
