import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image';
import { ScrollView } from 'react-native';

const brands = [
  { name: "Apple", image: require("../assets/laptops/apple.png") },
  { name: "Samsung", image: require("../assets/samsung.png") },
  { name: "Huawei", image: require("../assets/huwai.png") },
  { name: "Nokia", image: require("../assets/nokia.png") },
  { name: "Xiaomi", image: require("../assets/oppo.png") },
  { name: "Apple", image: require("../assets/apple.png") },
  { name: "Samsung", image: require("../assets/samsung.png") },
  { name: "Huawei", image: require("../assets/huwai.png") },
  { name: "Nokia", image: require("../assets/nokia.png") },
  { name: "Xiaomi", image: require("../assets/oppo.png") },
  { name: "Apple", image: require("../assets/apple.png") },
  { name: "Samsung", image: require("../assets/samsung.png") },
  { name: "Huawei", image: require("../assets/huwai.png") },
  { name: "Nokia", image: require("../assets/nokia.png") },
  { name: "Xiaomi", image: require("../assets/oppo.png") },

];

const laptops = [
  { name: "Apple", image: require("../assets/laptops/apple.png") },
  { name: "Asus", image: require("../assets/laptops/asus.png") },
  { name: "Lenovo", image: require("../assets/laptops/lenovo.png") },
  { name: "Dell", image: require("../assets/laptops/dell.png") },
];

const Brands = () => {
  return (
    <>
     <View className='flex flex-row justify-around mt-3'>
        <TouchableOpacity>
            <Ionicons name="arrow-forward-circle" size={28} color="black" />
        </TouchableOpacity>
        <Text className='font-bold text-xl'>
            Phones
        </Text>
    </View>

    <View className='mt-3'>
        <Text className='font-semibold'>
            Brands
        </Text>

        {/* <ScrollView horizontal showsHorizontalScrollIndicator={false}>

            {brands.map((brand,index)=>(
                <View key={index}>
                    <View>
                        <Image source={brand.image} className='h-[25] w-[25]'/>
                    </View>
                    <Text>
                        {brand.name}
                    </Text>

                </View>
            ))}
        </ScrollView> */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {brands.map((brand, index) => (
          <TouchableOpacity  className="items-center mr-4">
            <View key={index} className="w-16 h-16 rounded-full bg-black justify-center items-center mt-5">
              <Image
                source={brand.image}
                className="w-[40] h-[25]"
                contentFit='contain'
              />
            </View>
            <Text className="text-black text-xs mt-2">{brand.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>


        {/* kits */}
      <View className="mt-8">
        <Text className="font-semibold mb-3">Laptops</Text>

        <ScrollView horizontal showsVerticalScrollIndicator={false}>
        <View className="flex flex-row flex-wrap justify-between px-4">
            {laptops.map((laptop, index) => (
            <View
                key={index}
                className="h-[250px] w-[250] mx-4 bg-black rounded-2xl mb-5 items-center justify-center"
            >
                <Image
                source={laptop.image}
                className="h-[150px] w-[150px]"
                contentFit="contain"
                />
                <Text className="text-white text-lg mt-3 font-semibold">
                {laptop.name}
                </Text>
            </View>
            ))}
        </View>
        </ScrollView>

    </View>


    </View>
    </>
   
  )
}

export default Brands

const styles = StyleSheet.create({})