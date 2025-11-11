import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Home = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text>Welcome to Home</Text>
            <Button title="Go to About Screen"
                        onPress={() => navigation.navigate("Home.js")}/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        
    }
})

export default Home