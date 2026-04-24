import { TabScreenTransition } from "@/components/TabScreenTransition";
import { Register } from "@/slices";

function RegisterScreen() {
  return (
    <TabScreenTransition>
      <Register />
    </TabScreenTransition>
  );
}

export default RegisterScreen;
