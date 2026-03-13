import { MenuView } from "@react-native-menu/menu";
import React from "react";
import { StyleSheet } from "react-native";
import RoundButton from "./RoundButton";

const Dropdown = () => {
  return (
    <MenuView
      actions={[
        {
          id: "statement",
          title: "Statement",
          image: "list.bullet.rectangle.fill",
          imageColor: "black",
        },
        {
          id: "converter",
          title: "Converter",
          image: "coloncurrencysign.arrow.circlepath",
          imageColor: "black",
        },
        {
          id: "background",
          title: "Background",
          image: "photo.fill",
          imageColor: "black",
        },
        {
          id: "add",
          title: "Add new account",
          image: "plus.rectangle.on.folder.fill",
          imageColor: "black",
        },
      ]}
      onPressAction={({ nativeEvent }) => {
        console.log(nativeEvent.event);
      }}
      themeVariant={"light"}
    >
      {/* 👇 THIS is what you tap */}
      <RoundButton text="More" icon={"ellipsis-horizontal"} />
    </MenuView>
  );
};

export default Dropdown;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  done: {
    textAlign: "center",
    padding: 12,
    fontSize: 16,
    fontWeight: "600",
  },
});
