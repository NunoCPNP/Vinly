import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { Alert, Button, TextInput, View } from "react-native";

export function AuthGate() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // --- SIGN IN ---
  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) Alert.alert("Login Failed", error.message);
    setLoading(false);
  }

  // --- SIGN UP ---
  async function signUpWithEmail() {
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) Alert.alert("Signup Failed", error.message);

    // If "Confirm Email" is ON in Supabase settings, session will be null here
    if (!session && !error)
      Alert.alert("Success", "Check your inbox for verification!");
    setLoading(false);
  }

  return (
    <View>
      <TextInput
        placeholder="email@address.com"
        onChangeText={(text) => setEmail(text)}
        value={email}
        autoCapitalize={"none"}
      />
      <TextInput
        placeholder="Password"
        onChangeText={(text) => setPassword(text)}
        value={password}
        secureTextEntry={true}
      />
      <Button title="Sign In" disabled={loading} onPress={signInWithEmail} />
      <Button title="Sign Up" disabled={loading} onPress={signUpWithEmail} />
    </View>
  );
}
