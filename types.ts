export enum FiveElement {
  Gold = '金',
  Wood = '木',
  Water = '水',
  Fire = '火',
  Earth = '土'
}

export enum Gender {
  Male = '男',
  Female = '女',
  Neutral = '不限'
}

export enum NameLength {
  Two = 2,
  Three = 3
}

export interface NameRequest {
  surname: string;
  gender: Gender;
  birthDate: string; // ISO string
  birthTime: string; // HH:mm
  nameLength: NameLength;
  preferredElements: FiveElement[];
  additionalNotes?: string;
}

export interface NameSuggestion {
  name: string;
  pinyin: string;
  fiveElementsAnalysis: string; // e.g., "金水相生"
  meaning: string; // Cultural meaning
  source: string; // Poetry source
  score: number; // 0-100
  tags: string[]; // e.g., ["温婉", "坚韧"]
  popularity: string; // e.g., "重名率低"
}

export interface GeneratedResponse {
  baziAnalysis: string; // Brief analysis of the birth date/five elements balance
  suggestions: NameSuggestion[];
}
