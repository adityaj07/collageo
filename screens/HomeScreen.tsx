import DesignOptionItem from "@/components/home/DesignOptionItem";
import GridItem from "@/components/home/GridItem";
import TemplateCardSection from "@/components/home/TemplateCardSection";
import TopNavIcon from "@/components/home/TopNavIcon";
import { TopNavIcons } from "@/constants/data";
import {
  BIRTHDAY_TEMPLATES,
  DESIGN_OPTIONS,
  GRID_LAYOUTS,
  TEMPLATES,
} from "@/constants/layouts";
import { DesignOption, GridLayout, Template } from "@/types";
import { HomStackParamList } from "@/types/navigation";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type NavProp = NativeStackNavigationProp<HomStackParamList, "HomeMain">;

const HomeScreen = () => {
  const navigation = useNavigation<NavProp>();

  const handleGridSelect = (grid: GridLayout) => {
    navigation.navigate("Collage", {
      selectedGrid: grid,
    });
  };

  const handleDesignOptionSelect = (item: DesignOption) => {};

  const handleTemplateSection = (item: Template) => {};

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
        {/* Top navigation Icons ends here */}

        {/* Design options */}
        <View style={styles.section}>
          <FlatList
            data={DESIGN_OPTIONS}
            horizontal
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => (
              <DesignOptionItem
                item={item}
                onPress={() => handleDesignOptionSelect(item)}
              />
            )}
          ></FlatList>
        </View>
        {/* Design options ends here */}

        {/* Grid view */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Grid</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={GRID_LAYOUTS}
            renderItem={({ item }) => (
              <GridItem item={item} onPress={() => handleGridSelect(item)} />
            )}
            contentContainerStyle={styles.listContainer}
          />
        </View>
        {/* Grid view ends here*/}

        {/* Spring story section  */}
        {/* <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Spring Story</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
            data={TEMPLATES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TemplateItem
                item={item}
                onPress={() => handleTemplateSelect(item)}
              />
            )}
          />
        </View> */}
        <TemplateCardSection
          sectionName={"Spring story"}
          templateData={TEMPLATES}
          onPress={handleTemplateSection}
        />
        {/* Spring story section ends here  */}

        {/* Birthday card section  */}
        <TemplateCardSection
          sectionName={"Happy Birthday Card"}
          templateData={BIRTHDAY_TEMPLATES}
          onPress={handleTemplateSection}
        />
        {/* Birthday card section ends*/}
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
  section: {
    marginVertical: 20,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: 600,
    color: "#FF5A5F",
  },
});
