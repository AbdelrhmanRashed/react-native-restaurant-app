import AsyncStorage from "@react-native-async-storage/async-storage";

export const addToCart = async (meal) => {
  try {
    const existingCart = await AsyncStorage.getItem("cartItems");
    const cart = existingCart ? JSON.parse(existingCart) : [];

    const existingItem = cart.find((item) => item.idMeal === meal.idMeal);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...meal,
        quantity: 1,
      });
    }

    await AsyncStorage.setItem("cartItems", JSON.stringify(cart));

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const getCartItems = async () => {
  try {
    const cart = await AsyncStorage.getItem("cartItems");
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const deleteCartItem = async (idMeal) => {
  try {
    const existingCart = await AsyncStorage.getItem("cartItems");
    const cart = existingCart ? JSON.parse(existingCart) : [];

    const updatedCart = cart.filter((item) => item.idMeal !== idMeal);

    await AsyncStorage.setItem("cartItems", JSON.stringify(updatedCart));

    return updatedCart;
  } catch (error) {
    console.error(error);
    return [];
  }
};
