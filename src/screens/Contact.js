import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Contact = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text>Welcome to Contact</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",

    }
})

export default Contact