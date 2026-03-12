import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomePage from "screens/HomePage";
import MealsPage from "screens/MealsPage";
import UserPage from "screens/UserPage";
import CartPage from "screens/CartPage";

const Tab = createBottomTabNavigator();
const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#FF7622",
        tabBarInactiveTintColor: "#B5B9C9",
        tabBarStyle: {
          paddingTop: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        component={HomePage}
      />
      <Tab.Screen
        name="Meals"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "restaurant" : "restaurant-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        component={MealsPage}
      />
      <Tab.Screen
        name="Cart"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "cart" : "cart-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        component={CartPage}
      />
      <Tab.Screen
        name="User"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        component={UserPage}
      />
    </Tab.Navigator>
  );
};

export default TabsNavigator;
