import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const ProductPreview = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.content}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/aash.png")}
            style={styles.productImage}
            resizeMode="contain"
          />
        </View>

        {/* Title + Price aligned left */}
        <View style={styles.titlePriceWrapper}>
          <Text style={styles.productTitle}>Aashirvaad Chakki Atta</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceValue}>Price: ₹ 45</Text>
          </View>
        </View>

        {/* Product Details */}
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsHeader}>Product Details</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Pack Of:</Text>
            <Text style={styles.detailValue}>1</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Brand:</Text>
            <Text style={styles.detailValue}>Aashirvaad</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Type:</Text>
            <Text style={styles.detailValue}>Whole-Wheat Flour</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Net Weight:</Text>
            <Text style={styles.detailValue}>1 kg</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Maximum Shelf Life:</Text>
            <Text style={styles.detailValue}>90 Days</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Nutrient Content:</Text>
            <Text style={styles.detailValue}>NA</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Product Description:</Text>
            <Text style={styles.detailValue}>
              Lorem ipsum dolor sit amet consectetur. Mollis habitant interdum
              ac nulla molestie eu aliquet eu semper.
            </Text>
          </View>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProductPreview;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", 
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    position: "relative",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    flex: 1,
  },
  backButton: {
    position: "absolute",
    left: 15,
    padding: 8,
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    alignItems: "center",
    marginVertical: 15,
  },
  productImage: {
    width: 220,
    height: 220,
  },
  titlePriceWrapper: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    textAlign: "left",
  },
  priceContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#FEBC1D",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000",
  },
  detailsContainer: {
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  detailsHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 5,
  },
  detailRow: {
    flexDirection: "row",
    marginBottom: 8,
    flexWrap: "wrap",
  },
  detailLabel: {
    width: 150,
    fontWeight: "bold",
    color: "#999999",
  },
  detailValue: {
    flex: 1,
    color: "#333333",
  },
  addButton: {
    backgroundColor: "#ff9800",
    marginHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 30,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
