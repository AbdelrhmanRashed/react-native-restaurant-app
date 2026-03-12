import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CartItem = ({ image, title, price, quantity, category, onDelete }) => {
  return (
    <View className="flex-row items-center bg-white p-4 rounded-2xl shadow-sm mb-4">
      <View className="bg-gray-100 p-3 rounded-2xl mr-4">
        <Image
          source={{ uri: image }}
          className="w-20 h-20"
          resizeMode="contain"
        />
      </View>

      <View className="flex-1">
        <Text className="text-lg font-semibold text-gray-800">{title}</Text>

        <Text className="text-gray-400 mt-1">{category}</Text>

        <Text className="text-lg font-bold mt-2">${price}</Text>

        <Text className="text-gray-500 mt-1">Qty: {quantity}</Text>
      </View>

      <TouchableOpacity
        onPress={onDelete}
        className="bg-red-100 w-10 h-10 rounded-full items-center justify-center"
      >
        <Ionicons name="trash-outline" size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
};

export default CartItem;
