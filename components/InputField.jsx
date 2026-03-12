import { View, Text, TextInput } from "react-native";

const InputField = ({ label, placeholder }) => {
  return (
    <View className="mb-5">
      <Text className="text-gray-500 text-sm font-semibold mb-2 tracking-wider">
        {label}
      </Text>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        className="bg-[#F0F5FA] p-4 rounded-xl text-gray-700"
      />
    </View>
  );
};

export default InputField;
