import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getMealDetails } from "services/mealsApi";
import { Ionicons } from "@expo/vector-icons";
import AddToCartBtn from "components/AddToCartBtn";
const MealDetails = ({ route }) => {
  const [loading, setLoading] = useState(false);
  const [mealDetails, setMealDetails] = useState({});

  const { mealId } = route.params;

  console.log(mealId);

  useEffect(() => {
    const fetchMealDetails = async () => {
      try {
        setLoading(true);
        const mealDetails = await getMealDetails(mealId);
        setMealDetails(mealDetails);
      } catch (error) {
        console.error("Error fetching meal details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMealDetails();
  }, [mealId]);

  if (loading) return <ActivityIndicator size={50} />;

  return (
    <ScrollView className="bg-white px-5 py-5 flex-1">
      <View className=" my-10 flex-1">
        <View className="bg-[#FFBD73] h-52 rounded-3xl relative items-center justify-center overflow-visible">
          <Image
            source={{ uri: mealDetails.strMealThumb }}
            className="absolute -top-12 w-52 h-52 z-10 rounded-3xl"
            resizeMode="contain"
          />

          <TouchableOpacity className="absolute bottom-4 right-4 bg-white/30 p-2 rounded-full ">
            <Ionicons name="heart-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View className="mt-6 px-2">
          <View className="flex-row items-center border border-gray-100 self-start px-3 py-3 rounded-full mb-3">
            <Ionicons name="restaurant" color="#FF7622" size={17} />
            <Text className="text-sm font-medium text-gray-700 ml-2">
              {mealDetails.strCategory}
            </Text>
          </View>

          <Text className="text-xl font-bold text-slate-900 mb-1">
            {mealDetails.strMeal}
          </Text>
          <Text className="text-gray-500 text-sm leading-5 mb-4">
            {mealDetails.strInstructions?.slice(0, 200)}...
          </Text>

          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Ionicons name="star-outline" size={16} color="#FF7622" />
              <Text className="ml-1 font-bold text-slate-800">4.7</Text>
            </View>

            <View className="flex-row items-center">
              <Ionicons name="car-outline" size={18} color="#FF7622" />
              <Text className="ml-1 text-gray-600">Free</Text>
            </View>

            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={18} color="#FF7622" />
              <Text className="ml-1 text-gray-600">20 min</Text>
            </View>
          </View>
          <View className="flex-row items-center mt-4 gap-2">
            <Text className="uppercase font-bold  tracking my-2">Price :</Text>
            <Text className="text-[#FF7622] font-bold text-lg">$</Text>
            <Text className=" font-black text-[#181C2E]">
              {mealId.slice(-2)}.99
            </Text>
          </View>
        </View>
        <AddToCartBtn meal={mealDetails} />
      </View>
    </ScrollView>
  );
};

export default MealDetails;
