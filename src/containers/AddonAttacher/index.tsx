import * as S from "../AddonEditor/styles";
import { IoClose } from "react-icons/io5";
import React from "react";
import {
  useGetAddonsQuery,
  useAttachAddonToProductMutation,
} from "@/services/api/productAddonsApi";
import { useGetProductQuery } from "@/services/api/productsApi";

export type AddonAttacherProps = {
  productId: number;
  onClose: () => void;
};

const AddonAttacher = ({ productId, onClose }: AddonAttacherProps) => {
  const { data: addons, isLoading: loadingAddons } = useGetAddonsQuery();
  const [attachAddonToProduct] = useAttachAddonToProductMutation();
  const { refetch } = useGetProductQuery(productId, { skip: !productId });
  const [attaching, setAttaching] = React.useState(false);
  const [selectedAddonId, setSelectedAddonId] = React.useState<number | null>(
    null
  );

  const handleAttach = async () => {
    if (!selectedAddonId) return;
    setAttaching(true);
    try {
      await attachAddonToProduct({
        productId,
        addon_id: selectedAddonId,
      }).unwrap();
      await refetch();
      alert("Adicional anexado ao produto!");
      onClose();
    } catch (err) {
      alert("Erro ao anexar adicional!");
    }
    setAttaching(false);
  };

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Anexar Adicional ao Produto</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: "1.1rem", marginBottom: 8 }}>
              Selecione um adicional
            </h3>
            {loadingAddons ? (
              <span>Carregando adicionais...</span>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                {addons?.map((addon) => (
                  <div
                    key={addon.id}
                    onClick={() => setSelectedAddonId(addon.id)}
                    style={{
                      border:
                        selectedAddonId === addon.id
                          ? "2px solid #4caf50"
                          : "1px solid #eee",
                      borderRadius: 8,
                      padding: 8,
                      minWidth: 180,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background:
                        selectedAddonId === addon.id ? "#eafbe7" : "#fff",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={addon.ingredient?.thumbnail}
                      alt={addon.ingredient?.name}
                      style={{
                        width: 40,
                        height: 40,
                        objectFit: "cover",
                        borderRadius: 6,
                        background: "#f6f6f6",
                      }}
                    />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: 500 }}>{addon.name}</span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Ingrediente ou material: {addon.ingredient?.name}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Preço extra: R$ {addon.extra_price}
                      </span>
                    </div>
                  </div>
                ))}
                {(!addons || addons.length === 0) && (
                  <span style={{ color: "#aaa" }}>
                    Nenhum adicional cadastrado.
                  </span>
                )}
              </div>
            )}
          </div>
        </S.ContentBody>
        <S.ContentFooter>
          <S.CancelButton type="button" onClick={onClose} disabled={attaching}>
            Cancelar
          </S.CancelButton>
          <S.SubmitButton
            type="button"
            onClick={handleAttach}
            disabled={!selectedAddonId || attaching}
          >
            Anexar ao Produto
          </S.SubmitButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default AddonAttacher;
