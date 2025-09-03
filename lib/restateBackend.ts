import React from "react";

let port : string | number = process.env.PORT || 8080;
let baseUrl: string = `http://localhost:${ port }/api`;

export interface ApiResponse<T> {
    "status": number,
    "data": T[],
    "message": string,
}

// Property URLS
export const getProperties = (): string => `${baseUrl}/properties`
export const getPropertyByID = (propertyId: number): string => `${baseUrl}/properties/${propertyId}/`
export const getPropertyByCategoryId = (categoryId: number): string => `${baseUrl}/properties/by-category/${categoryId}/`

// Categories
export const getCategories = (): string => `${baseUrl}/categories/`;


export const fetchData= async <T>(
    url: string,
    setData: React.Dispatch<React.SetStateAction<T[]>>,
    setError: React.Dispatch<React.SetStateAction<string>>,
    setLoading: React.Dispatch<React.SetStateAction<boolean>>,
) => {
    try {
        const response = await fetch(url, {method: "GET", mode: "cors"});
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.statusText}`);
        }

        const result: ApiResponse<T> = await response.json();

        if (result.status === 200) {
            setData(result.data)
        }
        else {
            throw new Error(`Api error! status: ${response.statusText}`);
        }

    }
    catch ( error ) {
        if (error instanceof Error) setError( error.message );
        else setError("Unknown error");
    }
    finally {
        setLoading(false);
    }
}