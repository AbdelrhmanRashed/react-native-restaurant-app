import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabsNavigator from "./TabsNavigator";
import MealDetails from "screens/MealDetails";
import FirstOnBoarding from "screens/boarding/FirstOnBoarding";
import SecondOnBoarding from "screens/boarding/SecondOnBoarding";
import ThirdOnBoarding from "screens/boarding/ThirdOnBoarding";

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FirstOnBoarding" component={FirstOnBoarding} />
      <Stack.Screen name="SecondOnBoarding" component={SecondOnBoarding} />
      <Stack.Screen name="ThirdOnBoarding" component={ThirdOnBoarding} />
      <Stack.Screen name="Tabs" component={TabsNavigator} />
      <Stack.Screen
        name="MealDetails"
        component={MealDetails}
        options={{
          headerShown: true,
          headerTitle: "Details",
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
