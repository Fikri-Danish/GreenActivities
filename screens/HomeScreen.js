import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const PILLARS_DATA = [
  {
    name: 'City in Nature',
    icon: 'leaf-outline',
    description: 'Urban greenery & biodiversity',
    color: '#10B981',
  },
  {
    name: 'Sustainable Living',
    icon: 'infinite-outline',
    description: 'Reduce, reuse, recycle',
    color: '#059669',
  },
  {
    name: 'Energy Reset',
    icon: 'flash-outline',
    description: 'Renewable & efficient energy',
    color: '#0EA5E9',
  },
  {
    name: 'Resilient Future',
    icon: 'shield-checkmark-outline',
    description: 'Climate adaptation & resilience',
    color: '#8B5CF6',
  },
];

export default function HomeScreen({ navigation }) {
  const [activityCount, setActivityCount] = useState(0);
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchStats();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/allactivities`);
      const activities = await response.json();
      setActivityCount(activities.length);
      
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const recent = activities.filter(
        activity => new Date(activity.date) >= thirtyDaysAgo
      );
      setRecentCount(recent.length);
    } catch (error) {
      console.log('Failed to fetch stats');
    }
  };

  return (
    <ScrollView 
      style={styles.homeContainer}
      contentContainerStyle={styles.homeScrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.homeHero}>
        <View style={styles.homeHeroContent}>
          <View style={styles.homeIconContainer}>
            <Ionicons name="leaf" size={40} color="#FFFFFF" />
          </View>
          <Text style={styles.homeTitle}>Green Activities</Text>
          <Text style={styles.homeSubtitle}>
            Track and celebrate your environmental impact
          </Text>
        </View>
      </View>

      <View style={styles.homeStatsCard}>
        <View style={styles.homeStatItem}>
          <Text style={styles.homeStatNumber}>{activityCount}</Text>
          <Text style={styles.homeStatLabel}>Total Activities</Text>
        </View>
        <View style={styles.homeStatItem}>
          <Text style={styles.homeStatNumber}>{recentCount}</Text>
          <Text style={styles.homeStatLabel}>This Month</Text>
        </View>
        <View style={styles.homeStatItem}>
          <Text style={styles.homeStatNumber}>{PILLARS_DATA.length}</Text>
          <Text style={styles.homeStatLabel}>Pillars</Text>
        </View>
      </View>

      <View style={styles.homePillarsSection}>
        <View style={styles.homeSectionHeader}>
          <Text style={styles.homeSectionTitle}>Our Sustainability Pillars</Text>
        </View>
        
        <View style={styles.homePillarGrid}>
          {PILLARS_DATA.map((pillar, index) => (
            <View key={index} style={styles.homePillarCard}>
              <View 
                style={[
                  styles.homePillarIconContainer,
                  { backgroundColor: `${pillar.color}15` }
                ]}
              >
                <Ionicons 
                  name={pillar.icon} 
                  size={24} 
                  color={pillar.color} 
                />
              </View>
              <View style={styles.homePillarTextContainer}>
                <Text style={styles.homePillarText}>{pillar.name}</Text>
                <Text style={styles.homePillarSubtext}>{pillar.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.homeActionsSection}>
        <TouchableOpacity
          style={styles.homeActionButton}
          onPress={() => navigation.navigate('ActivityList')}
          activeOpacity={0.8}
        >
          <Ionicons 
            name="list-outline" 
            size={24} 
            color="white"
            style={styles.homeActionButtonIcon}
          />
          <Text style={styles.homeActionButtonText}>View All Activities</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.homeActionButton, styles.homeActionButtonSecondary]}
          onPress={() => navigation.navigate('AddActivity')}
          activeOpacity={0.8}
        >
          <Ionicons 
            name="add-circle-outline" 
            size={24} 
            color="#059669"
            style={styles.homeActionButtonIcon}
          />
          <Text style={[styles.homeActionButtonText, styles.homeActionButtonTextSecondary]}>
            Add New Activity
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}