import { useAuth } from "@/hooks/useAuth";
import { Redirect } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

function AddNewItemScreen() {
  const { user } = useAuth();

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View style={styles.container}>
      <Text>Add new item</Text>
    </View>
  );
}

export default AddNewItemScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
