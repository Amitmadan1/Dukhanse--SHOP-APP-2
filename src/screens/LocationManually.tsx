import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Alert,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const AddressSearchUI = ({ navigation }: any) => {
  const [searchText, setSearchText] = useState("4517 Washington Ave.");
  const [manualMode, setManualMode] = useState(false); 
  const [manualAddress, setManualAddress] = useState("");

  
  const handleSearch = (query: string) => {
    if (!query.trim()) {
      Alert.alert("Enter an address to search");
      return;
    }
    Alert.alert("Searching...", query); 
    
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
       
      </View>

      {/* Content */}
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.input}
            placeholder="Enter Address"
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity onPress={() => handleSearch(searchText)}>
            <Image
              source={require("../assets/icons/SearchIcon.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>

        {/* Use Current Location */}
        <TouchableOpacity style={styles.locationRow}>
          <Image
            source={require("../assets/icons/pin.png")}
            style={styles.icon}
          />
          <Text style={styles.locationText}>Use my current location</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* Search Result Section */}
        <Text style={styles.sectionTitle}>SEARCH RESULT</Text>
        <View style={styles.resultRow}>
          <Image
            source={require("../assets/icons/GPS.png")}
            style={styles.icon}
          />
          <View>
            <Text style={styles.resultAddress}>4517 Washington Ave.</Text>
            <Text style={styles.resultDesc}>4517 Washington Ave. Man...</Text>
          </View>
        </View>

        {/* Type Address Manually */}
        {!manualMode ? (
          <TouchableOpacity
            style={styles.manualBtn}
            onPress={() => setManualMode(true)}
          >
            <Text style={styles.manualText}>Type Address Manually</Text>
            <Image
              source={require("../assets/icons/down-arrow.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.manualInputBox}>
            <TextInput
              style={styles.manualInput}
              placeholder="Enter address manually"
              value={manualAddress}
              onChangeText={setManualAddress}
              autoFocus
            />
            <TouchableOpacity
              style={styles.searchBtn}
              onPress={() => handleSearch(manualAddress)}
            >
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default AddressSearchUI;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },
  backButton: {
    paddingRight: 10,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#000",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginLeft: 6,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  locationText: {
    fontSize: 15,
    color: "#000",
    marginLeft: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 5,
  },
  sectionTitle: {
    fontSize: 12,
    color: "#777",
    marginBottom: 10,
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  resultAddress: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
  resultDesc: {
    fontSize: 13,
    color: "#666",
  },
  manualBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "red",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  manualText: {
    fontSize: 15,
    color: "red",
    fontWeight: "600",
  },
  manualInputBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  manualInput: {
    fontSize: 14,
    color: "#000",
    marginBottom: 10,
  },
  searchBtn: {
    backgroundColor: "red",
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
  },
  searchBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
