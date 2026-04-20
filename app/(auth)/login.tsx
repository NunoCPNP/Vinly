import { TabScreenTransition } from "@/components/TabScreenTransition";
import { Login } from "@/modules/Login";

function LoginScreen() {
  return (
    <TabScreenTransition>
      <Login withGoBackButton={true} />
    </TabScreenTransition>
  );
}

export default LoginScreen;
