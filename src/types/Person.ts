export interface Person {
  id: string;
  userId: string;
  name: string;
  balance: number;  // Positive = they owe you, Negative = you owe them
}

export interface PersonBalance {
  person: Person;
  transactions: string[];  // Transaction IDs that contributed to this balance
}
