import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CategoryItem = ({ iconImg, categoryName, active = false }) => {
  return (
    <TouchableOpacity
      style={[styles.category, active && { backgroundColor: "#FFD27C" }]}
    >
      <View style={styles.icon}>
        <Image source={iconImg} style={styles.image} />
      </View>
      <Text style={{ color: "#181C2E", fontWeight: "bold" }}>
        {categoryName}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  category: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    gap: 10,
    paddingHorizontal: 10,
    paddingRight: 20,
    paddingVertical: 7,
    borderRadius: 30,
    marginRight: 15,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: "#e5ddc74b",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
});

export default CategoryItem;
