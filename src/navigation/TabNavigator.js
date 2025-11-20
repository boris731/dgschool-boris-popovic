import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MainStackNavigator, AboutNavigator } from "./StackNavigation";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBaractiveTintiColor: "white",
                tabBarinactiveTintColor: "lightgray",
                tabBarstyle: {
                    backgroundColor: "#384053"
                },
                tablabelStyle: {
                    fontSize: 12,
                },
                headerShown: false,
            }}
        >
            <Tab.Screen name="Home"
             component={MainStackNavigator}
             options={{
                tabBarLabel: "Home",
                tabBarIcon: ({color}) => (
                    <MaterialCommunityIcons name="home" size={26} color={color} />
                    )
                }} 
             />
            <Tab.Screen name="About" 
            component={AboutNavigator} 
            options={{
                tabBarLabel: "About",
                tabBarIcon: ({color}) => (
                    <MaterialCommunityIcons name="home" size={26} color={color} />
                )  
            }} 
        />
        </Tab.Navigator>
    )
}

export default BottomTabNavigator;