import { ASPECT_RATIOS, AspectRatioT } from "@/constants/data";
import { GridLayout } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import React, { useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { captureRef } from "react-native-view-shot";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CANVAS_SIZE = SCREEN_WIDTH * 0.8;

const CollageScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedGrid } = route?.params as { selectedGrid: GridLayout };

  const totalContainers = selectedGrid.layout
    .flat()
    .filter((v, i, a) => a.indexOf(v) === i).length;

  const layoutRef = useRef<View>(null);

  const [images, setImages] = useState<(string | null)[]>(
    Array(totalContainers).fill(null)
  );
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedRatio, setSelectedRatio] = useState<number | null>(null);
  const [selectedContainerIndex, setSelectedContainerIndex] = useState<
    number | null
  >(null);
  const [cropPosition, setCropPosition] = useState({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  });
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const pickImage = async (containerIndex: number) => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Denied",
        "Permission to access gallery is required."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setPreviewImage(result.assets[0].uri);
      setSelectedContainerIndex(containerIndex);
      setModalVisible(true);
    }
  };

  const createPanResponder = (edge: "top" | "bottom" | "left" | "right") =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        setCropPosition((prev) => {
          const maxCrop =
            edge === "top" || edge === "bottom"
              ? (SCREEN_HEIGHT * 0.7 - 150) * 0.4
              : (SCREEN_WIDTH - 80) * 0.4;

          const minCrop = 0;
          let newValue =
            prev[edge] +
            (edge === "top" || edge === "left"
              ? -gestureState.dy
              : gestureState.dy);

          if (edge === "left" || edge === "right") {
            newValue =
              prev[edge] +
              (edge === "left" ? -gestureState.dx : gestureState.dx);
          }
          newValue = Math.max(minCrop, Math.min(newValue, maxCrop));

          if (
            edge === "top" &&
            prev.bottom + newValue > (SCREEN_HEIGHT * 0.7 - 150) * 0.8 - 50
          )
            return prev;
          if (
            edge === "bottom" &&
            prev.top + newValue > (SCREEN_HEIGHT * 0.7 - 150) * 0.8 - 50
          )
            return prev;
          if (edge === "left" && prev.right + newValue > SCREEN_WIDTH - 80 - 50)
            return prev;
          if (edge === "right" && prev.left + newValue > SCREEN_WIDTH - 80 - 50)
            return prev;
          return { ...prev, [edge]: newValue };
        });
      },
    });

  const topPanResponder = createPanResponder("top");
  const bottomPanResponder = createPanResponder("bottom");
  const leftPanResponder = createPanResponder("left");
  const rightPanResponder = createPanResponder("right");

  const renderLayout = () => {
    // Create proper mapping for container IDs to array indices
    const uniqueContainerIds = [...new Set(selectedGrid.layout.flat())].sort();
    const containerIdToIndex: Record<number, number> = {};
    uniqueContainerIds.forEach((id, idx) => {
      containerIdToIndex[id] = idx;
    });

    const layoutStyle = {
      ...styles.layoutContainer,
      ...(isDownloading && styles.noBorder),
    };

    const getCellContent = (containerIndex: number, extraStyle = {}) =>
      images[containerIndex] ? (
        <Image
          source={{ uri: images[containerIndex] }}
          style={[
            styles.image,
            extraStyle,
            isDownloading && { borderWidth: 0 },
          ]}
        />
      ) : (
        <Ionicons name="add" size={40} color="#888" />
      );

    switch (selectedGrid.shape) {
      case "heart":
        return (
          <View style={layoutStyle} ref={layoutRef} collapsable={false}>
            <TouchableOpacity
              style={[styles.heartShape, isDownloading && styles.noBorder]}
              onPress={() => pickImage(0)}
            >
              {getCellContent(0, styles.heartShape)}
            </TouchableOpacity>
          </View>
        );

      case "circle":
        return (
          <View
            style={[
              layoutStyle,
              { flexDirection: "row", justifyContent: "center" },
            ]}
            ref={layoutRef}
            collapsable={false}
          >
            {selectedGrid.layout[0].map((cell, j) => {
              const idx = containerIdToIndex[cell];
              return (
                <TouchableOpacity
                  key={`circle-${j}`}
                  onPress={() => pickImage(idx)}
                  style={[
                    styles.circleShape,
                    isDownloading && styles.noBorder,
                    { marginHorizontal: 8 },
                  ]}
                >
                  {getCellContent(idx, styles.circleShape)}
                </TouchableOpacity>
              );
            })}
          </View>
        );

      case "clover":
        return (
          <View style={layoutStyle} ref={layoutRef} collapsable={false}>
            <TouchableOpacity
              style={[styles.cloverShape, isDownloading && styles.noBorder]}
              onPress={() => pickImage(0)}
            >
              {getCellContent(0, styles.cloverShape)}
            </TouchableOpacity>
          </View>
        );

      case "hexagon":
        return (
          <View
            style={[
              layoutStyle,
              { flexDirection: "row", justifyContent: "center" },
            ]}
            ref={layoutRef}
            collapsable={false}
          >
            {selectedGrid.layout[0].map((cell, j) => {
              const idx = containerIdToIndex[cell];
              return (
                <TouchableOpacity
                  key={`hex-${j}`}
                  onPress={() => pickImage(idx)}
                  style={[
                    styles.hexagonShape,
                    isDownloading && styles.noBorder,
                    { marginHorizontal: 5 },
                  ]}
                >
                  {getCellContent(idx, styles.hexagonShape)}
                </TouchableOpacity>
              );
            })}
          </View>
        );

      default: // Rectangular grids
        return (
          <View
            style={[layoutStyle, { padding: 0 }]}
            ref={layoutRef}
            collapsable={false}
          >
            {selectedGrid.layout.map((row, i) => (
              <View key={`row-${i}`} style={styles.gridRow}>
                {row.map((cell, j) => {
                  const idx = containerIdToIndex[cell];
                  return (
                    <TouchableOpacity
                      key={`cell-${i}-${j}`}
                      onPress={() => pickImage(idx)}
                      style={[
                        styles.gridCell,
                        isDownloading && styles.noBorder,
                      ]}
                    >
                      {getCellContent(idx)}
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        );
    }
  };

  const renderAspectRatioItem = ({ item }: { item: AspectRatioT }) => (
    <TouchableOpacity
      style={[
        styles.ratioItem,
        selectedRatio === item.ratio &&
          item.ratio !== null &&
          styles.selectedRatioItem,
        item.name === "Free Crop" &&
          selectedRatio === null &&
          styles.selectedRatioItem,
      ]}
      onPress={() => {
        if (item?.name == "Free Crop") {
          setSelectedRatio(null);
        } else {
          setSelectedRatio(item.ratio);
          setCropPosition({ top: 0, bottom: 0, left: 0, right: 0 });
        }
      }}
    >
      <Ionicons
        name={item.icon}
        size={24}
        color={
          selectedRatio === item.ratio ||
          (item.name === "Free Crop" && selectedRatio === null)
            ? "#FF5A5F"
            : "#888"
        }
      />
      <Text
        style={[
          styles.ratioLabel,
          selectedRatio === item.ratio ||
          (item.name === "Free Crop" && selectedRatio === null)
            ? styles.selectedRatioLabel
            : {},
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const applyImage = () => {
    if (previewImage && selectedContainerIndex !== null) {
      const newImages = [...images];
      newImages[selectedContainerIndex] = previewImage;
      setImages(newImages);
      setModalVisible(false);
      setPreviewImage(null);
      setSelectedRatio(null);
      setCropPosition({ top: 0, bottom: 0, left: 0, right: 0 });
    }
  };

  const handleDownload = async () => {
    if (images.some((image) => image === null)) {
      Alert.alert(
        "Incomplete collage",
        "Please add images to all conatiners before downloading."
      );
      return;
    }

    const permissionResult = await MediaLibrary.requestPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Denied :(",
        "Permission to access media library is required to save the collage."
      );
      return;
    }

    try {
      setIsDownloading(true);
      await new Promise((resolve) => setTimeout(resolve, 100));

      if (!layoutRef.current) {
        throw new Error("Layout reference is not set.");
      }
      const uri = await captureRef(layoutRef, {
        format: "png",
        quality: 1,
      });
      await MediaLibrary.saveToLibraryAsync(uri);
      Alert.alert("Success", "Collage has been saved to your gallery.");
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name={"chevron-back"} size={24} color={"#000"} />
        </TouchableOpacity>

        <View style={styles.topBarActions}>
          <TouchableOpacity>
            <Ionicons name={"arrow-undo-outline"} size={24} color={"#000"} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name={"arrow-redo-outline"} size={24} color={"#000"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDownload}>
            <Ionicons name={"download-outline"} size={24} color={"#000"} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Section */}
      <View style={[styles.canvasArea, isDownloading && styles.noBackground]}>
        {renderLayout()}
      </View>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.previewContainer}>
              {previewImage && (
                <View
                  style={[
                    styles.imageWrapper,
                    selectedRatio !== null && { aspectRatio: selectedRatio },
                  ]}
                >
                  <View
                    style={[
                      styles.cropContainer,
                      selectedRatio === null && {
                        width:
                          SCREEN_WIDTH -
                          80 -
                          (cropPosition.left + cropPosition.right),
                        height:
                          (SCREEN_HEIGHT * 0.7 - 150) * 0.8 -
                          (cropPosition.top + cropPosition.bottom),
                        top: cropPosition.top,
                        left: cropPosition.left,
                      },
                    ]}
                  >
                    <Image
                      style={[
                        styles.previewImage,
                        selectedRatio !== null
                          ? { aspectRatio: selectedRatio }
                          : { width: "100%", height: "100%" },
                      ]}
                      source={{ uri: previewImage }}
                    />
                  </View>
                  {selectedRatio === null && (
                    <>
                      <View
                        style={[styles.cropHandle, styles.topHandle]}
                        {...topPanResponder.panHandlers}
                      >
                        <View style={styles.handleLine} />
                      </View>
                      <View
                        style={[styles.cropHandle, styles.bottomHandle]}
                        {...bottomPanResponder.panHandlers}
                      >
                        <View style={styles.handleLine} />
                      </View>
                      <View
                        style={[styles.cropHandle, styles.leftHandle]}
                        {...leftPanResponder.panHandlers}
                      >
                        <View style={styles.handleLine} />
                      </View>
                      <View
                        style={[styles.cropHandle, styles.rightHandle]}
                        {...rightPanResponder.panHandlers}
                      >
                        <View style={styles.handleLine} />
                      </View>
                    </>
                  )}
                </View>
              )}
            </View>

            <View style={styles.ratioContainer}>
              <FlatList
                horizontal
                data={ASPECT_RATIOS}
                renderItem={renderAspectRatioItem}
                keyExtractor={(item) => item.name}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.ratioList}
              />
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={applyImage}>
              <Ionicons name="checkmark" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CollageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  topBarActions: {
    flexDirection: "row",
    gap: 10,
  },
  canvasArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5",
  },
  noBackground: {
    backgroundColor: "transparent",
    padding: 0,
  },
  layoutContainer: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  noBorder: {
    borderWidth: 0,
    borderColor: "transparent",
  },
  gridRow: {
    flex: 1,
    flexDirection: "row",
  },
  gridCell: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#1E90FF",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 80,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heartShape: {
    width: CANVAS_SIZE * 0.7,
    height: CANVAS_SIZE * 0.7,
    borderRadius: CANVAS_SIZE * 0.35,
    transform: [{ rotate: "45deg" }],
    position: "relative",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E90FF",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },
  circleShape: {
    width: CANVAS_SIZE * 0.2,
    height: CANVAS_SIZE * 0.2,
    borderRadius: CANVAS_SIZE * 0.1,
    borderWidth: 1,
    borderColor: "#1E90FF",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  cloverShape: {
    width: CANVAS_SIZE * 0.7,
    height: CANVAS_SIZE * 0.7,
    borderRadius: CANVAS_SIZE * 0.35,
    position: "relative",
    borderWidth: 1,
    borderColor: "#1E90FF",
    borderStyle: "dashed",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  hexagonShape: {
    width: CANVAS_SIZE * 0.25,
    height: CANVAS_SIZE * 0.28,
    borderWidth: 1,
    borderColor: "#1E90FF",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: SCREEN_HEIGHT * 0.7,
    padding: 20,
    flexDirection: "column",
  },
  previewContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageWrapper: {
    width: SCREEN_WIDTH - 80,
    height: (SCREEN_HEIGHT * 0.7 - 150) * 0.8,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  cropContainer: {
    width: "100%",
    height: "100%",
    overflow: "hidden",
    position: "relative",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  cropHandle: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  topHandle: {
    top: 0,
    width: "100%",
    height: 20,
  },
  bottomHandle: {
    bottom: 0,
    width: "100%",
    height: 20,
  },
  leftHandle: {
    left: 0,
    width: 20,
    height: "100%",
  },
  rightHandle: {
    right: 0,
    width: 20,
    height: "100%",
  },
  handleLine: {
    width: 40,
    height: 4,
    backgroundColor: "#FF5A5F",
    borderRadius: 2,
  },
  ratioContainer: {
    marginBottom: 60,
  },
  ratioList: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  ratioItem: {
    alignItems: "center",
    marginRight: 20,
    paddingVertical: 8,
  },
  selectedRatioItem: {
    borderBottomWidth: 2,
    borderBottomColor: "#FF5A5F",
  },
  ratioLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  selectedRatioLabel: {
    color: "#FF5A5F",
    fontWeight: "bold",
  },
  confirmButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FF5A5F",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
