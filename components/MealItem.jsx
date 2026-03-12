import { Image, Pressable, Text, View } from "react-native";
import AddToCartBtn from "./AddToCartBtn";

const MealItem = ({ meal, onPress }) => {
  return (
    <Pressable
      className="flex-1 max-w-[48%] bg-white  p-3 rounded-2xl shadow-md"
      onPress={onPress}
    >
      <View className=" items-center flex-1">
        <Image
          source={{ uri: meal.strMealThumb }}
          width={100}
          height={100}
          className="rounded-2xl"
        />

        <Text className="font-bold text-base mt-2 text-center">
          {meal.strMeal}
        </Text>

        <Text className="text-gray-400 text-sm mt-1">{meal.strCategory}</Text>

        <View className="flex-row items-center justify-between w-full mt-auto pt-3">
          <Text className="font-bold text-lg">${meal.idMeal.slice(-2)}</Text>
          <AddToCartBtn variant="icon" meal={meal} />
        </View>
      </View>
    </Pressable>
  );
};

export default MealItem;
