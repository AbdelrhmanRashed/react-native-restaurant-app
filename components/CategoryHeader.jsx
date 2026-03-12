import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CategoryHeader = ({ title, onPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Pressable style={styles.link} onPress={onPress}>
        <Text>See All</Text>
        <Ionicons name="chevron-forward" size={16} color="#A6AABE" />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  title: {
    fontSize: 18,
  },

  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});

export default CategoryHeader;
