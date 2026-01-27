import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

export default function ActivityDetailScreen({ route, navigation }) {
  const { activity } = route.params;
  const [activityState, setActivityState] = useState(activity);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Activity',
      'Are you sure you want to delete this activity?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`${API_URL}/deleteactivity/${activityState.id}`, { method: 'DELETE' });
              if (!response.ok) throw new Error('Failed to delete');
              Alert.alert('Success', 'Activity deleted successfully');
              navigation.goBack();
            } catch {
              Alert.alert('Error', 'Failed to delete activity');
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    // Pass a callback to update state directly after edit
    navigation.navigate('EditActivity', {
      activity: activityState,
      onUpdate: (updatedActivity) => setActivityState(updatedActivity),
    });
  };

  return (
    <ScrollView style={styles.detailContainer}>
      <Image source={{ uri: activityState.activity_image }} style={styles.detailImage} />
      <View style={styles.detailContent}>
        <Text style={styles.detailTitle}>{activityState.activity_name}</Text>
        <View style={styles.detailDateContainer}>
          <Text style={styles.detailDate}>{formatDate(activityState.date)}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailSectionTitle}>Description</Text>
          <Text style={styles.detailDescription}>{activityState.activity_description}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailSectionTitle}>Pillars</Text>
          <View style={styles.detailPillarsContainer}>
            {activityState.pillars.split(',').map((pillar, index) => (
              <View key={index} style={styles.detailPillarBadge}>
                <Text style={styles.detailPillarText}>{pillar.trim()}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.detailButtonContainer}>
          <TouchableOpacity style={styles.detailEditButton} onPress={handleEdit}>
            <Text style={styles.detailButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.detailDeleteButton} onPress={handleDelete}>
            <Text style={styles.detailButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}