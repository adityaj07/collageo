import { Template } from "@/types";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import TemplateItem from "./TemplateItem";

const TemplateCardSection = ({
  sectionName,
  onPress,
  templateData,
}: {
  sectionName: string;
  onPress: (item: Template) => void;
  templateData: Template[];
}) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{sectionName}</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        data={templateData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TemplateItem item={item} onPress={() => onPress(item)} />
        )}
      />
    </View>
  );
};

export default TemplateCardSection;

const styles = StyleSheet.create({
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
