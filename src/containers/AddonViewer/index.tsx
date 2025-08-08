import * as S from "../AddonEditor/styles";
import { IoClose } from "react-icons/io5";
import React from "react";
import { useGetAddonsQuery } from "@/services/api/productAddonsApi";
import AddonEditor from "../AddonEditor";

export type AddonViewerProps = {
  onClose: () => void;
  onOpenAddonEditor?: () => void;
};

const AddonViewer = ({ onClose, onOpenAddonEditor }: AddonViewerProps) => {
  const { data: addons, isLoading: loadingAddons } = useGetAddonsQuery();
  const [addonEditorOpen, setAddonEditorOpen] = React.useState(false);

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Adicionais</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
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
              marginBottom: 16,
            }}
            onClick={() => setAddonEditorOpen(true)}
          >
            + Novo Adicional
          </button>
          {/* Lista de addons globais */}
          <div style={{ marginBottom: 16 }}>
            {loadingAddons ? (
              <span>Carregando adicionais...</span>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                {addons?.map((addon) => (
                  <div
                    key={addon.id}
                    style={{
                      border: "1px solid #eee",
                      borderRadius: 8,
                      padding: 8,
                      minWidth: 180,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background: "#fff",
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
                        Insumo: {addon.ingredient?.name}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Preço extra: R$ {addon.extra_price}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Qtd. máx: {addon.max_quantity}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Obrigatório: {addon.is_required ? "Sim" : "Não"}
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
          {addonEditorOpen && (
            <AddonEditor onClose={() => setAddonEditorOpen(false)} />
          )}
        </S.ContentBody>
      </S.Content>
    </S.Modal>
  );
};

export default AddonViewer;
