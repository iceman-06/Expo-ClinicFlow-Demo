export interface Theme {
  Primary: string;
  Secondary: string;
  White: string;
  Black: string;
  Grey: string;
  Red: string;
}

export const enum Themes {
  TempNameA = 0,
}

const themesList: Theme[] = [
  { // TempNameA, 0
    Primary: "#106C67",
    Secondary: "#dbece7",
    White: "#FFF",
    Black: "#000",
    Grey: "#666",
    Red: "#F00",
  }
];

export const getTheme = (theme: number | Themes) => themesList[theme];