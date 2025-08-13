import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { DesignOption } from "@/types";
import { Ionicons } from "@expo/vector-icons";

const DesignOptionItem = ({
  item,
  onPress,
}: {
  item: DesignOption;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity style={styles.designOptionItems}>
      <Ionicons name={item.icon} size={24} color={"#888"} />
      <Text style={styles.designOptionLabel}>{item?.name}</Text>
    </TouchableOpacity>
  );
};

export default DesignOptionItem;

const styles = StyleSheet.create({
  designOptionItems: {
    alignItems: "center",
    marginRight: 20,
  },
  designOptionLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#666",
  },
});
