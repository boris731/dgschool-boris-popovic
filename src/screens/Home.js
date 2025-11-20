import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Swiper from "react-native-swiper";
import Icon from "../components/icon";

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.sliderContainer}>
        <Swiper
          autoplay={true}
          activeDotColor="rgba(34, 212, 255, 1)"
          autoplayTimeout={5}
        >
          <View style={styles.item}>
            <Image
              style={styles.imgItem}
              source={require("../../assets/bird.jpg")}
              resizeMode="cover"
            />
          </View>
          <View style={styles.item}>
            <Image
              style={styles.imgItem}
              source={require("../../assets/bird2.jpg")}
              resizeMode="cover"
            />
          </View>
          <View style={styles.item}>
            <Image
              style={styles.imgItem}
              source={require("../../assets/cat.jpg")}
              resizeMode="cover"
            />
          </View>
          <View style={styles.item}>
            <Image
              style={styles.imgItem}
              source={require("../../assets/owl.jpg")}
              resizeMode="cover"
            />
          </View>
        </Swiper>
      </View>
      <View style={styles.iconsContainer}>
        <Icon name="cellphone" iconText="Iphone" color="blue" size="37"></Icon>
        <Icon name="android" iconText="Samsung" color="blue" size="37"></Icon>
        <Icon name="laptop" iconText="Laptop" color="blue" size="37"></Icon>
      </View>
      <View style={styles.iconsContainer}>
        <Icon name="tablet" iconText="Tablet" color="blue" size="37"></Icon>
        <Icon name="mouse" iconText="Mouse" color="blue" size="37"></Icon>
        <Icon name="keyboard-outline" iconText="Keyboard" color="blue" size="37"></Icon>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  iconsContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
  },

  sliderContainer: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    borderRadius: 8,
  },

  imgItem: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },

  item: {
    flex: 1,
    justifyContent: "center",
  },
});

export default Home; 