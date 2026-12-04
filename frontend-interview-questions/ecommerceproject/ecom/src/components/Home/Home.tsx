import Navbar from "../Navbar/Navbar.js";
import Products from "../Products/Products.js";
import { useFetch } from "../../hooks/useFetch.js";
import { useAddProduct } from "../../hooks/useAddProduct.js";
const Home = () => {
const { loading, error, products} = useFetch();
const addProductMutation = useAddProduct();

// addProductMutation.mutate() — triggers the POST request.
// addProductMutation.isPending — tells us whether the request is in progress.
// addProductMutation.isSuccess — tells us whether it succeeded.
// addProductMutation.isError — tells us whether it failed.

{addProductMutation.isPending && <p>Adding product...</p>}
{addProductMutation.isSuccess && <p>Product added successfully!</p>}
{addProductMutation.isError && (
  <p>Something went wrong: {addProductMutation.error.message}</p>
)}

const handleAddProduct = () => {
  addProductMutation.mutate({
    id: 21,
    title: "Test Product",
    price: 500,
    description: "Testing useMutation",
    category: "electronics",
    image: "test.jpg",
    rating: {
      rate: 4.5,
      count: 10,
    },
  });
};
  if (loading) return <>Loading..</>;
  if (error) return <>No products found..</>;
 
  return (
    <>

    {/*************to test query invalidation***********  */}
    {/* <button onClick={refreshProducts}>
        Refresh Products
        </button> */}

      <Navbar />
      <button onClick={handleAddProduct}>
          Add Test Product
      </button>
      <Products products={products} />
    </>
  );
};

export default Home;
