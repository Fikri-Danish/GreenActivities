import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.homeContainer}>
      <View style={styles.homeHeader}>
        <Ionicons name="leaf" size={60} color="#66BB6A" />
        <Text style={styles.homeTitle}>Green Activities Tracker</Text>
        <Text style={styles.homeSubtitle}>Track your environmental impact</Text>
      </View>

      <View style={styles.homePillarsContainer}>
        <Text style={styles.homePillarsTitle}>Our Pillars</Text>
        <View style={styles.homePillarCard}>
          <Ionicons name="earth" size={24} color="#66BB6A" />
          <Text style={styles.homePillarText}>City in Nature</Text>
        </View>
        <View style={styles.homePillarCard}>
          <Ionicons name="leaf" size={24} color="#66BB6A" />
          <Text style={styles.homePillarText}>Sustainable Living</Text>
        </View>
        <View style={styles.homePillarCard}>
          <Ionicons name="flash" size={24} color="#66BB6A" />
          <Text style={styles.homePillarText}>Energy Reset</Text>
        </View>
        <View style={styles.homePillarCard}>
          <Ionicons name="shield-checkmark" size={24} color="#66BB6A" />
          <Text style={styles.homePillarText}>Resilient Future</Text>
        </View>
      </View>

      <View style={styles.homeButtonContainer}>
        <TouchableOpacity 
          style={styles.homeButton}
          onPress={() => navigation.navigate('ActivityList')}
        >
          <Ionicons name="list" size={24} color="white" />
          <Text style={styles.homeButtonText}>View All Activities</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.homeButton, styles.homeAddButton]}
          onPress={() => navigation.navigate('AddActivity')}
        >
          <Ionicons name="add-circle" size={24} color="white" />
          <Text style={styles.homeButtonText}>Add New Activity</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}