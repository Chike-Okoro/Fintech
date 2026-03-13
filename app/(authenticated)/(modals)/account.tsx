import Colors from "@/constants/Colors";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { getAppIcon, setAppIcon } from "expo-dynamic-app-icon";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const ICONS = [
  {
    name: "Default",
    icon: require("@/assets/images/icon.png"),
  },
  {
    name: "Dark",
    icon: require("@/assets/images/icon-dark.png"),
  },
  {
    name: "Vivid",
    icon: require("@/assets/images/icon-vivid.png"),
  },
];

const AccountScreen = () => {
  const { user } = useUser();
  const { signOut } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName);
  const [lastName, setLastName] = useState(user?.lastName);
  const [edit, setEdit] = useState(false);
  const [activeIcon, setActiveIcon] = useState("Default");
  const router = useRouter();

  useEffect(() => {
    const loadCurrentIconPref = async () => {
      const icon = await getAppIcon();
      console.log("CURRENT ICON: ", icon);

      setActiveIcon(icon);
    };
    loadCurrentIconPref();
  }, []);

  const onCaptureImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (!result.canceled) {
      const base64 = `data:image/jpeg;base64,${result.assets[0].base64}`;
      user?.setProfileImage({
        file: base64,
      });
    }
  };
  const onSaveUser = async () => {
    try {
      await user?.update({ firstName: firstName, lastName: lastName });
      setEdit(false);
    } catch (error) {
      console.log(error);
    } finally {
      setEdit(false);
    }
  };
  const onLogout = async () => {
    await signOut();
    router.replace("/");
  };
  const onChangeAppIcon = async (icon: string) => {
    await setAppIcon(icon.toLowerCase());
    setActiveIcon(icon);
  };
  return (
    <BlurView intensity={80} style={styles.container} tint="dark">
      <View style={{ alignItems: "center" }}>
        <TouchableOpacity onPress={onCaptureImage} style={styles.captureBtn}>
          {user?.imageUrl && (
            <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
          )}
        </TouchableOpacity>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {!edit && (
            <View style={styles.editRow}>
              <Text style={{ color: "#fff", fontSize: 26 }}>
                {firstName} {lastName}
              </Text>
              <TouchableOpacity onPress={() => setEdit(true)}>
                <Ionicons
                  name={"ellipsis-horizontal"}
                  color={"#fff"}
                  size={26}
                />
              </TouchableOpacity>
            </View>
          )}

          {edit && (
            <View style={styles.editRow}>
              <TextInput
                value={firstName || ""}
                onChangeText={setFirstName}
                style={[styles.inputField]}
                placeholder="First Name"
                autoCorrect={false}
                autoComplete={"off"}
              />
              <TextInput
                value={lastName || ""}
                onChangeText={setLastName}
                style={[styles.inputField]}
                placeholder="Last Name"
                autoCorrect={false}
                autoComplete={"off"}
              />
              <TouchableOpacity onPress={onSaveUser}>
                <Ionicons name={"checkmark"} color={"#fff"} size={26} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={onLogout}>
          <Ionicons name={"log-out"} color={"#fff"} size={24} />
          <Text style={{ fontSize: 18, color: "#fff" }}>Log out</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Ionicons name={"person"} color={"#fff"} size={24} />
          <Text style={{ fontSize: 18, color: "#fff" }}>Account</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Ionicons name={"bulb"} color={"#fff"} size={24} />
          <Text style={{ fontSize: 18, color: "#fff" }}>Learn</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}>
          <Ionicons name={"megaphone"} color={"#fff"} size={24} />
          <Text style={{ fontSize: 18, color: "#fff", flex: 1 }}>Inbox</Text>
          <View
            style={{
              paddingHorizontal: 10,
              borderRadius: 10,
              backgroundColor: Colors.primary,
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 12 }}>14</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.actions}>
        {ICONS.map((icon) => (
          <TouchableOpacity
            key={icon.name}
            style={styles.btn}
            onPress={() => onChangeAppIcon(icon.name)}
          >
            <Image source={icon.icon} style={{ width: 24, height: 24 }} />
            <Text style={{ color: "#fff", fontSize: 18 }}>{icon.name}</Text>
            {activeIcon.toLowerCase() === icon.name.toLowerCase() && (
              <Ionicons name={"checkmark"} color={"#fff"} size={24} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </BlurView>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingTop: 100,
  },
  editRow: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  captureBtn: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.gray,
    justifyContent: "center",
    alignItems: "center",
  },
  inputField: {
    width: 140,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray,
    padding: 10,
    backgroundColor: "#fff",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.gray,
  },
  actions: {
    backgroundColor: "rgba(256,256,256,0.1)",
    borderRadius: 16,
    gap: 0,
    margin: 20,
  },
  btn: {
    padding: 14,
    flexDirection: "row",
    gap: 20,
  },
});
