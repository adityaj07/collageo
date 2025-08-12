import TopNavIcon from "@/components/home/TopNavIcon";
import { TopNavIcons } from "@/constants/data";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Top Nav */}
        <View style={styles.topNav}>
          <TouchableOpacity style={styles.settingsIcon}>
            <Ionicons name={"settings-outline"} size={24} color={"#000"} />
          </TouchableOpacity>
          <View style={styles.searchContainer}>
            <Ionicons
              name={"search-outline"}
              size={20}
              color={"#888"}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Birthday, Sale,..."
            />
          </View>
          <TouchableOpacity style={styles.shopIcon}>
            <Ionicons name={"storefront-outline"} size={24} color={"#000"} />
          </TouchableOpacity>
        </View>
        {/* Top Nav ends here */}

        {/* Top navigation Icons */}
        <View style={styles.topNavIcons}>
          {TopNavIcons.map((icon) => (
            <TopNavIcon key={icon.id} name={icon.name} label={icon.label} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  topNav: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  settingsIcon: {
    marginRight: 8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 10,
  },
  shopIcon: {
    marginLeft: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: "#333",
  },
  topNavIcons: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
});
