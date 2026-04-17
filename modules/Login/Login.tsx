import { Button, Input } from "@/components";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

export function Login() {
  const router = useRouter();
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

  return (
    <View style={styles.container}>
      <Input
        label="E-Mail Address"
        placeholder="Enter your email address"
        value={email}
        onChangeText={setEmail}
        secureTextEntry={false}
      />
      <Input
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      <View style={styles.buttonsContainer}>
        <Button
          title="Sign In"
          disabled={loading}
          onPress={signInWithEmail}
          type="primary"
        />
        <Button
          title="Sign Up"
          disabled={loading}
          onPress={() => router.push("/register")}
          type="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 16,
  },
  buttonsContainer: {
    marginTop: 16,
    gap: 10,
  },
});
