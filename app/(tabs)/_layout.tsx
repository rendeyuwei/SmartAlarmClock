import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { AddAlarmProvider } from './add-alarm-context';

export default function TabLayout() {
  return (
    <AddAlarmProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#3B82F6',
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: styles.tabBar,
          headerShown: false,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: '闹钟',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'alarm' : 'alarm-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="stopwatch"
          options={{
            title: '秒表',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'stopwatch' : 'stopwatch-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="timer"
          options={{
            title: '计时器',
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'timer' : 'timer-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="add-alarm"
          options={{
            href: null, // This hides the tab for this screen
          }}
        />
        <Tabs.Screen
          name="edit-alarm"
          options={{
            href: null, // This hides the tab for this screen
          }}
        />
      </Tabs>
    </AddAlarmProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderTopWidth: 0,
    elevation: 0,
    height: Platform.OS === 'ios' ? 80 : 60,
    paddingBottom: Platform.OS === 'ios' ? 20 : 5,
  },
});