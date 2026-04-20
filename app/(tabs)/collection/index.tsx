import { useAuth } from "@/hooks/useAuth";
import { Redirect } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

function MyCollectionScreen() {
  const { user } = useAuth();

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View style={styles.container}>
      <Text>My collection</Text>
    </View>
  );
}

export default MyCollectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
