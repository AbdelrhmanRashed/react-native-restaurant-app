import { View } from "react-native";
import { useEffect, useState } from "react";
import { getMeals } from "services/mealsApi";
import MealsSection from "ui/MealsSection";
import SearchInput from "components/SearchInput";

const MealsPage = ({ navigation }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchMeals = async () => {
    try {
      setLoading(true);
      const mealsData = await getMeals();
      setMeals(mealsData);
    } catch (error) {
      console.error("Error fetching meals:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchMeals();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <View className="flex-1 w-full bg-white">
      <View className="mx-4">
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search meals..."
        />
      </View>
      <MealsSection
        meals={filteredMeals}
        loading={loading}
        refreshing={refreshing}
        handleRefresh={handleRefresh}
        navigation={navigation}
      />
    </View>
  );
};

export default MealsPage;
