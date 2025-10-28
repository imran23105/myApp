import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import {Ionicons} from "@expo/vector-icons"

const _layout = () => {
  return (
        <Tabs screenOptions={{headerShown:false}}>
            <Tabs.Screen
                name="index"
                options={{
                    title:"",
                    tabBarIcon:({})=>(
                        <Ionicons name='home' size={28} color={"black"}/>
                    )
                }}
            />
             <Tabs.Screen
                name="cart"
                options={{
                    title:"",
                    tabBarIcon:({})=>(
                        <Ionicons name='cart' size={28} color={"black"}/>
                    )
                }}
            />
        </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})