import {Image, StyleSheet, Text, TextInput, View} from 'react-native';
import {icons} from "@/constants";
import React from 'react';

interface SearchBarProps {
    value?: string;
    placeholder: string;
    onPress?: () => void;
    onChangeText?: (text: string) => void;
}

const SearchBar = ({ onPress, placeholder, value, onChangeText }: SearchBarProps ) => {
  return (
      <View className={"flex-row items-center bg-dark-200 rounded-full px-5 py-4"}>
          <Image
              source={icons.search}
              className={"flex-shrink-0 mr-5 size-5"}
              resizeMode={"contain"}
              tintColor={"#AB8BFF"}
          />
          <TextInput
              onPress={onPress}
              placeholder={placeholder}
              value={value}
              onChangeText={onChangeText}
              placeholderTextColor={"#A8B5DB"}
              className={"flex-1 ml-2 text-white"}
          />
      </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {}
});