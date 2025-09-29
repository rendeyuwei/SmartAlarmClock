import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAddAlarm } from './add-alarm-context';

export default function EditAlarmScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { alarms, updateAlarm, deleteAlarm } = useAddAlarm();
  const [title, setTitle] = useState('');
  const [hour, setHour] = useState(7);
  const [minute, setMinute] = useState(30);
  const [days, setDays] = useState<boolean[]>([false, true, true, true, true, true, false]);

  const alarm = alarms.find(a => a.id === id);

  useEffect(() => {
    if (alarm) {
      setTitle(alarm.title);
      const [h, m] = alarm.time.split(':').map(Number);
      setHour(h);
      setMinute(m);
      setDays(alarm.days);
    }
  }, [alarm]);

  const toggleDay = (index: number) => {
    const newDays = [...days];
    newDays[index] = !newDays[index];
    setDays(newDays);
  };

  const daysOfWeek = ['日', '一', '二', '三', '四', '五', '六'];

  const onSave = () => {
    if (!title.trim()) {
      Alert.alert('提醒', '请输入闹钟标题');
      return;
    }

    if (id) {
      // Update the alarm using the context function
      updateAlarm(id as string, {
        time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        title,
        enabled: alarm?.enabled ?? true,
        days
      });
      
      // Show success message and go back
      Alert.alert('成功', '闹钟已更新', [
        { text: '确定', onPress: () => router.back() }
      ]);
    }
  };

  const onDelete = () => {
    Alert.alert(
      '确认删除',
      '确定要删除这个闹钟吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            if (id) {
              deleteAlarm(id as string);
              router.back();
            }
          }
        }
      ]
    );
  };

  // Increase/decrease hour
  const increaseHour = () => {
    setHour(prev => (prev >= 23 ? 0 : prev + 1));
  };

  const decreaseHour = () => {
    setHour(prev => (prev <= 0 ? 23 : prev - 1));
  };

  // Increase/decrease minute
  const increaseMinute = () => {
    setMinute(prev => (prev >= 59 ? 0 : prev + 1));
  };

  const decreaseMinute = () => {
    setMinute(prev => (prev <= 0 ? 59 : prev - 1));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={28} color="#64748B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>编辑闹钟</Text>
        <TouchableOpacity onPress={onSave} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>保存</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Time Picker */}
        <View style={styles.timePickerContainer}>
          <View style={styles.timeColumn}>
            <TouchableOpacity onPress={increaseHour} style={styles.timeButton}>
              <Ionicons name="chevron-up" size={24} color="#64748B" />
            </TouchableOpacity>
            <Text style={styles.timeNumber}>
              {hour.toString().padStart(2, '0')}
            </Text>
            <TouchableOpacity onPress={decreaseHour} style={styles.timeButton}>
              <Ionicons name="chevron-down" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.timeSeparator}>:</Text>
          
          <View style={styles.timeColumn}>
            <TouchableOpacity onPress={increaseMinute} style={styles.timeButton}>
              <Ionicons name="chevron-up" size={24} color="#64748B" />
            </TouchableOpacity>
            <Text style={styles.timeNumber}>
              {minute.toString().padStart(2, '0')}
            </Text>
            <TouchableOpacity onPress={decreaseMinute} style={styles.timeButton}>
              <Ionicons name="chevron-down" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Title Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>标题</Text>
          <TextInput
            style={styles.textInput}
            placeholder="输入闹钟标题"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Repeat Days */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>重复</Text>
          <View style={styles.daysContainer}>
            {daysOfWeek.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.dayButton, days[index] && styles.selectedDay]}
                onPress={() => toggleDay(index)}
              >
                <Text style={[styles.dayText, days[index] && styles.selectedDayText]}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Delete Button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>删除闹钟</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  saveButton: {
    padding: 5,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
  },
  content: {
    paddingHorizontal: 20,
    flex: 1,
  },
  timePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  timeColumn: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  timeButton: {
    padding: 10,
  },
  timeNumber: {
    fontSize: 48,
    fontWeight: '200',
    color: '#1E293B',
    textAlign: 'center',
    marginVertical: 5,
    minWidth: 80,
  },
  timeSeparator: {
    fontSize: 48,
    fontWeight: '200',
    color: '#1E293B',
    marginHorizontal: 10,
  },
  inputContainer: {
    marginBottom: 30,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 10,
  },
  textInput: {
    fontSize: 18,
    color: '#1E293B',
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedDay: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  dayText: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '500',
  },
  selectedDayText: {
    color: '#fff',
  },
  footer: {
    padding: 20,
  },
  deleteButton: {
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
  },
  deleteButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
});