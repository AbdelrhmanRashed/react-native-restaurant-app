import { ScrollView } from "react-native";
import CategoryItem from "../components/CategoryItem";

const Categories = () => {
  return (
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingVertical: 20,
        paddingHorizontal: 5,
      }}
    >
      <CategoryItem
        iconImg={require("../assets/all.png")}
        categoryName="All"
        active={true}
      />
      <CategoryItem
        iconImg={require("../assets/pizza.png")}
        categoryName="Pizza"
      />
      <CategoryItem
        iconImg={require("../assets/hotdog.png")}
        categoryName="Hot Dog"
      />
      <CategoryItem
        iconImg={require("../assets/burger.png")}
        categoryName="Burger"
      />
    </ScrollView>
  );
};

export default Categories;
