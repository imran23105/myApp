import React from 'react';
import { ScrollView, StyleSheet,  View } from 'react-native';
import CartScreen from '@/components/CartScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const Cart = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <CartScreen />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff', 
  },
  container: {
    flex: 1,
    paddingHorizontal: 16, 
  },
});
