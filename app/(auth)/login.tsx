import { TabScreenTransition } from "@/components/TabScreenTransition";
import { Login } from "@/slices";

function LoginScreen() {
  return (
    <TabScreenTransition>
      <Login withGoCancelButton={true} />
    </TabScreenTransition>
  );
}

export default LoginScreen;
