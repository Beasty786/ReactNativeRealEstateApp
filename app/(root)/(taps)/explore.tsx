import {FlatList, Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import images from "@/constants/images";
import icons from "@/constants/icons";
import Search from "@/components/Search";
import {Card, FeaturedCard} from "@/components/Cards";
import Filters from "@/components/Filters";
import {router} from "expo-router";

export default function Explore() {
    const properties = [1, 2, 3, 4, 5];
    return (
        <SafeAreaView className={"bg-white h-full"}>
            <FlatList
                data={properties}
                renderItem={ ({item}) => <Card />}
                keyExtractor={(item) => item.toString()}
                numColumns={2}
                contentContainerClassName={"pb-32"}
                columnWrapperClassName={"flex gap-5 px-5"}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                   <View className="px-5">
                       <View className="flex flex-row items-center justify-between mt-5">
                           <TouchableOpacity onPress={() => router.back()} className="flex flex-row bg-primary-200 rounded-full size-11 items-center justify-center">
                                <Image source={icons.backArrow} className="size-5"/>
                           </TouchableOpacity>
                            <Text className="text-base mr-2 text-center font-rubik-medium text-black-300"> Search for your ideal home</Text>
                           <Image source={icons.bell} className={"size-5"}/>
                       </View>

                        <Search />

                       <View className="mt-5">
                           <Filters />
                            <Text className="text-xl font-rubik-bold text-black-300 mt-5" > Found {properties.length} properties</Text>
                       </View>
                   </View>
                }
            />

        </SafeAreaView>
    );
}
