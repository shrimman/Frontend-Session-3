import { useLoaderData, Outlet } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function ProductDetails() {

  const product = useLoaderData();
  // console.log(" Product Loader data : ", product);

  return (
    <>
      <div className="m-4 ">Product Details</div>
      <ProductCard
        key={product.id}
        image={product?.thumbnail}
        id={product.id}
        name={product.title}
        price={product.price}
        category={product.category}
        quantity={product.stock}
        Cartbool={true}
        customize={true}
      />
      <Outlet context={{ product }} />
    </>
  )
}

export default ProductDetails