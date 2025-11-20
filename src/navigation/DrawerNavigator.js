import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { AboutNavigator, ContactNavigator, MainStackNavigator, ProfileNavigator } from "./StackNavigation";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Tab from "../data/screen.json"

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
    return(
        <Drawer.Navigator
            screenOptions={{
                drawerActiveTintColor: "black",
            }}>
            <Drawer.Screen 
                name="Home" 
                component={MainStackNavigator}
                options={{
                    drawerIcon: ({focused, color, size}) => {
                        <MaterialCommunityIcons 
                            name={focused ? "home" : "home-outline"} 
                            size={22}
                            color={color}
                        />
                    },
                }} 
            />
            <Drawer.Screen name="About" 
                component={AboutNavigator} 
                options={{
                    drawerIcon: ({focused, color, size}) => {
                        <MaterialCommunityIcons 
                            name={focused ? "about" : "home-outline"} 
                            size={22}
                            color={color}
                        />
                    },
                }} 
            />
            <Drawer.Screen name="Contact" 
                component={ContactNavigator}
                options={{
                    drawerIcon: ({focused, color, size}) => {
                        <MaterialCommunityIcons 
                            name={focused ? "contact" : "home-outline"} 
                            size={22}
                            color={color}
                        />
                    },
                }} 
            />
            <Drawer.Screen name="Profile" 
                component={ProfileNavigator}
                options={{
                    drawerIcon: ({focused, color, size}) => {
                        <MaterialCommunityIcons 
                            name={focused ? "profile" : "home-outline"} 
                            size={22}
                            color={color}
                        />
                    },
                }} 
            />  

        </Drawer.Navigator>
    );
};

export default DrawerNavigator;