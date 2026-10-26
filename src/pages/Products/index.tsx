import { useMemo, useState } from "react";
import { FiBox, FiEdit2, FiLayers, FiPlus, FiTrash2 } from "react-icons/fi";
import Swal from "sweetalert2";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductEditor from "@/containers/ProductEditor";
import IngredientEditor from "@/containers/IngredientEditor";
import CategoryEditor from "@/containers/CategoryEditor";
import AddonEditor from "@/containers/AddonEditor";
import AddonViewer from "@/containers/AddonViewer";
import LayoutContainer from "@/layout/LayoutContainer";
import {
  useDeleteIngredientMutation,
  useGetIngredientsQuery,
} from "@/services/api/ingredientsApi";
import { useGetCategoriesQuery } from "@/services/api/productCategoriesApi";
import { useGetProductsQuery } from "@/services/api/productsApi";
import { Container } from "@/styles/globalStyles";
import type { Product } from "@/types/product";
import type { ProductCategory } from "@/types/product/Category";
import type { Ingredient } from "@/types/product/Ingredient";
import type { Category } from "@/services/api/productCategoriesApi";
import * as S from "./styles";

type OrderedProductsData = {
  category: ProductCategory;
  products: Product[];
};

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const ProductsPage = () => {
  const { data: products, isLoading } = useGetProductsQuery();
  const { data: categories, isLoading: isLoadingCategories } = useGetCategoriesQuery();
  const { data: ingredients, isLoading: loadingIngredients } = useGetIngredientsQuery();
  const [deleteIngredient] = useDeleteIngredientMutation();

  const [isModalOpen, setModalOpen] = useState(false);
  const [isIngredientEditorOpen, setIngredientEditorOpen] = useState(false);
  const [ingredientToEdit, setIngredientToEdit] = useState<Ingredient>();
  const [isAddonEditorOpen, setAddonEditorOpen] = useState(false);
  const [isAddonViewerOpen, setAddonViewerOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<ProductCategory>();
  const [editProductId, setEditProductId] = useState<number | null>(null);
  const [isCategoryEditorOpen, setCategoryEditorOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category>();

  const productsData = useMemo<OrderedProductsData[]>(() => {
    const productsByCategory: Record<number, Product[]> = {};
    products?.forEach((product) => {
      const categoryId = product.category.id;
      productsByCategory[categoryId] ??= [];
      productsByCategory[categoryId].push(product);
    });

    return categories?.map((category) => ({
      category,
      products: productsByCategory[category.id] || [],
    })) || [];
  }, [categories, products]);

  const handleOpenCategoryEditor = (category?: ProductCategory) => {
    setEditCategory(category ? {
      ...category,
      hour_control: "0",
      opening_hours: null,
      closing_hours: null,
    } : undefined);
    setCategoryEditorOpen(true);
  };

  const handleOpenProduct = (category: ProductCategory, productId: number | null = null) => {
    setModalCategory(category);
    setEditProductId(productId);
    setModalOpen(true);
  };

  const handleOpenIngredient = (ingredient?: Ingredient) => {
    setIngredientToEdit(ingredient);
    setIngredientEditorOpen(true);
  };

  const handleDeleteIngredient = async (ingredient: Ingredient) => {
    const result = await Swal.fire({
      title: "Excluir ingrediente?",
      text: `${ingredient.name} será removido do estoque e não poderá ser recuperado.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Excluir",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#B44747",
    });
    if (!result.isConfirmed) return;

    try {
      await deleteIngredient(ingredient.id).unwrap();
      await Swal.fire({ icon: "success", title: "Ingrediente excluído", showConfirmButton: false, timer: 900 });
    } catch {
      await Swal.fire({
        icon: "error",
        title: "Não foi possível excluir",
        text: "Verifique se o ingrediente está vinculado a algum produto.",
      });
    }
  };

  return (
    <LayoutContainer>
      {isModalOpen && modalCategory && (
        <ProductEditor onClose={() => setModalOpen(false)} category={modalCategory} productId={editProductId} />
      )}
      {isAddonViewerOpen && (
        <AddonViewer
          onClose={() => setAddonViewerOpen(false)}
          onOpenAddonEditor={() => { setAddonEditorOpen(true); setAddonViewerOpen(false); }}
        />
      )}
      {isAddonEditorOpen && <AddonEditor onClose={() => setAddonEditorOpen(false)} />}
      {isIngredientEditorOpen && (
        <IngredientEditor onClose={() => setIngredientEditorOpen(false)} EditIngredient={ingredientToEdit} />
      )}
      {isCategoryEditorOpen && (
        <CategoryEditor onClose={() => setCategoryEditorOpen(false)} category={editCategory} />
      )}

      <Container>
        <S.PageIntro>
          <div>
            <S.Eyebrow>Gestão do cardápio</S.Eyebrow>
            <S.PageTitle>Produtos</S.PageTitle>
            <S.PageDescription>
              Organize o que aparece no cardápio e acompanhe os ingredientes usados na operação.
            </S.PageDescription>
          </div>
          <S.SecondaryAction type="button" onClick={() => setAddonViewerOpen(true)}>
            <FiLayers /> Grupos e adicionais
          </S.SecondaryAction>
        </S.PageIntro>

        <Tabs defaultValue="catalog" className="w-full !flex-col gap-0">
          <S.TabsBar>
            <TabsList variant="line" className="h-auto w-full justify-start gap-7 border-b border-[#deddd7] p-0">
              <TabsTrigger
                value="catalog"
                className="flex-none rounded-none px-0 pb-3 pt-1 text-[14px] font-medium text-[#777973] after:bottom-0 after:bg-[#1c211f] data-active:text-[#1c211f] data-[state=active]:text-[#1c211f]"
              >
                Produtos e categorias
              </TabsTrigger>
              <TabsTrigger
                value="ingredients"
                className="flex-none rounded-none px-0 pb-3 pt-1 text-[14px] font-medium text-[#777973] after:bottom-0 after:bg-[#1c211f] data-active:text-[#1c211f] data-[state=active]:text-[#1c211f]"
              >
                Ingredientes e estoque
              </TabsTrigger>
            </TabsList>
          </S.TabsBar>

          <TabsContent value="catalog" className="pt-7">
            <S.SectionToolbar>
              <div>
                <S.SectionTitle>Seu cardápio</S.SectionTitle>
                <S.SectionHint>{categories?.length || 0} categorias · {products?.length || 0} produtos</S.SectionHint>
              </div>
              <S.PrimaryAction type="button" onClick={() => handleOpenCategoryEditor()}>
                <FiPlus /> Nova categoria
              </S.PrimaryAction>
            </S.SectionToolbar>

            {isLoading || isLoadingCategories ? (
              <S.LoadingGrid aria-label="Carregando produtos">
                {Array.from({ length: 6 }).map((_, index) => <span key={index} />)}
              </S.LoadingGrid>
            ) : productsData.length === 0 ? (
              <S.EmptyState>
                <FiBox /><strong>Seu cardápio ainda está vazio</strong>
                <p>Crie uma categoria para começar a cadastrar os produtos.</p>
                <S.PrimaryAction type="button" onClick={() => handleOpenCategoryEditor()}><FiPlus /> Nova categoria</S.PrimaryAction>
              </S.EmptyState>
            ) : (
              <S.CategoriesContainer>
                {productsData.map(({ category, products: categoryProducts }) => (
                  <S.CategorySection key={category.id}>
                    <S.CategoryHeader>
                      <S.CategoryIdentity>
                        {category.icon_image ? <img src={category.icon_image} alt="" /> : <FiLayers />}
                        <div>
                          <S.CategoryName>{category.name}</S.CategoryName>
                          <S.CategoryCount>{categoryProducts.length} {categoryProducts.length === 1 ? "produto" : "produtos"}</S.CategoryCount>
                        </div>
                      </S.CategoryIdentity>
                      <S.TextAction type="button" onClick={() => handleOpenCategoryEditor(category)}>
                        <FiEdit2 /> Editar categoria
                      </S.TextAction>
                    </S.CategoryHeader>

                    <S.ProductsGrid>
                      {categoryProducts.map((product) => {
                        const price = Number(product.price);
                        const cost = Number(product.cost_per_unit || 0);
                        const margin = price > 0 ? ((price - cost) / price) * 100 : 0;
                        return (
                          <S.ProductCard type="button" key={product.id} onClick={() => handleOpenProduct(category, product.id)}>
                            <S.ProductThumbnail>
                              {product.thumbnail ? <img src={product.thumbnail} alt={product.name} /> : <FiBox />}
                              <S.EditBadge><FiEdit2 /> Editar</S.EditBadge>
                            </S.ProductThumbnail>
                            <S.ProductBody>
                              <S.ProductName>{product.name}</S.ProductName>
                              <S.ProductDescription>{product.description || "Sem descrição cadastrada."}</S.ProductDescription>
                              <S.ProductFooter>
                                <strong>{money.format(price)}</strong>
                                {cost > 0 && <span>{margin.toFixed(0)}% margem</span>}
                              </S.ProductFooter>
                            </S.ProductBody>
                          </S.ProductCard>
                        );
                      })}
                      <S.AddProductCard type="button" onClick={() => handleOpenProduct(category)}>
                        <FiPlus /><strong>Novo produto</strong><span>Adicionar em {category.name}</span>
                      </S.AddProductCard>
                    </S.ProductsGrid>
                  </S.CategorySection>
                ))}
              </S.CategoriesContainer>
            )}
          </TabsContent>

          <TabsContent value="ingredients" className="pt-7">
            <S.SectionToolbar>
              <div>
                <S.SectionTitle>Ingredientes e estoque</S.SectionTitle>
                <S.SectionHint>Cadastre matérias-primas, unidades, custos e saldo disponível.</S.SectionHint>
              </div>
              <S.PrimaryAction type="button" onClick={() => handleOpenIngredient()}><FiPlus /> Novo ingrediente</S.PrimaryAction>
            </S.SectionToolbar>

            {loadingIngredients ? (
              <S.LoadingGrid aria-label="Carregando ingredientes">
                {Array.from({ length: 4 }).map((_, index) => <span key={index} />)}
              </S.LoadingGrid>
            ) : !ingredients?.length ? (
              <S.EmptyState>
                <FiBox /><strong>Nenhum ingrediente cadastrado</strong>
                <p>Comece pelos itens usados com mais frequência na cozinha.</p>
                <S.PrimaryAction type="button" onClick={() => handleOpenIngredient()}><FiPlus /> Novo ingrediente</S.PrimaryAction>
              </S.EmptyState>
            ) : (
              <S.IngredientsGrid>
                {ingredients.map((ingredient) => (
                  <S.IngredientCard key={ingredient.id}>
                    <S.IngredientImage>
                      {ingredient.thumbnail ? <img src={ingredient.thumbnail} alt={ingredient.name} /> : <FiBox />}
                    </S.IngredientImage>
                    <S.IngredientContent>
                      <div>
                        <strong>{ingredient.name}</strong>
                        <span>Custo {money.format(Number(ingredient.unit_price))} / {ingredient.unit}</span>
                      </div>
                      <S.StockLine><span>Estoque atual</span><strong>{ingredient.stock_quantity} {ingredient.unit}</strong></S.StockLine>
                      <S.CardActions>
                        <button type="button" onClick={() => handleOpenIngredient(ingredient)}><FiEdit2 /> Editar</button>
                        <button type="button" aria-label={`Excluir ${ingredient.name}`} onClick={() => handleDeleteIngredient(ingredient)}><FiTrash2 /></button>
                      </S.CardActions>
                    </S.IngredientContent>
                  </S.IngredientCard>
                ))}
              </S.IngredientsGrid>
            )}
          </TabsContent>
        </Tabs>
      </Container>
    </LayoutContainer>
  );
};

export default ProductsPage;
