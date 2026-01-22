import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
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
import { GetProductById } from './hooks/useProduct';
import ProductCustomize from './Pages/ProductCustomize';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Shop />,
      },
      { path: "/shop/products", element: <Home /> },
      {
        path: "/shop/products/:productId", element: <ProductDetails />,
        loader: ({ params }) => {
          return GetProductById(params.productId);
        },
      },
      { path: "/shop/products/customize", element: <ProductCustomize /> },
      { path: "/shop/cart", element: <CartPage /> },
      { path: "/shop/checkout", element: <Checkout /> },
    ]
  },

  {
    path: "/about",
    element: <About />
  },
  {
    path: "*",
    element: <ErrorPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
