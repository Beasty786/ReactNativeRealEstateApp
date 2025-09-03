import {FlatList, Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import images from "@/constants/images";
import icons from "@/constants/icons";
import Search from "@/components/Search";
import {Card, FeaturedCard} from "@/components/Cards";
import Filters from "@/components/Filters";
import {router, useLocalSearchParams} from "expo-router";
import {useEffect} from "react";
import NoResults from "@/components/NoResults";



export default function Index() {
  const params = useLocalSearchParams<{query?: string; filter?: string}>();
  //   get latest 5 properties

  //   get all properties given the filter above in the params

    // The use effect will be called every time the filter and the query changes
    useEffect(()=> {
    //     call the query to fetch the data to be displayed here
    }, [params.filter, params.query])

    const handleCardPress = (id: string) => router.push(`/properties/${id}`)
  return (
    <SafeAreaView className={"bg-white h-full"}>
        <FlatList
            data={[1]}
            renderItem={ ({item}) => <Card onPress={() => handleCardPress("1")} />}
            keyExtractor={(item) => item.toString()}
            numColumns={2}
            contentContainerClassName={"pb-32"}
            columnWrapperClassName={"flex gap-5 px-5"}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
             <NoResults />
            }
            ListHeaderComponent={
                <View className={"px-5"}>
                        {/*Header section*/}
                        <View className={"flex flex-row items-center justify-between mt-5"}>
                            <View className={"flex flex-row"}>
                                <Image  source={images.shameel} className={"size-12 rounded-full"}/>

                                <View className={"flex flex-col items-start ml-2 justify-center"}>
                                    <Text className={"text-xs font-rubik text-black-100"}>Good Morning</Text>
                                    <Text className={"text-base font-rubik-medium text-black-300"}>Shameel</Text>
                                </View>
                            </View>
                            <Image source={icons.bell}  className={"size-6"}/>
                        </View>

                        {/* Search Bar*/}
                        <Search />

                        {/* Feature section */}
                        <View className={"my-5"}>
                            <View className={"flex flex-row items-center justify-between" }>
                                <Text className={"text-xl font-rubik-bold text-black-300"}> Featured </Text>
                                <TouchableOpacity>
                                    <Text className={"text-base font-rubik-bold text-primary-300"}>See All</Text>
                                </TouchableOpacity>
                            </View>

                            {/*TODO: render conditionally, on condition that featured property exist*/}
                            <FlatList
                                data={[1,2,3]}
                                horizontal={true}
                                contentContainerClassName={"flex gap-5 mt-5"}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={  item => item.toString()}
                                bounces={false}
                                renderItem={({item}) => <FeaturedCard/>}

                            />
                        </View>

                        {/* Filter Section */}
                        <Filters />
                    </View>
            }
        />

    </SafeAreaView>
  );
}
