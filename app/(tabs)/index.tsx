import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons, images } from "@/constants";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import type { JSX } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    ScrollView,
    Text,
    View,
} from "react-native";
import TrendingCard from "@/components/TrendingCard";

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingMoviesLoading,
    error: trendingMoviesError,
  } = useFetch(getTrendingMovies);

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() =>
    fetchMovies({
      query: "",
    }),
  );

  let content: JSX.Element;

  if (moviesLoading || trendingMoviesLoading) {
    content = (
      <ActivityIndicator
        size="large"
        color="#0000FF"
        className={"mt-20 self-center"}
      />
    );
  } else if (moviesError || trendingMoviesError) {
    content = (
      <Text>Error: {moviesError?.message || trendingMoviesError?.message}</Text>
    );
  } else {
    content = (
      <View className={"flex-1 mt-5"}>
        <SearchBar
          onPress={() => router.push("/search")}
          placeholder={"Search for a movie..."}
        />

        {trendingMovies && (
            <View className={"mt-10"}>
                <Text className={"text-lg text-white font-bold mt-5 mb-3"}>
                    Trending Movies
                </Text>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View className={"w-4"} />}
                    className={"mb-4 mt-3"}
                    data={trendingMovies}
                    renderItem={({ item, index }) => (
                        <TrendingCard key={index} index={index} movie={item} />
                    )}
                    keyExtractor={(item) => item.movie_id.toString()}
                />
            </View>
        )}

        <>
          <Text className={"text-lg text-white font-bold mt-5 mb-3"}>
            Latest Movies
          </Text>

          <FlatList
            data={movies}
            renderItem={({ item }) => <MovieCard {...item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{
              justifyContent: "flex-start",
              gap: 20,
              paddingRight: 5,
              marginBottom: 10,
            }}
            className={"mt-2 pb-32"}
            scrollEnabled={false}
          />
        </>
      </View>
    );
  }

  return (
    <View className={"flex-1 bg-primary"}>
      <Image source={images.bg} className={"absolute w-full z-0"} />

      <ScrollView
        className={"flex-1 px-5"}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingBottom: 10,
        }}
      >
        {/* Logo */}
        <Image source={icons.logo} className={"w-12 h-10 mt-20 mb-5 mx-auto"} />

        {/* Loading */}
        {content}
      </ScrollView>
    </View>
  );
}
