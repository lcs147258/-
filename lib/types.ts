export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Section = {
  id: string;
  heading: string;
  blocks: Block[];
};

export type Topic = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  what: string[];
  consideredFor: string[];
  recovery: string[];
  risks: string[];
  questions: string[];
};

export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  minutes: number;
  topics: string[];
  takeaway: string;
  sections: Section[];
};
