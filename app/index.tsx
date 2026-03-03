import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from '@/.expo/types/router';

export default function index() {
    const router = useRouter();

  return (
    <SafeAreaView>
      <View>
        <TouchableOpacity>
        <Text>index</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}