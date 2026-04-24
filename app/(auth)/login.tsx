import { TabScreenTransition } from "@/components/TabScreenTransition";
import { Login } from "@/slices";

function LoginScreen() {
  return (
    <TabScreenTransition>
      <Login withGoBackButton={true} />
    </TabScreenTransition>
  );
}

export default LoginScreen;
