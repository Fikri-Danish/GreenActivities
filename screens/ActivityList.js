import React, { useState, useEffect } from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, TouchableOpacity, Alert } from 'react-native';
import MilestoneTracker from '../components/MilestoneTracker'
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

let originalData = [];

export default function ActivityListScreen({ navigation }) {
  const [activities, setActivities] = useState([]);

  const fetchActivities = async () => {
    try {
      const response = await fetch(`${API_URL}/allactivities`);
      const json = await response.json();
      setActivities(json);
      originalData = json;
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch activities.');
    }
  };

  // Load once
  useEffect(() => {
    fetchActivities();
  }, []);

  // Refresh when returning to screen
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchActivities();
    });
    return unsubscribe;
  }, [navigation]);

  const filterData = (text) => {
    const searchText = text.toLowerCase();

    if (searchText !== '') {
      const filtered = originalData.filter(item =>
        item.activity_name.toLowerCase().includes(searchText) ||
        item.pillars.toLowerCase().includes(searchText)
      );
      setActivities(filtered);
    } else {
      setActivities(originalData);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listCard}
      onPress={() => navigation.navigate('ActivityDetail', { activity: item })}
    >
      <View style={styles.listCardContent}>
        <Text style={styles.listCardTitle}>{item.activity_name}</Text>
        <Text style={styles.listCardPillars}>{item.pillars}</Text>
        <Text style={styles.listCardDate}>
          {new Date(item.date).toLocaleDateString('en-GB')}
        </Text>

        <TouchableOpacity
          style={styles.listViewButton}
          onPress={() =>
            navigation.navigate('ActivityDetail', { activity: item })
          }
        >
          <Text style={styles.listButtonText}>View</Text>
        </TouchableOpacity>
      </View>

      <Image
        style={styles.listCardImage}
        source={{ uri: item.activity_image }}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.listContainer}>
      <StatusBar />

      <MilestoneTracker activityCount={activities.length} />

      <TouchableOpacity
        style={styles.listAddButton}
        onPress={() => navigation.navigate('AddActivity')}
      >
        <Text style={styles.listAddButtonText}>+ Add Activity</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.listSearchBox}
        placeholder="Search activities..."
        onChangeText={filterData}
      />

      <FlatList
        data={activities}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}