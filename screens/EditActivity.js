import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const PILLARS = [
  'City in Nature',
  'Sustainable Living',
  'Energy Reset',
  'Resilient Future',
];

export default function EditActivityScreen({ route, navigation }) {
  const { activity, onUpdate } = route.params;

  const [activityName, setActivityName] = useState(activity.activity_name);
  const [description, setDescription] = useState(activity.activity_description);
  const [imageUrl, setImageUrl] = useState(activity.activity_image);
  const [selectedPillars, setSelectedPillars] = useState(
    activity.pillars.split(',').map(p => p.trim())
  );
  const [date, setDate] = useState(activity.date.split('T')[0]);

  const togglePillar = (pillar) => {
    setSelectedPillars(selectedPillars.includes(pillar)
      ? selectedPillars.filter(p => p !== pillar)
      : [...selectedPillars, pillar]
    );
  };

  const handleSubmit = async () => {
    if (!activityName.trim() || !description.trim() || selectedPillars.length === 0) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const updatedActivity = {
      ...activity,
      activity_name: activityName,
      activity_description: description,
      activity_image: imageUrl,
      pillars: selectedPillars.join(','),
      date,
    };

    try {
      const response = await fetch(`${API_URL}/editactivity/${activity.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedActivity),
      });
      if (!response.ok) throw new Error('Update failed');

      // Update parent screen instantly
      if (onUpdate) onUpdate(updatedActivity);

      Alert.alert('Success', 'Activity updated!');
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to update activity');
    }
  };

  return (
    <ScrollView style={styles.editContainer}>
      <View style={styles.editContent}>

        <View style={styles.editInputGroup}>
          <Text style={styles.editLabel}>Activity Name *</Text>
          <TextInput
            style={styles.editInput}
            value={activityName}
            onChangeText={setActivityName}
            placeholder="e.g., Park Clean-Up"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.editInputGroup}>
          <Text style={styles.editLabel}>Description *</Text>
          <TextInput
            style={[styles.editInput, styles.editTextArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your green activity..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.editInputGroup}>
          <Text style={styles.editLabel}>Image URL</Text>
          <TextInput
            style={styles.editInput}
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor="#999"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.editInputGroup}>
          <Text style={styles.editLabel}>Date *</Text>
          <TextInput
            style={styles.editInput}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.editInputGroup}>
          <Text style={styles.editLabel}>Select Pillars *</Text>
          <View style={styles.editPillarsContainer}>
            {PILLARS.map((pillar) => (
              <TouchableOpacity
                key={pillar}
                style={[
                  styles.editPillarButton,
                  selectedPillars.includes(pillar) && styles.editPillarButtonSelected,
                ]}
                onPress={() => togglePillar(pillar)}
              >
                <Ionicons
                  name={selectedPillars.includes(pillar) ? 'checkmark-circle' : 'ellipse-outline'}
                  size={20}
                  color={selectedPillars.includes(pillar) ? 'white' : '#66BB6A'}
                />
                <Text
                  style={[
                    styles.editPillarButtonText,
                    selectedPillars.includes(pillar) && styles.editPillarButtonTextSelected,
                  ]}
                >
                  {pillar}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.editButtonContainer}>
          <TouchableOpacity
            style={styles.editCancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.editCancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.editSubmitButton} onPress={handleSubmit}>
            <Ionicons name="checkmark-circle-outline" size={24} color="white" />
            <Text style={styles.editSubmitButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}