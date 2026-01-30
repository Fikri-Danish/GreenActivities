import React, { useState, useEffect } from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MilestoneTracker from '../components/MilestoneTracker';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

let originalData = [];

export default function ActivityListScreen({ navigation }) {
  const [activities, setActivities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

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

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchActivities();
    });
    return unsubscribe;
  }, [navigation]);

  const filterData = (text) => {
    setSearchQuery(text);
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listCard}
      onPress={() => navigation.navigate('ActivityDetail', { activity: item })}
      activeOpacity={0.95}
    >
      <Image
        style={styles.listCardImage}
        source={{ uri: item.activity_image }}
        resizeMode="cover"
      />
      
      <View style={styles.listCardContent}>
        <View style={styles.listCardHeader}>
          <View style={styles.listCardTitleContainer}>
            <Text style={styles.listCardTitle} numberOfLines={2}>
              {item.activity_name}
            </Text>
            <View style={styles.listCardDate}>
              <Ionicons name="calendar-outline" size={12} color="#9CA3AF" />
              <Text style={{ marginLeft: 4, fontSize: 13, color: '#9CA3AF' }}>
                {formatDate(item.date)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.listCardPillarsContainer}>
          {item.pillars.split(',').slice(0, 2).map((pillar, index) => (
            <View key={index} style={styles.listCardPillar}>
              <Text style={styles.listCardPillarText}>{pillar.trim()}</Text>
            </View>
          ))}
          {item.pillars.split(',').length > 2 && (
            <View style={styles.listCardPillar}>
              <Text style={styles.listCardPillarText}>
                +{item.pillars.split(',').length - 2}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.listCardFooter}>
          <TouchableOpacity
            style={styles.listViewButton}
            onPress={() => navigation.navigate('ActivityDetail', { activity: item })}
          >
            <Text style={styles.listViewButtonText}>View Details</Text>
            <Ionicons name="arrow-forward" size={16} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.listEmptyContainer}>
      <Ionicons 
        name="leaf-outline" 
        size={80} 
        color="#D1D5DB"
        style={styles.listEmptyIcon}
      />
      <Text style={styles.listEmptyTitle}>
        {searchQuery ? 'No activities found' : 'No activities yet'}
      </Text>
      <Text style={styles.listEmptyText}>
        {searchQuery 
          ? 'Try adjusting your search'
          : 'Start by adding your first green activity'}
      </Text>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#059669" />
      
      <View style={styles.listCompactHeader}>
        <View style={styles.listHeaderTop}>
          <View style={styles.listHeaderTitleRow}>
            <Text style={styles.listCompactTitle}>Activities</Text>
            <Text style={styles.listCompactCount}>
              {activities.length}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.listHeaderAddButton}
            onPress={() => navigation.navigate('AddActivity')}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.listCompactSearchContainer}>
          <Ionicons 
            name="search-outline" 
            size={18} 
            color="#6B7280"
            style={styles.listSearchIcon}
          />
          <TextInput
            style={styles.listCompactSearchInput}
            placeholder="Search activities..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={filterData}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => filterData('')}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.listContentExpanded}>
        <MilestoneTracker activityCount={originalData.length} />
        <FlatList
          data={activities}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
        />
      </View>
    </View>
  );
}