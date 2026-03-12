import { Alert, Text, TouchableOpacity } from "react-native";
import { addToCart } from "services/cartStorage";

const AddToCartBtn = ({ variant = "button", meal }) => {
  const handleAdd = async () => {
    const success = await addToCart(meal);

    if (success) {
      Alert.alert("Success", "Item added to cart 🛒", [{ text: "OK" }]);
    } else {
      Alert.alert("Error", "Something went wrong", [{ text: "OK" }]);
    }
  };

  if (variant === "icon")
    return (
      <TouchableOpacity
        className="bg-orange-500 w-8 h-8 rounded-full items-center justify-center"
        onPress={handleAdd}
      >
        <Text className="text-white text-lg font-bold">+</Text>
      </TouchableOpacity>
    );

  if (variant === "button")
    return (
      <TouchableOpacity
        className="bg-[#FF7622] py-4 rounded-2xl mt-6"
        onPress={handleAdd}
      >
        <Text className="text-white font-bold text-center uppercase tracking-wider">
          Add to Cart
        </Text>
      </TouchableOpacity>
    );
};

export default AddToCartBtn;
