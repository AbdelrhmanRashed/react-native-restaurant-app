import axios from "axios";

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

export const getMeals = async () => {
  try {
    const res = await axiosInstance.get("search.php?f=c");
    if (res.status !== 200) {
      throw new Error(`Failed to fetch meals: ${res.status}`);
    }
    const data = await res.data;
    return data.meals || [];
  } catch (error) {
    console.error("Error fetching meals:", error);
  }
};

export const getMealDetails = async (mealId) => {
  try {
    const res = await axiosInstance.get(`lookup.php?i=${mealId}`);
    if (res.status !== 200) {
      throw new Error(`Failed to fetch meal details: ${res.status}`);
    }
    const data = await res.data;
    return data.meals[0];
  } catch (error) {
    console.error("Error fetching meal details:", error);
  }
};
