import { TabScreenTransition } from "@/components/TabScreenTransition";
import { useAuth } from "@/hooks/useAuth";
import { Login } from "@/modules/Login";
import { Button, StyleSheet, Text, View } from "react-native";

function ProfileScreen() {
  const { user, signOut } = useAuth();

  if (!user)
    return (
      <TabScreenTransition>
        <Login />
      </TabScreenTransition>
    );

  return (
    <TabScreenTransition>
      <View style={styles.container}>
        <Text>Profile Screen {JSON.stringify(user)}</Text>
        <Button title="Sign Out" onPress={signOut} />
      </View>
    </TabScreenTransition>
  );
}

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
