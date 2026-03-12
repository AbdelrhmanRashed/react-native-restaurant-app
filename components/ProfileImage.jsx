import { Image, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

const ProfileImage = () => {
  const [profileImage, setProfileImage] = useState(null);
  const changeProfileImage = async () => {
    const gallery = await ImagePicker.launchImageLibraryAsync();

    setProfileImage(gallery.assets[0].uri);
  };

  return (
    <View className="border-solid border-4 border-[#FF7622] p-0 rounded-full relative mx-auto mb-5">
      <Image
        source={
          profileImage ? { uri: profileImage } : require("../assets/2.png")
        }
        className="size-36 rounded-full"
      />
      <Pressable
        className="absolute bottom-0 right-0 bg-[#FF7622] p-2 rounded-full"
        onPress={changeProfileImage}
      >
        <Ionicons name="camera-outline" size={20} color="#fff" />
      </Pressable>
    </View>
  );
};

export default ProfileImage;
