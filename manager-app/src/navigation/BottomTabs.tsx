import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import {
  DashboardScreen,
  DelinquencyScreen,
  LeadsScreen,
  MoreScreen,
  TenantSearchScreen,
} from '../screens';
import { BottomTabBar } from './BottomTabBar';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

export function BottomTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Tenants" component={TenantSearchScreen} />
      <Tab.Screen name="Leads" component={LeadsScreen} />
      <Tab.Screen name="Delinquency" component={DelinquencyScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
