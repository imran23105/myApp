// import { ScrollView, StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import Home from '@/components/Home'
// import "../../global.css"

// const index = () => {
//   return (
//     <ScrollView showsVerticalScrollIndicator={false}>
//         <View>
//       <Home/>
//     </View>
//     </ScrollView>
    
//   )
// }

// export default index

// const styles = StyleSheet.create({})

import React from 'react';
import { ScrollView, StyleSheet, View, } from 'react-native';
import Home from '@/components/Home';
import "../../global.css";
import { SafeAreaView } from 'react-native-safe-area-context';

const Index = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Home />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;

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
