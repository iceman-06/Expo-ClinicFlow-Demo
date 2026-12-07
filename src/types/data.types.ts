export interface Date {
  day: number;
  month: Month;
  year: number;
}

export enum Month {
  'january' = 1,
  'february' = 2,
  'march' = 3,
  'april' = 4,
  'may' = 5,
  'june' = 6,
  'july' = 7,
  'august' = 8,
  'september' = 9,
  'october' = 10,
  'november' = 11,
  'december' = 12,
}

export interface Phone {
  calling: number;
  area: number;
  prefix: number;
  line: number;
}

export enum AccountType {
  'patient' = 0,
  'staff' = 1,
  'admin' = 2,
  'developer' = 3,
}
