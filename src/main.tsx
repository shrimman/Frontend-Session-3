import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Layout from "./layout/Publiclayout";
import CartPage from './Pages/Cart';
import Checkout from './Pages/Checkout';
import Shop from './Pages/Shop';
import About from './Pages/About';
import Home from './Pages/Products';
import ProductDetails from './Pages/ProductDetails';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import ErrorPage from './Pages/ErrorPage';
import { productApi } from './queries/productQueries';
import ProductCustomize from './Pages/ProductCustomize';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Shop />,
      },
      {
        path: "shop",
        children: [
          { path: "products", element: <Home /> },
          {
            path: "product/:productId",
            element: <ProductDetails />,
            loader: ({ params }) => {
              return productApi.getProductById(params.productId!);
            },
            children: [
              {
                path: "customize",
                element: <ProductCustomize />,
              },
            ],
          },
          { path: "cart", element: <CartPage /> },
          { path: "checkout", element: <Checkout /> },
        ],
      },
      {
        path: "about",
        element: <About />,
      },
    ],
    errorElement: <ErrorPage />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
      {/* <ReactQueryDevtools /> */}
    </QueryClientProvider>
  </StrictMode>,
)
