import { Button, Input } from "@/components";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Header } from "./components";

export function Register() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");

  return (
    <View>
      <Header />
      <ScrollView contentContainerStyle={styles.container}>
        <Input
          label={"Username"}
          placeholder={"Enter your username"}
          value={username}
          onChangeText={setUsername}
          secureTextEntry={false}
        />
        <View style={styles.nameInputsContainer}>
          <Input
            label={"First Name"}
            placeholder={"Enter your first name"}
            value={firstName}
            onChangeText={setFirstName}
            secureTextEntry={false}
          />
          <Input
            label={"Last Name"}
            placeholder={"Enter your last name"}
            value={lastName}
            onChangeText={setLastName}
            secureTextEntry={false}
          />
        </View>
        <Input
          label={"Email"}
          placeholder={"Enter your email address"}
          value={email}
          onChangeText={setEmail}
          secureTextEntry={false}
        />
        <Input
          label={"Password"}
          placeholder={"Enter your password"}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />
        <Input
          label={"Confirm Password"}
          placeholder={"Confirm your password"}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
        />
        <View style={styles.buttonsContainer}>
          <Button
            title={"Create your account"}
            disabled={loading}
            onPress={() => {}}
            type="primary"
          />
          <Button
            title={"Cancel"}
            disabled={loading}
            onPress={() => router.replace("/")}
            type="secondary"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 20,
    gap: 16,
  },
  nameInputsContainer: {
    flexDirection: "row",
    gap: 10,
  },
  buttonsContainer: {
    marginTop: 16,
    gap: 10,
  },
});
