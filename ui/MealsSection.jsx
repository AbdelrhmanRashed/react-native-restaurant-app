import MealItem from "components/MealItem";

import { ActivityIndicator, FlatList } from "react-native";

const MealsSection = ({
  meals,
  loading,
  refreshing,
  handleRefresh,
  navigation,
}) => {
  if (loading) {
    return <ActivityIndicator size={50} />;
  }

  return (
    <FlatList
      data={meals}
      renderItem={({ item }) => (
        <MealItem
          meal={item}
          onPress={() =>
            navigation.navigate("MealDetails", { mealId: item.idMeal })
          }
        />
      )}
      keyExtractor={(item) => item.idMeal}
      numColumns={2}
      contentContainerStyle={{ padding: 16 }}
      columnWrapperStyle={{
        justifyContent: "space-between",
        marginBottom: 16,
      }}
      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  );
};

export default MealsSection;
