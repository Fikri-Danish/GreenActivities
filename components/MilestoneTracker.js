import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../Appstyles';

const API_URL = 'https://onlinegreenactivitieswebservice.onrender.com';

const MilestoneTracker = ({ activityCount }) => {
  const shownMilestones = useRef(new Set());
  const [progress, setProgress] = useState(0);
  const [nextMilestone, setNextMilestone] = useState(5);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    checkMilestone(activityCount);
    updateProgress(activityCount);
  }, [activityCount]);

  const updateProgress = (count) => {
    const next = Math.ceil(count / 5) * 5;
    const previous = next - 5;
    const currentProgress = count - previous;
    const progressPercentage = (currentProgress / 5) * 100;

    setNextMilestone(next);
    setProgress(progressPercentage);

    Animated.timing(progressAnim, {
      toValue: progressPercentage,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  const checkMilestone = async (count) => {
    if (count > 0 && count % 5 === 0) {
      const milestoneKey = `milestone_${count}`;

      if (shownMilestones.current.has(milestoneKey)) {
        return;
      }

      try {
        const response = await fetch(`${API_URL}/milestone/${count}`);

        if (response.ok) {
          const data = await response.json();

          if (!data || !data.shown) {
            showMilestoneAlert(count);
          } else {
            shownMilestones.current.add(milestoneKey);
          }
        } else if (response.status === 404) {
          showMilestoneAlert(count);
        }
      } catch (error) {
        console.error('Error checking milestone:', error);
      }
    }
  };

  const showMilestoneAlert = (count) => {
    Alert.alert(
      '🎉 Milestone Achieved!',
      `Congratulations! You've created ${count} activities. Keep up the great work!`,
      [
        {
          text: 'Amazing!',
          onPress: async () => {
            await saveMilestone(count);
            shownMilestones.current.add(`milestone_${count}`);
          }
        }
      ]
    );
  };

  const saveMilestone = async (count) => {
    try {
      await fetch(`${API_URL}/milestone`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          milestone_count: count,
          shown: true,
          date_achieved: new Date().toISOString()
        })
      });
    } catch (error) {
      console.error('Error saving milestone:', error);
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.milestoneContainer}>
      <View style={styles.milestoneHeader}>
        <Ionicons name="trophy" size={22} color="#FFD700" />
        <Text style={styles.milestoneTitle}>
          {activityCount} / {nextMilestone} Activities
        </Text>
      </View>

      <View style={styles.milestoneProgressBarContainer}>
        <Animated.View
          style={[
            styles.milestoneProgressBar,
            { width: progressWidth }
          ]}
        />
      </View>

      <Text style={styles.milestoneProgressText}>
        {nextMilestone - activityCount} more to next milestone!
      </Text>
    </View>
  );
};

export default MilestoneTracker;