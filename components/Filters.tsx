import { categoryProp } from "@/lib/model";
import { fetchData, getCategories } from "@/lib/restateBackend";
import { router } from "expo-router";
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';


const Filters = () => {
    const [defaultCategory, setDefaultCategory] = useState<categoryProp>()
    const [categories, setCategories] = useState<categoryProp[]>([])
    const [error, setError] = useState<string>("")
    const [loading, setLoading] = useState(true)

    const  [selectedCategory, setSelectedCategory] = useState<categoryProp>()

    useEffect(() => {
        fetchData<categoryProp>(getCategories(), setCategories, setError, setLoading)
    }, []);
    
    useEffect(() => {
        const cat = categories.filter(cat => cat.id === 9)[0]        
        setDefaultCategory(cat)
        setSelectedCategory(cat)
    }, [categories])

    const handleCategory = (cat: categoryProp) => {
        if (selectedCategory === cat){
            setSelectedCategory(defaultCategory)
            router.setParams({filter: defaultCategory?.id})
            return
        }
        setSelectedCategory(cat);
        router.setParams({filter: cat.id})

    }
    if (loading) {
        return <Text>Loading categories...</Text>;
    }

    if (error) {
        return <Text>Error: {error}</Text>;
    }
    
    if (selectedCategory)
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className={"mt-3 mb-2"}>
            {  
                categories.sort((a,b) => a.name.localeCompare(b.name)).map((category, index) => (
                    <TouchableOpacity
                        onPress={() => handleCategory(category)}
                        key={index}
                        className={`flex flex-col items-start mr-4 px-4 py-2 rounded-full ${selectedCategory === category? 'bg-primary-300' : 'bg-primary-100 border border-primary-200'}` }>
                        <Text className={` text-sm ${selectedCategory === category? 'text-white font-rubik-bold mt-0.5' : ' text-black-300 font-rubik'}`}>{category.name}</Text>
                    </TouchableOpacity>
                ))
            } 

        </ScrollView>   
    )
}
export default Filters
