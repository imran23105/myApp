import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import Brands from './Brands'
import OtheBuy from './OtheBuy'
import { ScrollView } from 'react-native';

const Home = () => {
  return (
    <>
      <View className="flex-1 bg-white">
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <View className="flex-row items-center bg-black rounded-xl px-4 py-2 mx-4 mt-4">
            <TextInput
              placeholder="Search"
              placeholderTextColor="#aaa"
              className="flex-1 text-white text-base"
            />
            <TouchableOpacity>
              <Ionicons name="search" size={22} color="white" />
            </TouchableOpacity>
          </View>
          <Brands />
          <OtheBuy/>
        </ScrollView>
      </View>
    </>
  )
}

export default Home

const styles = StyleSheet.create({})
