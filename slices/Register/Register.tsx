import { useState } from "react";
import { View } from "react-native";
import { AuthForm, Header, UserForm } from "./components";

export function Register() {
  const [step, setStep] = useState<"auth" | "user">("auth");

  return (
    <View>
      <Header step={step} />
      <View>{step === "auth" && <AuthForm setStep={setStep} />}</View>
      <View>{step === "user" && <UserForm />}</View>
    </View>
  );
}
