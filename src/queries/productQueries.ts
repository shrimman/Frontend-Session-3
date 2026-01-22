import { useQuery } from '@tanstack/react-query';
import { AxiosInstance } from '../lib/api';

export const productApi = {
    getCategories: async () => {
        const response = await AxiosInstance.get('products/category-list');
        return response.data;
    },

    fetchProducts: async (searchCategory?: string) => {
        if (searchCategory && searchCategory !== 'All') {
            const response = await AxiosInstance.get(`/products/category/${encodeURIComponent(searchCategory)}`);
            return response.data.products;
        } else {
            const response = await AxiosInstance.get('/products');
            return response.data.products;
        }
    },

    searchProductsByName: async (query: string) => {
        const response = await AxiosInstance.get(`/products/search?q=${encodeURIComponent(query)}`);
        return response.data.products;
    },

    getProductById: async (productId: string) => {
        const response = await AxiosInstance.get(`/products/${productId}`);
        return response.data;
    },
};

export const useCategories = () => {
    return useQuery({
        queryKey: ['categories'],
        queryFn: productApi.getCategories,
    });
};

export const useProducts = (searchCategory?: string) => {
    return useQuery({
        queryKey: ['products', searchCategory],
        queryFn: () => productApi.fetchProducts(searchCategory),
    });
};

export const useSearchProducts = (query: string, enabled: boolean = false) => {
    return useQuery({
        queryKey: ['products', 'search', query],
        queryFn: () => productApi.searchProductsByName(query),
        enabled: enabled && query.length > 0,
    });
};

export const useProductById = (productId: string) => {
    return useQuery({
        queryKey: ['product', productId],
        queryFn: () => productApi.getProductById(productId),
        enabled: !!productId,
    });
};
