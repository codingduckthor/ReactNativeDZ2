import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ToDoScreen from "./screens/ToDoScreen";
import ProfileScreen from "./screens/ProfileScreen";
import AboutScreen from "./screens/AboutScreen";
import { enableScreens } from "react-native-screens";
enableScreens();

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === "ToDo") iconName = "list";
            else if (route.name === "Профиль") iconName = "person";
            else if (route.name === "О проекте")
              iconName = "information-circle";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="ToDo" component={ToDoScreen} />
        <Tab.Screen name="Профиль" component={ProfileScreen} />
        <Tab.Screen name="О проекте" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
