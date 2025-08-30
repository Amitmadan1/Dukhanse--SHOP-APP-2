
import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

import MaterialIcons from "react-native-vector-icons/MaterialIcons";


const KYCDetails = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
     
        <Text style={styles.headerTitle}>KYC Details</Text>
        <View style={{ width: 26 }} /> 
          <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => navigation.goBack()}
                >
                  <MaterialIcons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* PAN Details */}
        <Text style={styles.sectionTitle}>PAN Details</Text>
        <Image
         source={require('../assets/images/PANCard.png')} 
          style={styles.image}
          resizeMode="contain"
        />

        {/* GST Details */}
        <Text style={styles.sectionTitle}>GST Details (Optional)</Text>
        <Image
           source={require("../assets/images/GSTCretificate.png")} 
          style={styles.image}
          resizeMode="contain"
        />

        {/* Edit KYC Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit KYC</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default KYCDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
    marginBottom: 8,
    marginTop: 12,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#F9B208", 
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
    backButton: {
    position: "absolute",
    left: 15,
    padding: 8, 
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
});
