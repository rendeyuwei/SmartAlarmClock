import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Alarm } from './index';

type AddAlarmContextType = {
  addAlarm: (alarm: Omit<Alarm, 'id'>) => void;
  alarms: Alarm[];
  setAlarms: React.Dispatch<React.SetStateAction<Alarm[]>>;
  toggleAlarm: (id: string) => void;
  deleteAlarm: (id: string) => void;
  updateAlarm: (id: string, updatedAlarm: Omit<Alarm, 'id'>) => void;
};

const AddAlarmContext = createContext<AddAlarmContextType | undefined>(undefined);

const initialAlarms: Alarm[] = [
  {
    id: '1',
    time: '07:30',
    title: '早上起床',
    enabled: true,
    days: [false, true, true, true, true, true, false],
  },
  {
    id: '2',
    time: '12:00',
    title: '午餐时间',
    enabled: false,
    days: [false, true, true, true, true, true, false],
  },
  {
    id: '3',
    time: '22:00',
    title: '准备睡觉',
    enabled: true,
    days: [true, true, true, true, true, true, true],
  },
];

export function AddAlarmProvider({ children }: { children: ReactNode }) {
  const [alarms, setAlarms] = useState<Alarm[]>(initialAlarms);

  // 检查AsyncStorage是否可用的辅助函数
  const isAsyncStorageAvailable = async () => {
    try {
      // 尝试一个简单的操作来验证AsyncStorage是否可用
      await AsyncStorage.setItem('test_key', 'test_value');
      await AsyncStorage.removeItem('test_key');
      return true;
    } catch (error) {
      console.warn('AsyncStorage is not available, using in-memory storage only');
      return false;
    }
  };

  // 从AsyncStorage加载闹钟数据
  useEffect(() => {
    const loadAlarms = async () => {
      try {
        // 先检查AsyncStorage是否可用
        const available = await isAsyncStorageAvailable();
        if (available) {
          const storedAlarms = await AsyncStorage.getItem('alarms');
          if (storedAlarms) {
            try {
              const parsedAlarms = JSON.parse(storedAlarms);
              // 验证解析后的数据是否为数组
              if (Array.isArray(parsedAlarms)) {
                setAlarms(parsedAlarms);
              } else {
                console.error('Stored alarms is not an array');
              }
            } catch (parseError) {
              console.error('Failed to parse stored alarms:', parseError);
              // 解析失败时保持使用初始数据
            }
          }
        }
      } catch (error) {
        console.error('Failed to load alarms:', error);
        // 出错时保持使用初始数据
      }
    };
    
    loadAlarms();
  }, []);

  // 保存闹钟数据到AsyncStorage
  const saveAlarms = async (alarmsToSave: Alarm[]) => {
    try {
      const available = await isAsyncStorageAvailable();
      if (available) {
        await AsyncStorage.setItem('alarms', JSON.stringify(alarmsToSave));
      }
    } catch (error) {
      console.error('Failed to save alarms:', error);
      // 出错时继续执行，至少保持内存中的状态更新
    }
  };

  const addAlarm = (newAlarm: Omit<Alarm, 'id'>) => {
    const alarm: Alarm = {
      ...newAlarm,
      id: Date.now().toString(),
    };
    const updatedAlarms = [...alarms, alarm];
    setAlarms(updatedAlarms);
    // 异步保存，不阻塞UI
    saveAlarms(updatedAlarms).catch(err => {
      console.error('Error saving alarms after add:', err);
    });
  };

  const toggleAlarm = (id: string) => {
    const updatedAlarms = alarms.map(alarm =>
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    );
    setAlarms(updatedAlarms);
    // 异步保存，不阻塞UI
    saveAlarms(updatedAlarms).catch(err => {
      console.error('Error saving alarms after toggle:', err);
    });
  };

  const deleteAlarm = (id: string) => {
    const updatedAlarms = alarms.filter(alarm => alarm.id !== id);
    setAlarms(updatedAlarms);
    // 异步保存，不阻塞UI
    saveAlarms(updatedAlarms).catch(err => {
      console.error('Error saving alarms after delete:', err);
    });
  };

  const updateAlarm = (id: string, updatedAlarm: Omit<Alarm, 'id'>) => {
    const updatedAlarms = alarms.map(alarm =>
      alarm.id === id ? { ...alarm, ...updatedAlarm } : alarm
    );
    setAlarms(updatedAlarms);
    // 异步保存，不阻塞UI
    saveAlarms(updatedAlarms).catch(err => {
      console.error('Error saving alarms after update:', err);
    });
  };

  return (
    <AddAlarmContext.Provider value={{ addAlarm, alarms, setAlarms, toggleAlarm, deleteAlarm, updateAlarm }}>
      {children}
    </AddAlarmContext.Provider>
  );
}

export function useAddAlarm() {
  const context = useContext(AddAlarmContext);
  if (context === undefined) {
    throw new Error('useAddAlarm must be used within an AddAlarmProvider');
  }
  return context;
}

// 添加默认导出以解决expo-router的警告
export default function AddAlarmContextScreen() {
  return null;
}