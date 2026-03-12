import { View, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SearchInput = ({ value, onChangeText, placeholder }) => {
  return (
    <View className="flex-row items-center bg-gray-100 px-3 py-2.5 rounded-xl my-4 ">
      <Ionicons name="search" size={20} color="#9CA3AF" />

      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className="flex-1 mx-2 text-base"
      />

      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText("")}>
          <Ionicons name="close-circle" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchInput;
