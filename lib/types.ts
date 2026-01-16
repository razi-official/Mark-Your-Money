export type Bucket = "Simpanan" | "Komitmen" | "Belanja";
export type GroupRule = "single" | "multi";
export type StepId = "round1" | "round2" | "bonus1" | "bonus2";

export type Option = {
  id: string;
  name: string;
  cost: number;
  bucket: Bucket;
  categoryId: string;
  groupId: string;
};

export type Group = {
  id: string;
  name: string;
  rule: GroupRule;
  options: Option[];
};

export type Category = {
  id: string;
  name: string;
  bucket: Bucket;
  groups: Group[];
};
