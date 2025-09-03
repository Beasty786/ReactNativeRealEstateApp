import {View, Text, ScrollView, Image, TouchableOpacity, Alert} from "react-native";
import React from "react";
import {SafeAreaView} from "react-native-safe-area-context";


import images from '@/constants/images'
import icons from '@/constants/icons'
import { login } from "@/lib/appwrite";
import { useRouter } from "expo-router";

const SignIn = () => {
    const router = useRouter()
    const handleLogin = async () => {
        const result = await login();

        if(result) console.log('Login Success');
        else Alert.alert('Error', 'Failed to login');
    }

    const signIn= () => {
        router.push("/")
    }
    return (
        <SafeAreaView className="bg-white h-full">
            <ScrollView contentContainerClassName="h-full">
                <Image source={images.onboarding} className="w-full h-4/6" resizeMode={"contain"}/>

                <View className={"px-10"}>
                    <Text
                        className={"text-base text-center uppercase font-rubik text-black-200"}>{"Welcome to ReState"}</Text>
                    <Text className={"text-3xl font-rubik-bold text-black-300 text-center mt-2"}>
                        {"Let's Get You Closer To \n"}
                        <Text className={"text-primary-300"}>{"Your Ideal Home"}</Text>
                    </Text>
                    <Text className={"text-lg font-rubik text-black-200 text-center mt-12"}>
                        Login to ReState with Google
                    </Text>

                    <TouchableOpacity
                        onPress={signIn}
                        className={"bg-white shadow-md shadow-zinc-300 w-full py-4 mt-5 rounded-full"}
                    >
                        <View className={"flex flex-row items-center justify-center"}>
                            <Image
                                source={icons.google}
                                className={"h-5 w-5"}
                                resizeMode={"contain"}
                            />

                            <Text className={"text-lg font-rubik-medium text-black-300 ml-2"}>
                                Sign In
                            </Text>
                        </View>

                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>


    );
}

export default SignIn;