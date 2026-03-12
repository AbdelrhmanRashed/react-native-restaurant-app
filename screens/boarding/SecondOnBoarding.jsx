import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SecondOnBoarding = ({ navigation }) => {
  return (
    <View className="flex-1 bg-white justify-between px-6 py-12">
      <View className="items-center mt-10">
        <Image
          source={require("../../assets/2.png")}
          className="w-[260px] h-[260px]"
          resizeMode="contain"
        />
      </View>

      <View className="items-center px-4">
        <Text className="text-2xl font-bold text-gray-800 text-center">
          Order from chosen chef
        </Text>

        <Text className="text-gray-400 text-center mt-3 leading-5">
          Get all your loved foods in one once place, you just place the order
          we do the rest
        </Text>

        <View className="flex-row mt-6 gap-2">
          <Ionicons name="ellipse" size={8} color="#F4D6C3" />
          <Ionicons name="ellipse" size={8} color="#FF7622" />
          <Ionicons name="ellipse" size={8} color="#F4D6C3" />
        </View>
      </View>

      <View className="mb-6">
        <TouchableOpacity
          className="bg-[#FF7622] py-4 rounded-2xl items-center"
          onPress={() => navigation.navigate("ThirdOnBoarding")}
        >
          <Text className="text-white font-semibold text-lg tracking-wider">
            NEXT
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SecondOnBoarding;
