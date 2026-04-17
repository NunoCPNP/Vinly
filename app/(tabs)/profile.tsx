import { TabScreenTransition } from "@/components/TabScreenTransition";
import { useAuth } from "@/hooks/useAuth";
import { AuthGate } from "@/modules/AuthGate";
import { StyleSheet, Text, View } from "react-native";

function ProfileScreen() {
  const { user } = useAuth();

  if (!user) return <AuthGate />;

  return (
    <TabScreenTransition>
      <View style={styles.container}>
        <Text>Profile Screen {JSON.stringify(user)}</Text>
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
