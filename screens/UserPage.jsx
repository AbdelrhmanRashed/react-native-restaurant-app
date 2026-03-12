import { Text, View } from "react-native";

import InputField from "components/InputField";
import ProfileImage from "components/ProfileImage";

const UserPage = () => {
  return (
    <View className="flex-1 items-stretch  bg-white px-5 py-5">
      <Text className="text-2xl font-bold mb-12 text-orange-500">
        Edit Profile
      </Text>
      <ProfileImage />
      <View className="p-5">
        <InputField label="FULL NAME" placeholder="Vishal Khadok" />
        <InputField label="EMAIL" placeholder="hello@halallab.co" />
        <InputField label="PHONE NUMBER" placeholder="408-841-0926" />
      </View>
    </View>
  );
};

export default UserPage;
