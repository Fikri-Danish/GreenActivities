import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const PILLARS = [
  { name: 'City in Nature', icon: 'leaf-outline' },
  { name: 'Sustainable Living', icon: 'infinite-outline' },
  { name: 'Energy Reset', icon: 'flash-outline' },
  { name: 'Resilient Future', icon: 'shield-checkmark-outline' },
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

    const updatedActivity = {
      ...activity,
      activity_name: activityName.trim(),
      activity_description: description.trim(),
      activity_image: imageUrl.trim(),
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

      if (onUpdate) onUpdate(updatedActivity);

      Alert.alert(
        'Success', 
        'Activity updated successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to update activity. Please try again.');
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
        {/* Header */}
        <View style={styles.formHeader}>
          <Text style={styles.formHeaderTitle}>Edit Activity</Text>
          <Text style={styles.formHeaderSubtitle}>
            Update your green initiative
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
            <Text style={styles.formLabel}>Date <Text style={styles.formRequired}>*</Text></Text>
            <TextInput
              style={styles.formInput}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9CA3AF"
              keyboardType="default"
            />
            <Text style={styles.formHelperText}>
              Format: YYYY-MM-DD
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
              {isSubmitting ? 'Updating...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}