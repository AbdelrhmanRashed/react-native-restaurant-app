import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ThirdOnBoarding = ({ navigation }) => {
  return (
    <View className="flex-1 bg-white justify-between px-6 py-12">
      <View className="items-center mt-10">
        <Image
          source={require("../../assets/3.png")}
          className="w-[260px] h-[260px]"
          resizeMode="contain"
        />
      </View>

      <View className="items-center px-4">
        <Text className="text-2xl font-bold text-gray-800 text-center">
          Free delivery offers
        </Text>

        <Text className="text-gray-400 text-center mt-3 leading-5">
          Get all your loved foods in one once place, you just place the order
          we do the rest
        </Text>

        <View className="flex-row mt-6 gap-2">
          <Ionicons name="ellipse" size={8} color="#F4D6C3" />
          <Ionicons name="ellipse" size={8} color="#F4D6C3" />
          <Ionicons name="ellipse" size={8} color="#FF7622" />
        </View>
      </View>

      <View className="mb-6">
        <TouchableOpacity
          className="bg-[#FF7622] py-4 rounded-2xl items-center"
          onPress={() => navigation.navigate("Tabs")}
        >
          <Text className="text-white font-semibold text-lg tracking-wider">
            GET STARTED
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ThirdOnBoarding;
