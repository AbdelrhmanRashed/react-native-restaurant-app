import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Header = () => {
  return (
    <View style={styles.mainHeader}>
      <View style={[styles.header, { gap: 15 }]}>
        <TouchableOpacity
          onPress={() => console.log("Pressed!")}
          style={[styles.button, { backgroundColor: "#ECF0F4" }]}
        >
          <Ionicons name="menu" size={24} color="#000" />
        </TouchableOpacity>
        <View>
          <Text style={styles.heading}>Deliver to</Text>
          <Text style={styles.muted}>
            Halal lab office <Text style={{ color: "#000" }}>▼</Text>
          </Text>
        </View>
      </View>
      <View style={styles.cartContainer}>
        <TouchableOpacity
          onPress={() => console.log("Pressed!")}
          style={[styles.button, { backgroundColor: "#181C2E" }]}
        >
          <Ionicons name="cart-outline" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>2</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainHeader: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  header: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
  },
  cartContainer: {
    position: "relative",
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.6,
    textTransform: "uppercase",
    color: "#FD8044",
  },
  muted: {
    color: "#A9A9A9",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF7622",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
});

export default Header;
