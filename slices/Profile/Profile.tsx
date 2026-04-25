import { useAuth } from "@/hooks/useAuth";
import { StyleSheet, Text, View } from "react-native";
import { ProfileItem, ProfileTitle, Separator } from "./components";
import { ProfileProps } from "./Profile.types";

export function Profile({ user }: ProfileProps) {
  const { signOut } = useAuth();

  return (
    <View style={styles.container}>
      <Text>{JSON.stringify(user, null, 2)}</Text>
      <Separator />
      <ProfileTitle title="Session" />
      <ProfileItem title="Logout" icon="log-out" action={signOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
