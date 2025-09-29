import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { useAddAlarm } from './add-alarm-context';

export type Alarm = {
  id: string;
  time: string;
  title: string;
  enabled: boolean;
  days: boolean[];
};

const daysOfWeek = ['日', '一', '二', '三', '四', '五', '六'];

export default function AlarmScreen() {
  const router = useRouter();
  const { alarms, toggleAlarm, deleteAlarm } = useAddAlarm();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const handleEditAlarm = (id: string) => {
    router.push(`/(tabs)/edit-alarm?id=${id}`);
  };

  const handleDeleteAlarm = (id: string) => {
    Alert.alert(
      '确认删除',
      '确定要删除这个闹钟吗？',
      [
        { text: '取消', style: 'cancel' },
        { text: '删除', style: 'destructive', onPress: () => deleteAlarm(id) }
      ]
    );
  };

  const renderRightActions = (id: string) => {
    return (
      <View style={styles.swipeActions}>
        <TouchableOpacity 
          style={[styles.swipeAction, styles.editAction]}
          onPress={() => handleEditAlarm(id)}
        >
          <Ionicons name="pencil" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.swipeAction, styles.deleteAction]}
          onPress={() => handleDeleteAlarm(id)}
        >
          <Ionicons name="trash" size={24} color="white" />
        </TouchableOpacity>
      </View>
    );
  };

  const handleLongPress = (id: string) => {
    Alert.alert(
      '闹钟操作',
      '选择操作',
      [
        { text: '取消', style: 'cancel' },
        { text: '编辑', onPress: () => handleEditAlarm(id) },
        { text: '删除', style: 'destructive', onPress: () => handleDeleteAlarm(id) }
      ]
    );
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Header with current time */}
      <View style={styles.header}>
        <Text style={styles.currentTime}>{formatTime(currentTime)}</Text>
        <Text style={styles.date}>
          {currentTime.toLocaleDateString('zh-CN', {
            month: 'long',
            day: 'numeric',
            weekday: 'long',
          })}
        </Text>
      </View>

      {/* Add alarm button */}
      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/(tabs)/add-alarm')}>
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      {/* Alarms list */}
      <ScrollView style={styles.alarmsContainer} showsVerticalScrollIndicator={false}>
        {alarms.map((alarm) => (
          <Swipeable 
            key={alarm.id} 
            renderRightActions={() => renderRightActions(alarm.id)}
            friction={2}
            overshootFriction={4}
          >
            <View style={styles.alarmItem}>
              <TouchableOpacity 
                onLongPress={() => handleLongPress(alarm.id)}
                style={styles.alarmContent}
              >
                <View style={styles.alarmInfo}>
                  <Text style={[styles.alarmTime, !alarm.enabled && styles.disabledAlarm]}>
                    {alarm.time}
                  </Text>
                  <View>
                    <Text style={[styles.alarmTitle, !alarm.enabled && styles.disabledAlarm]}>
                      {alarm.title}
                    </Text>
                    <View style={styles.daysContainer}>
                      {alarm.days.map((active, index) => (
                        <Text
                          key={index}
                          style={[
                            styles.dayText,
                            active && styles.activeDay,
                            !alarm.enabled && styles.disabledDay,
                          ]}>
                          {daysOfWeek[index]}
                        </Text>
                      ))}
                    </View>
                  </View>
                </View>
                <Switch
                  value={alarm.enabled}
                  onValueChange={() => toggleAlarm(alarm.id)}
                  trackColor={{ false: '#D1D5DB', true: '#93C5FD' }}
                  thumbColor={alarm.enabled ? '#3B82F6' : '#F9FAFB'}
                />
              </TouchableOpacity>
            </View>
          </Swipeable>
        ))}
      </ScrollView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  currentTime: {
    fontSize: 48,
    fontWeight: '200',
    color: '#1E293B',
    letterSpacing: -1,
  },
  date: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 5,
  },
  addButton: {
    alignSelf: 'center',
    backgroundColor: '#3B82F6',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  alarmsContainer: {
    paddingHorizontal: 20,
  },
  alarmItem: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  alarmContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  alarmInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alarmTime: {
    fontSize: 32,
    fontWeight: '200',
    color: '#1E293B',
    marginRight: 20,
    width: 120,
  },
  alarmTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 5,
  },
  daysContainer: {
    flexDirection: 'row',
  },
  dayText: {
    fontSize: 12,
    color: '#CBD5E1',
    marginRight: 5,
  },
  activeDay: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  disabledAlarm: {
    color: '#94A3B8',
  },
  disabledDay: {
    color: '#E2E8F0',
  },
  swipeActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 15,
  },
  swipeAction: {
    width: 70,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAction: {
    backgroundColor: '#3B82F6',
  },
  deleteAction: {
    backgroundColor: '#EF4444',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
});