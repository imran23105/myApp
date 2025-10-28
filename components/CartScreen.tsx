import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, Image ,  } from "react-native";

const CartScreen = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Laptop1", price: 750, qty: 1, image: require("../assets/apple.png") },
    { id: 2, name: "Laptop2", price: 1550, qty: 1, image: require("../assets/apple.png") },
    { id: 3, name: "Laptop3", price: 8550, qty: 1, image: require("../assets/apple.png") },
    
  ]);

  const increment = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View className="flex-1 bg-white px-4 pt-10">
      <Text className="text-black text-xl font-semibold text-center mb-4">
        My cart
      </Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="flex-row items-center mb-4 bg-black p-3 rounded-2xl">
            <Image source={item.image} className="w-16 h-16 rounded-xl mr-3" />
            <View className="flex-1">
              <Text className="text-white text-base">{item.name}</Text>
              <Text className="text-gray-400">${item.price}</Text>
            </View>

            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => decrement(item.id)}
                className="bg-[#334155] w-8 h-8 rounded-md items-center justify-center"
              >
                <Text className="text-white text-lg font-bold">-</Text>
              </TouchableOpacity>

              <Text className="text-white text-lg mx-3">{item.qty}</Text>

              <TouchableOpacity
                onPress={() => increment(item.id)}
                className="bg-[#334155] w-8 h-8 rounded-md items-center justify-center"
              >
                <Text className="text-white text-lg font-bold">+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View className="bg-black p-4 rounded-2xl mb-4">
        <Text className="text-gray-400 text-lg">Total</Text>
        <Text className="text-white text-2xl font-semibold">${total}</Text>
      </View>
      <TouchableOpacity className="bg-[#3b82f6] p-4 rounded-2xl items-center">
        <Text className="text-white text-lg font-semibold">PAY NOW</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartScreen;
