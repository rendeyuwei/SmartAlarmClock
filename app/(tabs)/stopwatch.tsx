import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StopwatchScreen() {
  const [time, setTime] = useState(0); // in milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setTime(0);
    setLaps([]);
    setIsRunning(false);
  };

  const handleLap = () => {
    setLaps([...laps, time]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Time display */}
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatTime(time)}</Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isRunning ? (
          <TouchableOpacity style={[styles.controlButton, styles.startButton]} onPress={handleStart}>
            <Ionicons name="play" size={24} color="#fff" />
            <Text style={styles.controlButtonText}>开始</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.controlButton, styles.stopButton]} onPress={handleStop}>
            <Ionicons name="stop" size={24} color="#fff" />
            <Text style={styles.controlButtonText}>停止</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          style={[styles.controlButton, styles.resetButton]} 
          onPress={handleReset}
          disabled={time === 0}
        >
          <Ionicons name="refresh" size={24} color={time === 0 ? '#CBD5E1' : '#fff'} />
          <Text style={[styles.controlButtonText, time === 0 && styles.disabledText]}>重置</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.controlButton, styles.lapButton]} 
          onPress={handleLap}
          disabled={!isRunning}
        >
          <Ionicons name="flag" size={24} color={!isRunning ? '#CBD5E1' : '#fff'} />
          <Text style={[styles.controlButtonText, !isRunning && styles.disabledText]}>计次</Text>
        </TouchableOpacity>
      </View>

      {/* Laps list */}
      <View style={styles.lapsContainer}>
        {laps.map((lapTime, index) => (
          <View key={index} style={styles.lapItem}>
            <Text style={styles.lapNumber}>计次 {index + 1}</Text>
            <Text style={styles.lapTime}>{formatTime(lapTime)}</Text>
          </View>
        )).reverse()}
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
    marginBottom: 50,
  },
  timeText: {
    fontSize: 48,
    fontWeight: '200',
    color: '#1E293B',
    fontFamily: 'monospace',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 40,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    minWidth: 80,
  },
  startButton: {
    backgroundColor: '#10B981',
  },
  stopButton: {
    backgroundColor: '#EF4444',
  },
  resetButton: {
    backgroundColor: '#3B82F6',
  },
  lapButton: {
    backgroundColor: '#8B5CF6',
  },
  controlButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  disabledText: {
    color: '#CBD5E1',
  },
  lapsContainer: {
    width: '80%',
  },
  lapItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  lapNumber: {
    color: '#64748B',
  },
  lapTime: {
    color: '#1E293B',
    fontFamily: 'monospace',
    fontSize: 16,
  },
});