import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";

const RestaurantItem = ({
  imageSource,
  restTitle,
  restDetails,
  rate,
  shippingCost,
  time,
}) => {
  return (
    <View style={styles.container}>
      <Image
        source={imageSource}
        style={{ width: "100%", height: 200, borderRadius: 10 }}
      />
      <View style={{ gap: 5 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#181C2E" }}>
          {restTitle}
        </Text>
        <Text style={{ fontSize: 14, color: "#B5B9C9" }}>{restDetails}</Text>
      </View>
      <View style={styles.metadata}>
        <View style={[styles.metadata, { gap: 5 }]}>
          <Ionicons name="star-outline" size={24} color="#FF7622" />
          <Text>{rate}</Text>
        </View>
        <View style={[styles.metadata, { gap: 5 }]}>
          <Ionicons name="car-outline" size={24} color="#FF7622" />
          <Text>{shippingCost}</Text>
        </View>
        <View style={[styles.metadata, { gap: 5 }]}>
          <Ionicons name="time-outline" size={24} color="#FF7622" />
          <Text>{time}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 15,
  },
  metadata: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
});

export default RestaurantItem;
