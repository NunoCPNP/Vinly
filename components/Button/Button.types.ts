export type ButtonStyle = {
  backgroundColor: string;
  color: string;
  borderWidth?: number;
  borderColor?: string;
  padding: number;
  borderRadius: number;
};

export type ButtonProps = {
  type: "primary" | "secondary";
  title: string;
  disabled?: boolean;
  onPress: () => void;
};
