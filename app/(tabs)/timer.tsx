import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TimerScreen() {
  const [timeLeft, setTimeLeft] = useState(300000); // 5 minutes in milliseconds
  const [initialTime, setInitialTime] = useState(300000);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 10) {
            clearInterval(intervalRef.current as NodeJS.Timeout);
            setIsRunning(false);
            // Timer finished - could trigger notification here
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.ceil(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(initialTime);
  };

  const increaseTime = (amount: number) => {
    if (!isRunning) {
      const newTime = timeLeft + amount;
      setTimeLeft(newTime);
      setInitialTime(newTime);
    }
  };

  const decreaseTime = (amount: number) => {
    if (!isRunning && timeLeft > amount) {
      const newTime = timeLeft - amount;
      setTimeLeft(newTime);
      setInitialTime(newTime);
    }
  };

  const presetTimes = [
    { label: '1分钟', value: 60000 },
    { label: '5分钟', value: 300000 },
    { label: '10分钟', value: 600000 },
    { label: '15分钟', value: 900000 },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Time display */}
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
      </View>

      {/* Preset times */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.presetContainer}
        contentContainerStyle={styles.presetContent}
      >
        {presetTimes.map((preset) => (
          <TouchableOpacity
            key={preset.value}
            style={[
              styles.presetButton,
              initialTime === preset.value && styles.selectedPreset
            ]}
            onPress={() => {
              if (!isRunning) {
                setTimeLeft(preset.value);
                setInitialTime(preset.value);
              }
            }}
          >
            <Text style={[
              styles.presetText,
              initialTime === preset.value && styles.selectedPresetText
            ]}>
              {preset.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Adjust time */}
      <View style={styles.adjustContainer}>
        <TouchableOpacity 
          style={styles.adjustButton} 
          onPress={() => decreaseTime(60000)}
          disabled={isRunning || timeLeft <= 60000}
        >
          <Ionicons 
            name="remove" 
            size={24} 
            color={isRunning || timeLeft <= 60000 ? '#CBD5E1' : '#3B82F6'} 
          />
        </TouchableOpacity>
        
        <Text style={styles.adjustLabel}>分钟</Text>
        
        <TouchableOpacity 
          style={styles.adjustButton} 
          onPress={() => increaseTime(60000)}
          disabled={isRunning}
        >
          <Ionicons 
            name="add" 
            size={24} 
            color={isRunning ? '#CBD5E1' : '#3B82F6'} 
          />
        </TouchableOpacity>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isRunning ? (
          <TouchableOpacity 
            style={[styles.controlButton, styles.startButton]} 
            onPress={handleStart}
            disabled={timeLeft === 0}
          >
            <Ionicons 
              name="play" 
              size={24} 
              color={timeLeft === 0 ? '#CBD5E1' : '#fff'} 
            />
            <Text style={[styles.controlButtonText, timeLeft === 0 && styles.disabledText]}>
              开始
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.controlButton, styles.pauseButton]} onPress={handlePause}>
            <Ionicons name="pause" size={24} color="#fff" />
            <Text style={styles.controlButtonText}>暂停</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          style={[styles.controlButton, styles.resetButton]} 
          onPress={handleReset}
          disabled={timeLeft === initialTime && !isRunning}
        >
          <Ionicons 
            name="refresh" 
            size={24} 
            color={timeLeft === initialTime && !isRunning ? '#CBD5E1' : '#fff'} 
          />
          <Text style={[styles.controlButtonText, timeLeft === initialTime && !isRunning && styles.disabledText]}>
            重置
          </Text>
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
    alignItems: 'center',
  },
  timeContainer: {
    marginBottom: 30,
  },
  timeText: {
    fontSize: 48,
    fontWeight: '200',
    color: '#1E293B',
    fontFamily: 'monospace',
  },
  presetContainer: {
    marginBottom: 30,
    maxHeight: 50,
  },
  presetContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  presetButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedPreset: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  presetText: {
    color: '#64748B',
    fontWeight: '500',
  },
  selectedPresetText: {
    color: '#fff',
  },
  adjustContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  adjustButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  adjustLabel: {
    marginHorizontal: 20,
    fontSize: 18,
    fontWeight: '500',
    color: '#1E293B',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    minWidth: 100,
  },
  startButton: {
    backgroundColor: '#10B981',
  },
  pauseButton: {
    backgroundColor: '#F59E0B',
  },
  resetButton: {
    backgroundColor: '#3B82F6',
  },
  controlButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  disabledText: {
    color: '#CBD5E1',
  },
});