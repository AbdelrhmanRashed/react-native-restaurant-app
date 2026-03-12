import { StyleSheet, View } from "react-native";
import RestaurantItem from "../components/RestaurantItem";

const Restaurants = () => {
  return (
    <View style={styles.container}>
      <RestaurantItem
        imageSource={require("../assets/rest1.jpg")}
        restTitle="Rose Garden Restaurant"
        restDetails="Burger, Pizza, Sandwiches"
        rate="4.7"
        shippingCost="Free"
        time="20 min"
      />
      <RestaurantItem
        imageSource={require("../assets/rest2.jpg")}
        restTitle="Italian Bistro"
        restDetails="Pasta, Pizza, Salads"
        rate="4.5"
        shippingCost="5$"
        time="40 min"
      />
      <RestaurantItem
        imageSource={require("../assets/rest3.jpg")}
        restTitle="Chinese Restaurant"
        restDetails="Burger, Pizza, Sandwiches"
        rate="4.3"
        shippingCost="Free"
        time="60 min"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    gap: 20,
  },
});

export default Restaurants;
