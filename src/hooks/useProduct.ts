import { AxiosInstance } from '../lib/api';

export async function getCategories() {

    const response = await AxiosInstance.get(`products/category-list`);
    const categories = response.data;
    return categories;
}

export async function FetchProducts(searchCategory?: string) {
    try {

        if (searchCategory && searchCategory !== 'All') {
            const response = await AxiosInstance.get(`/products/category/` + encodeURIComponent(searchCategory));
            const products = response.data.products
            return products;
        }
        else {
            const response = await AxiosInstance.get(`/products`);
            const products = response.data.products
            return products;
        }

    }
    catch (error) {
        console.log("FAILED TO FETCH DATA : ", error);
    }
}

export async function SearchProductsByName(query: string) {
    try {
        console.log("Trying");

        const response = await AxiosInstance.get('/products/search?q=' + encodeURIComponent(query));
        return response.data.products;
    } catch (error) {
        console.log("FAILED TO SEARCH PRODUCTS : ", error);
    }
}

export async function GetProductById(productId: string) {
    try {
        const response = await AxiosInstance.get(`/products/${productId}`);
        return response.data;
    } catch (error) {
        console.log("FAILED TO FETCH PRODUCT BY ID : ", error);
    }
}