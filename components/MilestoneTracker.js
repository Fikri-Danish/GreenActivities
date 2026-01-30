import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const MILESTONES = [
  { count: 5, label: 'Getting Started', icon: 'footsteps-outline' },
  { count: 10, label: 'Building Momentum', icon: 'leaf-outline' },
  { count: 15, label: 'On a Roll', icon: 'flame-outline' },
  { count: 20, label: 'Eco Enthusiast', icon: 'heart-outline' },
  { count: 25, label: 'Green Guardian', icon: 'shield-outline' },
  { count: 30, label: 'Sustainability Star', icon: 'star-outline' },
  { count: 35, label: 'Earth Protector', icon: 'earth-outline' },
  { count: 40, label: 'Climate Champion', icon: 'trophy-outline' },
  { count: 45, label: 'Eco Warrior', icon: 'fitness-outline' },
  { count: 50, label: 'Green Hero', icon: 'medal-outline' },
];

export default function MilestoneTracker({ activityCount }) {
  // Find current and next milestone
  const currentMilestone = [...MILESTONES]
    .reverse()
    .find(m => activityCount >= m.count) || MILESTONES[0];
  
  const nextMilestone = MILESTONES.find(m => m.count > activityCount);
  
  if (!nextMilestone) {
    return (
      <View style={styles.milestoneContainer}>
        <View style={styles.milestoneHeader}>
          <View style={styles.milestoneIconContainer}>
            <Ionicons name="star" size={24} color="#059669" />
          </View>
          <Text style={styles.milestoneTitle}>
              Maximum Level Reached!
          </Text>
        </View>
        <View style={styles.milestoneProgressBarContainer}>
          <View 
            style={[
              styles.milestoneProgressBar, 
              { width: '100%' }
            ]} 
          />
        </View>
        <Text style={styles.milestoneProgressText}>
          {activityCount} activities • Environmental Hero
        </Text>
      </View>
    );
  }

  const progressPercentage = 
    ((activityCount - currentMilestone.count) / 
    (nextMilestone.count - currentMilestone.count)) * 100;

  const activitiesRemaining = nextMilestone.count - activityCount;

  return (
    <View style={styles.milestoneContainer}>
      <View style={styles.milestoneHeader}>
        <View style={styles.milestoneIconContainer}>
          <Ionicons 
            name={nextMilestone.icon} 
            size={20} 
            color="#059669" 
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.milestoneTitle}>
            {nextMilestone.label}
          </Text>
          <Text style={styles.milestoneProgressText}>
            {activityCount} / {nextMilestone.count}
            {activitiesRemaining > 0 && ` • ${activitiesRemaining} more`}
          </Text>
        </View>
      </View>
      
      <View style={styles.milestoneProgressBarContainer}>
        <View 
          style={[
            styles.milestoneProgressBar, 
            { width: `${progressPercentage}%` }
          ]} 
        />
      </View>
    </View>
  );
}