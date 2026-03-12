import { useFocusEffect } from "@react-navigation/native";
import CartItem from "components/CartItem";
import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { getCartItems, deleteCartItem } from "services/cartStorage";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const fetchCartItems = async () => {
        const items = await getCartItems();
        setCartItems(items);
      };

      fetchCartItems();
    }, []),
  );
  const handleDelete = async (idMeal) => {
    const updatedCart = await deleteCartItem(idMeal);
    setCartItems(updatedCart);
  };

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-2xl font-bold text-orange-500">Cart Items</Text>

        <Text className="text-gray-500">{cartItems.length} items</Text>
      </View>{" "}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <CartItem
            image={item.strMealThumb}
            title={item.strMeal}
            category={item.strCategory}
            price={item.idMeal.slice(-2)}
            quantity={item.quantity}
            onDelete={() => handleDelete(item.idMeal)}
          />
        )}
      />
    </View>
  );
};

export default CartPage;
