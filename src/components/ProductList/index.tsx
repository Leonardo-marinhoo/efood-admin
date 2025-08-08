import { useGetProductsQuery } from "@/services/api/productsApi";
import type { ProductCategory } from "@/types/product/Category";

const ProductList = () => {
  const { data, isLoading } = useGetProductsQuery();

  const getCategories = () => {
    const categories: ProductCategory[] = [];
    data?.forEach((product) => {
      if (!categories.find((category) => category.id === product.category.id)) {
        categories.push({ ...product.category });
      }
    });
    console.log(categories);
    return categories;
  };

  if (isLoading) {
    return <div>Carregando Produtos</div>;
  }
  return (
    <>
      {getCategories()?.map((product, index) => (
        <div key={index}>{product.name}</div>
      ))}
    </>
  );
};

export default ProductList;
