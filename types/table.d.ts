declare enum PlayerAction {
  fold = "fold",
  call = "call",
  raise = "raise",
  check = "check",
  none = "none",
}

export interface Player {
  userId: string;
  chips: number;
  cards: number[];
  bet: number;
  action: PlayerAction;
}

export interface Table {
  _id?: string;
  players: Player[];
  pot: number;
  cards: number[];
}
