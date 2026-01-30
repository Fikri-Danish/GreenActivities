import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert,KeyboardAvoidingView,Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const PILLARS = [
  { name: 'City in Nature', icon: 'leaf-outline' },
  { name: 'Sustainable Living', icon: 'infinite-outline' },
  { name: 'Energy Reset', icon: 'flash-outline' },
  { name: 'Resilient Future', icon: 'shield-checkmark-outline' },
];

export default function AddActivityScreen({ navigation, route }) {
  const { onAdd } = route.params || {};

  const [activityName, setActivityName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedPillars, setSelectedPillars] = useState([]);
  const [date, setDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const togglePillar = (pillarName) => {
    setSelectedPillars(selectedPillars.includes(pillarName)
      ? selectedPillars.filter(p => p !== pillarName)
      : [...selectedPillars, pillarName]
    );
  };

  const validateForm = () => {
    if (!activityName.trim()) {
      Alert.alert('Validation Error', 'Please enter an activity name');
      return false;
    }
    if (!description.trim()) {
      Alert.alert('Validation Error', 'Please enter a description');
      return false;
    }
    if (selectedPillars.length === 0) {
      Alert.alert('Validation Error', 'Please select at least one pillar');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    const newActivity = {
      activity_name: activityName.trim(),
      activity_description: description.trim(),
      activity_image: imageUrl.trim() || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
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

      if (onAdd) onAdd(newActivity);
      
      Alert.alert(
        'Success', 
        'Activity added successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to add activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.formContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.formScrollContent}
      >
        <View style={styles.formHeader}>
          <Text style={styles.formHeaderTitle}>Add New Activity</Text>
          <Text style={styles.formHeaderSubtitle}>
            Record your green initiative
          </Text>
        </View>

        <View style={styles.formContent}>

          <View style={styles.formInputGroup}>
            <Text style={styles.formLabel}>
              Activity Name <Text style={styles.formRequired}>*</Text>
            </Text>
            <TextInput
              style={styles.formInput}
              value={activityName}
              onChangeText={setActivityName}
              placeholder="e.g., Community Park Clean-Up"
              placeholderTextColor="#9CA3AF"
              maxLength={100}
            />
            <Text style={styles.formHelperText}>
              Choose a clear, descriptive name
            </Text>
          </View>

          <View style={styles.formInputGroup}>
            <Text style={styles.formLabel}>
              Description <Text style={styles.formRequired}>*</Text>
            </Text>
            <TextInput
              style={[styles.formInput, styles.formTextArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your activity, its impact, and what you accomplished..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.formInputGroup}>
            <Text style={styles.formLabel}>Image URL</Text>
            <TextInput
              style={styles.formInput}
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              keyboardType="url"
            />
            <Text style={styles.formHelperText}>
              Optional: Add a visual representation
            </Text>
          </View>

          <View style={styles.formInputGroup}>
            <Text style={styles.formLabel}>Date</Text>
            <TextInput
              style={styles.formInput}
              value={date}
              onChangeText={setDate}
              placeholder={`e.g., ${new Date().toISOString().split('T')[0]}`}
              placeholderTextColor="#9CA3AF"
              keyboardType="default"
            />
            <Text style={styles.formHelperText}>
              Format: YYYY-MM-DD (defaults to today)
            </Text>
          </View>

          <View style={styles.formSection}>
            <Text style={styles.formPillarSectionTitle}>
              Select Pillars <Text style={styles.formRequired}>*</Text>
            </Text>
            <View style={styles.formPillarsGrid}>
              {PILLARS.map((pillar) => (
                <TouchableOpacity
                  key={pillar.name}
                  style={[
                    styles.formPillarButton,
                    selectedPillars.includes(pillar.name) && styles.formPillarButtonSelected,
                  ]}
                  onPress={() => togglePillar(pillar.name)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={selectedPillars.includes(pillar.name) ? 'checkmark-circle' : pillar.icon}
                    size={24}
                    color={selectedPillars.includes(pillar.name) ? '#059669' : '#6B7280'}
                    style={styles.formPillarIcon}
                  />
                  <View style={styles.formPillarTextContainer}>
                    <Text
                      style={[
                        styles.formPillarName,
                        selectedPillars.includes(pillar.name) && styles.formPillarNameSelected,
                      ]}
                    >
                      {pillar.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.formActionsContainer}>
          <TouchableOpacity
            style={[styles.formActionButton, styles.formCancelButton]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons name="close-outline" size={20} color="#6B7280" />
            <Text style={[styles.formActionButtonText, styles.formCancelButtonText]}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.formActionButton, styles.formSubmitButton]}
            onPress={handleSubmit}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="white" />
            <Text style={[styles.formActionButtonText, styles.formSubmitButtonText]}>
              {isSubmitting ? 'Saving...' : 'Save Activity'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}