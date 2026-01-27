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

export default function AddActivityScreen({ navigation, route }) {
  const { onAdd } = route.params || {}; // optional callback to refresh parent

  const [activityName, setActivityName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedPillars, setSelectedPillars] = useState([]);
  const [date, setDate] = useState('');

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

    const newActivity = {
      activity_name: activityName,
      activity_description: description,
      activity_image: imageUrl || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09',
      pillars: selectedPillars.join(','),
      date: date || new Date().toISOString().split('T')[0],
    };

    try {
      const response = await fetch(`${API_URL}/addactivity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newActivity),
      });
      if (!response.ok) throw new Error('Failed to add activity');

      if (onAdd) onAdd(newActivity); // update parent screen
      Alert.alert('Success', 'Activity added successfully!');
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to add activity. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.addContainer}>
      <View style={styles.addContent}>

        <View style={styles.addInputGroup}>
          <Text style={styles.addLabel}>Activity Name *</Text>
          <TextInput
            style={styles.addInput}
            value={activityName}
            onChangeText={setActivityName}
            placeholder="e.g., Park Clean-Up"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.addInputGroup}>
          <Text style={styles.addLabel}>Description *</Text>
          <TextInput
            style={[styles.addInput, styles.addTextArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your green activity..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.addInputGroup}>
          <Text style={styles.addLabel}>Image URL</Text>
          <TextInput
            style={styles.addInput}
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor="#999"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.addInputGroup}>
          <Text style={styles.addLabel}>Date *</Text>
          <TextInput
            style={styles.addInput}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.addInputGroup}>
          <Text style={styles.addLabel}>Select Pillars *</Text>
          <View style={styles.addPillarsContainer}>
            {PILLARS.map((pillar) => (
              <TouchableOpacity
                key={pillar}
                style={[
                  styles.addPillarButton,
                  selectedPillars.includes(pillar) && styles.addPillarButtonSelected,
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
                    styles.addPillarButtonText,
                    selectedPillars.includes(pillar) && styles.addPillarButtonTextSelected,
                  ]}
                >
                  {pillar}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.addButtonContainer}>
          <TouchableOpacity
            style={styles.addCancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.addCancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addSubmitButton} onPress={handleSubmit}>
            <Ionicons name="checkmark-circle-outline" size={24} color="white" />
            <Text style={styles.addSubmitButtonText}>Save Activity</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}