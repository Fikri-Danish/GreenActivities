import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const PILLAR_ICONS = {
  'City in Nature': 'leaf-outline',
  'Sustainable Living': 'infinite-outline',
  'Energy Reset': 'flash-outline',
  'Resilient Future': 'shield-checkmark-outline',
};

export default function ActivityDetailScreen({ route, navigation }) {
  const { activity } = route.params;
  const [activityState, setActivityState] = useState(activity);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Activity',
      'Are you sure you want to delete this activity?',
      [
        { 
          text: 'Cancel', 
          style: 'cancel' 
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(
                `${API_URL}/deleteactivity/${activityState.id}`, 
                { method: 'DELETE' }
              );
              if (!response.ok) throw new Error('Failed to delete');
              
              Alert.alert('Success', 'Activity deleted', [
                { text: 'OK', onPress: () => navigation.goBack() }
              ]);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete activity.');
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    navigation.navigate('EditActivity', {
      activity: activityState,
      onUpdate: (updatedActivity) => setActivityState(updatedActivity),
    });
  };

  return (
    <View style={styles.detailContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#059669" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.detailScrollContent}
      >
        <Image 
          source={{ uri: activityState.activity_image }} 
          style={styles.detailImageCompact}
          resizeMode="cover"
        />

        <View style={styles.detailContentCard}>
          <View style={styles.detailHeaderCompact}>
            <Text style={styles.detailTitleCompact}>{activityState.activity_name}</Text>
            
            <View style={styles.detailMetaRow}>
              <View style={styles.detailMetaBadge}>
                <Ionicons name="calendar-outline" size={14} color="#6B7280" />
                <Text style={styles.detailMetaBadgeText}>
                  {formatDate(activityState.date)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.detailPillarsCompact}>
            {activityState.pillars.split(',').map((pillar, index) => {
              const trimmedPillar = pillar.trim();
              const icon = PILLAR_ICONS[trimmedPillar] || 'checkmark-circle-outline';
              
              return (
                <View key={index} style={styles.detailPillarChip}>
                  <Ionicons 
                    name={icon} 
                    size={14} 
                    color="#047857"
                  />
                  <Text style={styles.detailPillarChipText}>{trimmedPillar}</Text>
                </View>
              );
            })}
          </View>

          <View style={styles.detailDescriptionSection}>
            <Text style={styles.detailDescriptionText}>
              {activityState.activity_description}
            </Text>
          </View>

          <View style={styles.detailActionsCompact}>
            <TouchableOpacity 
              style={[styles.detailActionButtonCompact, styles.detailEditButtonCompact]} 
              onPress={handleEdit}
              activeOpacity={0.8}
            >
              <Ionicons name="create-outline" size={18} color="white" />
              <Text style={styles.detailActionButtonTextCompact}>Edit</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.detailActionButtonCompact, styles.detailDeleteButtonCompact]} 
              onPress={handleDelete}
              activeOpacity={0.8}
            >
              <Ionicons name="trash-outline" size={18} color="white" />
              <Text style={styles.detailActionButtonTextCompact}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}