import {ActivityIndicator, FlatList, Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {icons, images} from "@/constants";
import MovieCard from "@/components/MovieCard";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import SearchBar from "@/components/SearchBar";
import {updateSearchCount} from "@/services/appwrite";

const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const router = useRouter();

    const {
        data: movies,
        loading: moviesLoading,
        error: moviesError,
        refetch: loadMovies,
        reset
    } = useFetch(() => fetchMovies({
        query: searchTerm,
    }), false);

    // Debouncing for performance
    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchTerm?.trim()) {
                await loadMovies();
            } else {
                reset();
            }
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    useEffect(() => {
        if(movies?.length > 0 && movies?.[0]) {
            updateSearchCount(searchTerm, movies[0]);
        }
    }, [movies]);

    return (
      <View className={"flex-1 bg-primary"}>
          <Image source={images.bg} className={"flex-1 absolute w-full z-0"} resizeMode={"cover"} />

          <FlatList
              data={movies}
              renderItem={({ item }) => <MovieCard {...item} />}
              keyExtractor={(item) => item.id.toString()}
              className={"px-5"}
              numColumns={3}
              columnWrapperStyle={{
                  justifyContent: "center",
                  gap: 16,
                  marginVertical: 16
              }}
              contentContainerStyle={{ paddingBottom: 100 }}
              ListHeaderComponent={
                <>
                    <View className={"w-full flex-row justify-center items-center mt-20"}>
                        <Image source={icons.logo} className={"w-12 h-10"} />
                    </View>

                    <View className={"my-5"}>
                        <SearchBar
                            placeholder={"Find movies..."}
                            value={searchTerm}
                            onChangeText={(text: string) => setSearchTerm(text)}
                        />
                    </View>

                    {moviesLoading && (
                        <ActivityIndicator size={"large"} color={"#0000FF"} className={"my-3"} />
                    )}

                    {moviesError && (
                        <Text className={"text-red-500 px-5 py-3"}>
                            Error: {moviesError.message}
                        </Text>
                    )}

                    {!moviesLoading && !moviesError && searchTerm.trim()?.length > 0 && (
                        <Text className={"text-xl text-white font-bold"}>
                            Search results for{' '}
                            <Text className={"text-accent"}>{searchTerm}</Text>
                        </Text>
                    )}
                </>
              }
              ListEmptyComponent={
                !moviesLoading && !moviesError ? (
                    <View className={"mt-10 px-5"}>
                        <Text className={"text-center text-gray-500"}>
                            {searchTerm.trim() ? 'No movies found!' : ''}
                        </Text>
                    </View>
                ) : null
              }
          />
      </View>
    );
};

export default Search;

const styles = StyleSheet.create({
  container: {}
});
