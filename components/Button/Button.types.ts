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
  /** When false, disabled does not lower opacity (still blocks presses). Default true. */
  dimWhenDisabled?: boolean;
  onPress: () => void;
};
