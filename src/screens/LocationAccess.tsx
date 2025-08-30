import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const ShopLocationScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Back Arrow */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        {/* Location Icon */}
        <View style={styles.iconWrapper}>
          <Image
            source={require('../assets/icons/MapIcon.png')}
            style={styles.icon}
          />
        </View>

        {/* Title + Subtitle */}
        <Text style={styles.title}>Provide Shop’s Location</Text>
        <Text style={styles.subtitle}>To navigate shop location at ease</Text>

        {/* Allow Access Location Button */}
        <TouchableOpacity style={styles.allowButton}>
          <Text style={styles.allowButtonText}>Allow Access Location</Text>
        </TouchableOpacity>

        {/* Enter Location Manually */}
        <TouchableOpacity>
          <Text style={styles.manualText}>Enter Location Manually</Text>
        </TouchableOpacity>

        {/* Footer Note */}
        <Text style={styles.footer}>
          <Text style={{ fontWeight: 'bold' }}>DukaanSe</Text> will access shop
          {'\n'}location only while using the app
        </Text>
         
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 15,
    zIndex: 10,
    padding: 6,
  },
  iconWrapper: {
    backgroundColor: '#ffeceb',
    borderRadius: 100,
    padding: 25,
    marginTop: 80,
    marginBottom: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  allowButton: {
    backgroundColor: '#fbbf24',
    paddingVertical: 14,
    width: '100%',
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 15,
  },
  allowButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 16,
  },
  manualText: {
    fontSize: 15,
    color: 'red',
    marginBottom: 25,
  },
  footer: {
    fontSize: 12,
    color: '#777',
    textAlign: 'center',
    lineHeight: 18,
    position: 'absolute',
    bottom: 300,
    left: 20,
    right: 20,
  },
});

export default ShopLocationScreen;
