export type Variant = "h1" | "h2" | "h3" | "h4" | "body";

export type TypographyProps = {
  variant: Variant;
  value: string;
  center?: boolean;
  bold?: boolean;
  error?: boolean;
};
