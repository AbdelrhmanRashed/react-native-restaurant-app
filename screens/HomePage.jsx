import { ScrollView, StatusBar, Text, View } from "react-native";
import Header from "../ui/Header";
import CategoryHeader from "../components/CategoryHeader";
import Categories from "../ui/Categories";
import Restaurants from "../ui/Restaurants";
import SearchInput from "../components/SearchInput";
import { useState } from "react";

const HomePage = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <ScrollView className="bg-white px-5 py-5">
      <StatusBar barStyle={"dark-content"} backgroundColor={"white"} />
      <Header />
      <View className="flex-row items-center gap-1 mt-5">
        <Text className="text-[#181C2E]">Hey Halal,</Text>
        <Text className="text-[#181C2E] font-bold">Good Afternoon!</Text>
      </View>
      <SearchInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={"Search dishes, restaurants"}
      />
      <CategoryHeader
        title="All Categories"
        onPress={() => navigation.navigate("Meals")}
      />
      <Categories />
      <CategoryHeader title="Open Restaurants" />
      <Restaurants />
    </ScrollView>
  );
};

export default HomePage;
