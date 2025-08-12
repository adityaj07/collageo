import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TopNavIcon = ({
  name,
  label,
}: {
  name: keyof typeof Ionicons.glyphMap;
  label: string;
}) => {
  return (
    <TouchableOpacity style={styles.topNavItem}>
      <View style={styles.topNavIconContainer}>
        <Ionicons name={name} size={24} color="#fff" />
      </View>
      <Text style={styles.topNavLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

export default TopNavIcon;

const styles = StyleSheet.create({
  topNavItem: {
    alignItems: "center",
  },
  topNavIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FF5A5F",
    justifyContent: "center",
    alignItems: "center",
  },
  topNavLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#333",
    fontWeight: 500,
  },
});
