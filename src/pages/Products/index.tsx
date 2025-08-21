import { useGetProductsQuery } from "@/services/api/productsApi";
import { useGetCategoriesQuery } from "@/services/api/productCategoriesApi";
import { Container } from "@/styles/globalStyles";
import type { ProductCategory } from "@/types/product/Category";
import type { Category } from "@/services/api/productCategoriesApi";
import { IoIosAddCircle } from "react-icons/io";
import LayoutContainer from "@/layout/LayoutContainer";
import PageHero from "@/layout/PageHero";
import * as S from "./styles";
import ProductEditor from "@/containers/ProductEditor";
import IngredientEditor from "@/containers/IngredientEditor";
import IngredientViewer from "@/containers/IngredientViewer";
import CategoryEditor from "@/containers/CategoryEditor";
import AddonEditor from "@/containers/AddonEditor";
import AddonViewer from "@/containers/AddonViewer";
import { useState } from "react";
import type { Product } from "@/types/product";
import type { Ingredient } from "@/types/product/Ingredient";
import { set } from "date-fns";

type OrderedProductsData = {
  category: ProductCategory;
  products: Product[];
};

const ProductsPage = () => {
  const [isIngredientViewerOpen, setIngredientViewerOpen] =
    useState<boolean>(false);
  const { data: products, isLoading } = useGetProductsQuery();
  const { data: categories, isLoading: isLoadingCategories } =
    useGetCategoriesQuery();
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const [isIngredientEditorOpen, setIngredientEditorOpen] =
    useState<boolean>(false);
  const [EditIngredient, setEditIngredient] = useState<Ingredient>();
  const [isAddonEditorOpen, setAddonEditorOpen] = useState<boolean>(false);
  const [isAddonViewerOpen, setAddonViewerOpen] = useState<boolean>(false);
  const [modalCategory, setModalCategory] = useState<ProductCategory>();
  const [editProductId, setEditProductId] = useState<number | null>(null);
  const [isCategoryEditorOpen, setCategoryEditorOpen] =
    useState<boolean>(false);
  const [editCategory, setEditCategory] = useState<Category>();
  const handleOpenCategoryEditor = (category: ProductCategory) => {
    // Converter ProductCategory para Category (com valores padrão para campos obrigatórios)
    const categoryForEditor = {
      ...category,
      hour_control: "0", // valor padrão
      opening_hours: null,
      closing_hours: null,
    };
    setEditCategory(categoryForEditor);
    setCategoryEditorOpen(true);
  };

  // Mapeia produtos por categoriaId
  const productsByCategory: Record<number, Product[]> = {};
  products?.forEach((product) => {
    const categoryId = product.category.id;
    if (!productsByCategory[categoryId]) {
      productsByCategory[categoryId] = [];
    }
    productsByCategory[categoryId].push(product);
  });

  // Lista final de categorias e seus produtos
  const productsData: OrderedProductsData[] =
    categories
      ?.slice()
      .reverse()
      .map((category) => ({
        category,
        products: productsByCategory[category.id] || [],
      })) || [];

  const handleOpenModal = (category: ProductCategory) => {
    setModalCategory(category);
    setModalOpen(true);
    setEditProductId(null);
  };

  const handleEditProduct = (productId: number, category: ProductCategory) => {
    setEditProductId(productId);
    setModalCategory(category);
    setModalOpen(true);
  };

  const handleEditIngredient = (EditIngredient?: Ingredient) => {
    if (EditIngredient) {
      setIngredientEditorOpen(true);
      setEditIngredient(EditIngredient);
    } else {
      setIngredientEditorOpen(true);
      setEditIngredient(undefined);
    }
  };

  if (isLoading || isLoadingCategories) {
    return <div>Carregando Produtos e Categorias...</div>;
  }
  return (
    <LayoutContainer>
      {isModalOpen && modalCategory && (
        <ProductEditor
          onClose={() => setModalOpen(false)}
          category={modalCategory}
          productId={editProductId}
          onOpenIngredientEditor={() => setIngredientEditorOpen(true)}
        />
      )}
      {isAddonViewerOpen && (
        <AddonViewer
          onClose={() => setAddonViewerOpen(false)}
          onOpenAddonEditor={() => {
            setAddonEditorOpen(true);
            setAddonViewerOpen(false);
          }}
        />
      )}
      {isAddonEditorOpen && (
        <AddonEditor onClose={() => setAddonEditorOpen(false)} />
      )}
      {isIngredientViewerOpen && (
        <IngredientViewer
          onClose={() => setIngredientViewerOpen(false)}
          onOpenIngredientEditor={handleEditIngredient}
        />
      )}
      {isIngredientEditorOpen && (
        <IngredientEditor
          onClose={() => setIngredientEditorOpen(false)}
          EditIngredient={EditIngredient}
        />
      )}
      {isCategoryEditorOpen && (
        <CategoryEditor
          onClose={() => setCategoryEditorOpen(false)}
          category={editCategory}
        />
      )}
      <Container>
        <PageHero />
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <button
            type="button"
            style={{
              background: "#4caf50",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 16px",
              fontWeight: 500,
              cursor: "pointer",
              fontSize: 14,
            }}
            onClick={() => setAddonViewerOpen(true)}
          >
            Gerenciar Adicionais
          </button>
          <button
            type="button"
            style={{
              background: "#2196f3",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 16px",
              fontWeight: 500,
              cursor: "pointer",
              fontSize: 14,
            }}
            onClick={() => setIngredientViewerOpen(true)}
          >
            Gerenciar Insumos
          </button>
        </div>
        <S.CategoriesContainer>
          {/* Tab colapsada para criar nova categoria */}
          <S.CategoryTab>
            <S.TabHeader
              style={{ cursor: "pointer", opacity: 0.7 }}
              onClick={() => {
                setCategoryEditorOpen(true);
                setEditCategory(undefined);
              }}
            >
              <S.TabName
                style={{ color: "#aaa", display: "flex", alignItems: "center" }}
              >
                <IoIosAddCircle style={{ marginRight: 8 }} />
                Criar nova categoria
              </S.TabName>
            </S.TabHeader>
          </S.CategoryTab>
          {productsData?.map(({ category, products }) => (
            <S.CategoryTab key={category.id}>
              <S.TabHeader>
                <S.TabName>
                  {category.icon_image && (
                    <img
                      src={category.icon_image}
                      alt="icone"
                      style={{
                        width: 24,
                        height: 24,
                        objectFit: "contain",
                        marginRight: 8,
                        verticalAlign: "middle",
                      }}
                    />
                  )}
                  {category.name}
                </S.TabName>
                <S.TabQuantity>Produtos: {products.length}</S.TabQuantity>
                <button
                  style={{ marginLeft: "1rem", cursor: "pointer" }}
                  onClick={() => handleOpenCategoryEditor(category)}
                >
                  Editar Categoria
                </button>
              </S.TabHeader>
              <S.TabBody>
                {products.map((product, index) => (
                  <S.ProductCard
                    key={index}
                    onClick={() => handleEditProduct(product.id, category)}
                  >
                    <S.ProductThumbnail>
                      <img src={product.thumbnail} />
                    </S.ProductThumbnail>
                    <S.ProductBody>
                      <S.ProductName>{product.name}</S.ProductName>
                      <S.ProductDescription>
                        {product.description}
                      </S.ProductDescription>
                      <S.ProductFooter>
                        <S.PriceBadge>R$ {product.price}</S.PriceBadge>
                        {product.cost_per_unit &&
                          typeof product.cost_per_unit === "number" && (
                            <div
                              style={{
                                fontSize: "0.75rem",
                                color: "#666",
                                lineHeight: "1.2",
                              }}
                            >
                              <div>
                                Custo: R$ {product.cost_per_unit.toFixed(2)}
                              </div>
                              <div
                                style={{
                                  color: "#4caf50",
                                  fontWeight: "500",
                                  marginTop: "2px",
                                }}
                              >
                                Margem:{" "}
                                {(
                                  ((Number(product.price) -
                                    product.cost_per_unit) /
                                    Number(product.price)) *
                                  100
                                ).toFixed(1)}
                                %
                              </div>
                            </div>
                          )}
                      </S.ProductFooter>
                    </S.ProductBody>
                  </S.ProductCard>
                ))}
                <S.ProductCard onClick={() => handleOpenModal(category)}>
                  <S.ProductPlaceholder>
                    <IoIosAddCircle />
                    Adicionar Produto
                  </S.ProductPlaceholder>
                </S.ProductCard>
              </S.TabBody>
            </S.CategoryTab>
          ))}
        </S.CategoriesContainer>
      </Container>
    </LayoutContainer>
  );
};

export default ProductsPage;
