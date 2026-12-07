import { AccountType, Date, Phone } from "@/types/data.types";
import { Theme } from "@/utils/themes";

export interface UserAccount {
  name: string[];
  dob: Date;
  address: string;
  phone: Phone;
  email: string;
  password: string;
  role: AccountType;
  theme: Theme;
};