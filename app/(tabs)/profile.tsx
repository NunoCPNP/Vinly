import { TabScreenTransition } from "@/components/TabScreenTransition";
import { useAuth } from "@/hooks/useAuth";
import { Profile } from "@/slices";
import { Redirect } from "expo-router";

function ProfileScreen() {
  const { user } = useAuth();

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <TabScreenTransition>
      <Profile user={user} />
    </TabScreenTransition>
  );
}

export default ProfileScreen;
