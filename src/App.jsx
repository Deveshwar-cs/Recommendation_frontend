import SearchBox from "./components/SearchBox";
import ProductList from "./components/ProductList";

import {getRecommendations} from "./services/recommendationApi";
import {useState} from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    try {
      setLoading(true);

      const data = await getRecommendations(query);

      setProducts(data.products);
    } catch (error) {
      console.error(error);

      alert("Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>AI Product Recommendation System</h1>

      <SearchBox onSearch={handleSearch} loading={loading} />

      <hr />

      <ProductList products={products} />
    </div>
  );
};

export default App;
