import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiBox, FiCheck, FiImage, FiLayers, FiPlus, FiSave, FiStar, FiTrash2, FiUploadCloud } from "react-icons/fi";
import Swal from "sweetalert2";
import LayoutContainer from "@/layout/LayoutContainer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAddProductImagesMutation, useDeleteProductImageMutation, useGetProductQuery, useSetPrimaryImageMutation, useUpdateProductMutation } from "@/services/api/productsApi";
import { useConfigureProductComplementMutation, useDetachProductComplementMutation, useGetComplementGroupsQuery, type ComplementGroup, type ComplementRuleInput } from "@/services/api/complementsApi";
import type { ProductModifierGroup, ProductModifierItem } from "@/types/product";
import "./styles.css";

const input = "w-full rounded-lg border border-[#e1e1da] bg-white px-3.5 py-2.5 text-sm text-[#1c211f] outline-none transition placeholder:text-[#a3a49d] hover:border-[#c9c8bf] focus:border-[#65765d] focus:ring-4 focus:ring-[#65765d]/10";
const label = "grid gap-2 text-[13px] font-medium text-[#343936]";
const card = "rounded-2xl border border-[#e8e7e1] bg-white p-5 shadow-[0_2px_8px_rgba(27,34,29,0.025)] sm:p-6";
const button = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#65765d]/20 disabled:pointer-events-none disabled:opacity-50";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function ProductEditPage() {
  const { productId } = useParams();
  const id = Number(productId);
  const navigate = useNavigate();
  const { data: product, isLoading, isError, refetch } = useGetProductQuery(id, { skip: !id });
  const [updateProduct, { isLoading: saving }] = useUpdateProductMutation();
  const [addImages, { isLoading: uploading }] = useAddProductImagesMutation();
  const [setPrimary, { isLoading: settingPrimary }] = useSetPrimaryImageMutation();
  const [deleteImage, { isLoading: deletingImage }] = useDeleteProductImageMutation();
  const [form, setForm] = useState({ name: "", description: "", price: 0, cost: 0 });
  const [formProductId, setFormProductId] = useState<number>();
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (!product || formProductId === product.id) return;
    setForm({ name: product.name, description: product.description || "", price: Number(product.price), cost: Number(product.cost_per_unit || 0) });
    setFormProductId(product.id);
  }, [product, formProductId]);
  const primaryImage = product?.images.find(image => image.is_primary) || product?.images[0];
  const primaryImageUrl = product?.thumbnail || primaryImage?.full_file_path;
  const margin = form.price > 0 ? Math.round(((form.price - form.cost) / form.price) * 100) : 0;
  const hasUnsavedChanges = Boolean(product && formProductId === product.id && (
    form.name !== product.name
    || form.description !== (product.description || "")
    || form.price !== Number(product.price)
    || form.cost !== Number(product.cost_per_unit || 0)
  ));

  const save = async () => {
    if (!product || !hasUnsavedChanges) return;
    if (!form.name.trim()) {
      setSaveError("Informe o nome do produto.");
      return;
    }
    if (!Number.isFinite(form.price) || form.price <= 0) {
      setSaveError("O preço de venda precisa ser maior que zero.");
      return;
    }
    if (!Number.isFinite(form.cost) || form.cost < 0) {
      setSaveError("Informe um custo válido, igual ou maior que zero.");
      return;
    }

    const data = new FormData();
    data.set("name", form.name.trim());
    data.set("description", form.description);
    data.set("price", String(form.price));
    data.set("cost_per_unit", String(form.cost));
    data.set("stock_quantity", String(product.stock_quantity || 1));
    data.set("category_id", String(product.category_id || product.category?.id));
    try {
      await updateProduct({ id, data }).unwrap();
      setForm(current => ({ ...current, name: current.name.trim() }));
      setSaveError("");
      await refetch();
      await Swal.fire({ icon: "success", title: "Produto salvo", timer: 900, showConfirmButton: false });
    } catch {
      setSaveError("Não foi possível salvar. Verifique sua conexão e tente novamente.");
    }
  };
  if (isLoading) return <LayoutContainer><main className="product-edit product-edit__loading"><span /><span /><span /></main></LayoutContainer>;
  if (isError || !product) return <LayoutContainer><main className="product-edit product-edit__not-found"><span><FiBox /></span><h1>Não encontramos este produto</h1><p>Ele pode ter sido removido ou o endereço está incorreto.</p><button type="button" className={`${button} product-edit__save`} onClick={() => navigate("/products")}><FiArrowLeft /> Voltar aos produtos</button></main></LayoutContainer>;

  return <LayoutContainer><main className="product-edit">
    <button type="button" onClick={() => navigate("/products")} className="product-edit__back"><FiArrowLeft /> <span>Produtos</span></button>
    <header className="product-edit__header">
      <div className="product-edit__identity">
        <div className="product-edit__hero-image">{primaryImageUrl ? <img src={primaryImageUrl} alt="" /> : <FiBox />}</div>
        <div className="min-w-0">
          <div className="product-edit__eyebrow">Produtos <span>/</span> Editar produto</div>
          <h1 className="product-edit__title">{product.name}</h1>
          <div className="product-edit__meta"><span>{product.category?.name || product.category_name || "Sem categoria"}</span><i /> <span>{money.format(Number(product.price))}</span></div>
        </div>
      </div>
      <div className="product-edit__save-actions">
        {hasUnsavedChanges && <span className="product-edit__pending-status" role="status">Alterações não salvas</span>}
        <button type="button" onClick={save} disabled={saving || !hasUnsavedChanges} className={`product-edit__save ${button}`}><FiSave /> {saving ? "Salvando…" : hasUnsavedChanges ? "Salvar alterações" : "Tudo salvo"}</button>
      </div>
    </header>
    <Tabs defaultValue="data" className="product-edit__tabs">
      <TabsList variant="line" className="product-edit__tab-list">
        <TabsTrigger value="data" className="product-edit__tab"><span className="product-edit__tab-icon"><FiBox /></span><span>Detalhes</span></TabsTrigger>
        <TabsTrigger value="images" className="product-edit__tab"><span className="product-edit__tab-icon"><FiImage /></span><span>Imagens</span><span className="product-edit__tab-count">{product.images.length}</span></TabsTrigger>
        <TabsTrigger value="complements" className="product-edit__tab"><span className="product-edit__tab-icon"><FiLayers /></span><span>Complementos</span><span className="product-edit__tab-count">{product.modifier_groups.length}</span></TabsTrigger>
      </TabsList>
      <TabsContent value="data" className="product-edit__content">
        <div className="product-edit__data-grid">
          <section className="product-edit__panel product-edit__details">
            <div className="product-edit__section-heading"><div><span className="product-edit__section-kicker">Informações</span><h2>Dados do produto</h2></div></div>
            {saveError && <p className="product-edit__form-error" role="alert">{saveError}</p>}
            <div className="product-edit__form">
              <label className={label}>Nome do produto<input className={input} value={form.name} onChange={e => { setSaveError(""); setForm({ ...form, name: e.target.value }); }} placeholder="Ex.: Hambúrguer da casa" /></label>
              <label className={label}><span>Descrição <span className="font-normal text-[#989a93]">· opcional</span></span><textarea className={`${input} min-h-28 resize-y leading-relaxed`} value={form.description} onChange={e => { setSaveError(""); setForm({ ...form, description: e.target.value }); }} placeholder="Conte em poucas palavras o que torna esse produto especial." /></label>
              <div className="product-edit__money-grid">
                <label className={label}><span>Preço de venda</span><div className="product-edit__price-input"><span>R$</span><input className={input} type="number" min="0.01" step="0.01" value={form.price} onChange={e => { setSaveError(""); setForm({ ...form, price: Number(e.target.value) }); }} /></div></label>
                <label className={label}><span>Custo por unidade</span><div className="product-edit__price-input"><span>R$</span><input className={input} type="number" min="0" step="0.01" value={form.cost} onChange={e => { setSaveError(""); setForm({ ...form, cost: Number(e.target.value) }); }} /></div></label>
              </div>
              <div className="product-edit__form-actions">
                <span>As mudanças são aplicadas ao salvar.</span>
                <button type="button" onClick={save} disabled={saving || !hasUnsavedChanges} className={`product-edit__save ${button}`}><FiSave /> {saving ? "Salvando…" : hasUnsavedChanges ? "Salvar alterações" : "Tudo salvo"}</button>
              </div>
            </div>
          </section>
          <aside className="product-edit__preview">
            <div className="product-edit__preview-heading"><span>Prévia no cardápio</span><span className="product-edit__preview-live"><i /> Atualizada ao editar</span></div>
            <article className="product-edit__preview-card">
              <div className="product-edit__preview-image">{primaryImageUrl ? <img src={primaryImageUrl} alt="" /> : <div><FiImage /><span>Adicione uma foto</span></div>}</div>
              <div className="product-edit__preview-body">
                <span className="product-edit__preview-category">{product.category?.name || product.category_name || "Produto"}</span>
                <h3>{form.name || "Nome do produto"}</h3>
                <p>{form.description || "A descrição aparecerá aqui."}</p>
                <div className="product-edit__preview-footer"><strong>{money.format(form.price || 0)}</strong><span><FiStar /> {margin}% margem</span></div>
              </div>
            </article>
            <div className="product-edit__preview-note"><span>Margem estimada</span><strong className={margin < 0 ? "text-red-700" : ""}>{margin}%</strong></div>
          </aside>
        </div>
      </TabsContent>
      <TabsContent value="images" className="product-edit__content">
        <section className={card}>
          <div className="product-edit__gallery-heading"><div><span className="product-edit__section-kicker">Apresentação</span><h2>Fotos do produto <span>{product.images.length}</span></h2></div>
            <label className={`${button} product-edit__upload ${uploading ? "pointer-events-none opacity-60" : ""}`}><FiUploadCloud />{uploading ? "Enviando…" : "Adicionar fotos"}<input type="file" accept="image/*" multiple className="sr-only" disabled={uploading} onChange={async e => { const files = Array.from(e.target.files || []); try { if (files.length) { await addImages({ productId: id, images: files }).unwrap(); await refetch(); } } catch { await Swal.fire({ icon: "error", title: "Não foi possível enviar as imagens" }); } finally { e.target.value = ""; } }} /></label>
          </div>
          <p className="product-edit__gallery-hint">A primeira foto principal aparece no cardápio.</p>
          {product.images.length ? <div className="product-edit__gallery">{product.images.map(image => <article key={image.id} className={`product-edit__image-card ${image.is_primary ? "is-primary" : ""}`}><div className="product-edit__image-wrap"><img src={image.is_primary ? primaryImageUrl : image.full_file_path} alt={image.file_name || product.name} />{image.is_primary && <span className="product-edit__primary-badge"><FiCheck /> Principal</span>}</div><div className="product-edit__image-actions">{!image.is_primary && <button type="button" disabled={settingPrimary || deletingImage} className="product-edit__make-primary" onClick={async () => { try { await setPrimary({ productId: id, imageId: image.id }).unwrap(); await refetch(); } catch { await Swal.fire({ icon: "error", title: "Não foi possível definir a foto principal" }); } }}>Definir como principal</button>}<button type="button" disabled={settingPrimary || deletingImage} aria-label={`Excluir ${image.file_name || "imagem"}`} className="product-edit__delete-image" onClick={async () => { const result = await Swal.fire({ icon: "warning", title: "Excluir esta foto?", showCancelButton: true, confirmButtonText: "Excluir foto", cancelButtonText: "Manter foto", confirmButtonColor: "#a83f35" }); if (!result.isConfirmed) return; try { await deleteImage({ productId: id, imageId: image.id }).unwrap(); await refetch(); } catch { await Swal.fire({ icon: "error", title: "Não foi possível excluir a foto" }); } }}><FiTrash2 /></button></div></article>)}</div> : <div className="product-edit__empty-gallery"><span><FiImage /></span><strong>Nenhuma foto por aqui</strong><p>Adicione uma imagem para destacar este produto no cardápio.</p></div>}
        </section>
      </TabsContent>
      <TabsContent value="complements" className="product-edit__content"><ComplementsSection productId={id} product={product} onSaved={refetch} /></TabsContent>
    </Tabs>
  </main></LayoutContainer>;
}

function ComplementsSection({ productId, product, onSaved }: { productId: number; product: NonNullable<ReturnType<typeof useGetProductQuery>["data"]>; onSaved: () => unknown }) {
  const navigate = useNavigate();
  const { data: complementGroups, isLoading, isError: groupsError, refetch: refetchGroups } = useGetComplementGroupsQuery();
  const groups: ComplementGroup[] = complementGroups ?? [];
  const [configure, { isLoading: saving }] = useConfigureProductComplementMutation(); const [detach, { isLoading: detaching }] = useDetachProductComplementMutation();
  const [selectedId, setSelectedId] = useState<number>(); const [error, setError] = useState("");
  const [limits, setLimits] = useState({ min: 0, included: 0, max: 1, quantity: false, source: "fixed" as "fixed" | "daily_menu" }); const [rules, setRules] = useState<Record<number, ComplementRuleInput>>({});
  const [initializedGroupId, setInitializedGroupId] = useState<number>(); const [rulesDirty, setRulesDirty] = useState(false);
  const selected = groups.find(group => group.id === selectedId); const linked = useMemo(() => product.modifier_groups.find((group: ProductModifierGroup) => group.id === selectedId), [product, selectedId]);
  const rulesReady = Boolean(selected && initializedGroupId === selected.id && selected.items.every(item => rules[item.id]));
  useEffect(() => { if (!selectedId && groups[0]) setSelectedId(groups[0].id); }, [groups, selectedId]);
  useEffect(() => {
    if (!selected) return;
    const initializeGroup = initializedGroupId !== selected.id;
    if (initializeGroup) {
      setLimits({
        min: linked?.min_selections ?? 0,
        included: linked?.included_selections ?? 0,
        max: linked?.max_selections ?? Math.max(1, selected.items.length),
        quantity: linked?.allow_item_quantity ?? false,
        source: linked?.availability_source ?? "fixed",
      });
      setInitializedGroupId(selected.id);
      setRulesDirty(false);
    }

    if (!initializeGroup && linked && selected.items.some(item => !rules[item.id])) setRulesDirty(true);
    setRules(current => {
      const next: Record<number, ComplementRuleInput> = initializeGroup ? {} : { ...current };
      let changed = initializeGroup;
      for (const item of selected.items) {
        if (next[item.id]) continue;
        const old = linked?.items.find((existing: ProductModifierItem) => existing.id === item.id);
        next[item.id] = {
          modifier_item_id: item.id,
          included_eligible: old?.included_eligible ?? true,
          extra_price: (old?.extra_price_cents ?? 0) / 100,
          max_quantity: old?.max_quantity ?? 1,
          active: old?.active ?? true,
        };
        changed = true;
      }
      return changed ? next : current;
    });
  }, [selected, linked, initializedGroupId, rules]);

  const updateLimits = (updates: Partial<typeof limits>) => {
    setLimits(current => ({ ...current, ...updates }));
    setRulesDirty(true);
    setError("");
  };

  const updateItemRule = (itemId: number, updates: Partial<ComplementRuleInput>) => {
    setRules(current => ({ ...current, [itemId]: { ...current[itemId], ...updates } }));
    setRulesDirty(true);
    setError("");
  };
  const save = async () => {
    if (!selected || !rulesReady || (linked && !rulesDirty)) return;
    if (![limits.min, limits.included, limits.max].every(Number.isInteger) || limits.min < 0 || limits.included < 0 || limits.max < 1 || limits.min > limits.included || limits.included > limits.max) {
      setError("Revise as quantidades: mínimo ≤ inclusos ≤ máximo e máximo igual ou maior que 1.");
      return;
    }
    if (selected.items.some(item => {
      const rule = rules[item.id];
      return !rule || !Number.isFinite(rule.extra_price) || rule.extra_price < 0 || !Number.isInteger(rule.max_quantity) || rule.max_quantity < 1;
    })) {
      setError("Revise o preço adicional e o limite de cada opção.");
      return;
    }

    try {
      await configure({
        productId,
        groupId: selected.id,
        data: {
          min_selections: limits.min,
          included_selections: limits.included,
          max_selections: limits.max,
          allow_item_quantity: limits.quantity,
          availability_source: limits.source,
          rules: selected.items.map(item => rules[item.id]),
        },
      }).unwrap();
      setError("");
      setRulesDirty(false);
      await onSaved();
    } catch {
      setError("Não foi possível salvar as regras. Tente novamente.");
    }
  };

  const detachGroup = async () => {
    if (!selected) return;
    const result = await Swal.fire({
      icon: "warning",
      title: "Desvincular grupo?",
      text: "As opções continuam cadastradas, mas deixam de aparecer neste produto.",
      showCancelButton: true,
      confirmButtonText: "Desvincular",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#a83f35",
    });
    if (!result.isConfirmed) return;

    try {
      await detach({ productId, groupId: selected.id }).unwrap();
      await onSaved();
    } catch {
      setError("Não foi possível desvincular este grupo.");
    }
  };

  return (
    <div className="product-edit__complements">
      <aside className={`${card} product-edit__group-list`} aria-label="Grupos de complementos">
        <div className="product-edit__group-list-heading">
          <div><span className="product-edit__section-kicker">Etapa 1</span><strong>Grupos</strong></div>
          <button type="button" className="product-edit__add-group" onClick={() => navigate("/components")} aria-label="Gerenciar catálogo de componentes"><FiPlus /></button>
        </div>
        <p className="product-edit__group-list-hint">Organize adicionais por escolha.</p>
        {isLoading ? <p className="product-edit__group-loading">Carregando grupos…</p> : groupsError ? (
          <div className="product-edit__group-load-error"><p>Não foi possível carregar os grupos.</p><button type="button" onClick={() => void refetchGroups()}>Tentar novamente</button></div>
        ) : groups.length ? (
          <div className="product-edit__group-options">
            {groups.map(group => {
              const isLinked = product.modifier_groups.some((item: ProductModifierGroup) => item.id === group.id);
              return (
                <button
                  type="button"
                  key={group.id}
                  onClick={() => { setSelectedId(group.id); setError(""); }}
                  className={`product-edit__group-option ${selectedId === group.id ? "is-selected" : ""}`}
                  aria-pressed={selectedId === group.id}
                >
                  <span className="product-edit__group-option-icon"><FiLayers /></span>
                  <span className="product-edit__group-option-copy"><strong>{group.name}</strong><small>{({ base: "Base", protein: "Proteína", side: "Guarnição", addon: "Adicional", choice: "Escolha", other: "Complemento" } as Record<string, string>)[group.role]} · {group.items.length} {group.items.length === 1 ? "opção" : "opções"}</small></span>
                  <span className={`product-edit__group-status ${isLinked ? "is-linked" : ""}`}>{isLinked ? "No produto" : "Disponível"}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="product-edit__no-groups"><span><FiLayers /></span><strong>Nenhum grupo ainda</strong><p>Cadastre componentes e monte os grupos no catálogo.</p><button type="button" onClick={() => navigate("/components")}><FiPlus /> Abrir catálogo</button></div>
        )}
      </aside>

      <section className={`${card} product-edit__complement-panel`} aria-label="Regras do complemento">
        {selected ? (
          <>
            <header className="product-edit__complement-header">
              <div>
                <span className="product-edit__section-kicker">Etapa 2 · Regras de escolha</span>
                <h2>{selected.name}</h2>
                <p>{limits.min} obrigatórios <i /> {limits.included} inclusos <i /> até {limits.max} escolhas <i /> {limits.source === "daily_menu" ? "segue o cardápio do dia" : "sempre disponível"}</p>
              </div>
              <div className="product-edit__complement-header-actions">
                <span className={`product-edit__linked-pill ${linked ? "is-linked" : ""}`}><i />{linked ? "Vinculado ao produto" : "Ainda não vinculado"}</span>
                {linked && <button type="button" disabled={detaching} className="product-edit__unlink" onClick={detachGroup}>{detaching ? "Desvinculando…" : "Desvincular"}</button>}
              </div>
            </header>

            <section className="product-edit__limits">
              <div className="product-edit__subsection-heading"><div><h3>Quantas opções o cliente pode escolher?</h3><p>Defina o mínimo, o que já está incluso e o limite total.</p></div></div>
              <div className="product-edit__limit-grid">
                <label className="product-edit__limit-field"><span>Mínimo obrigatório</span><small>Escolhas exigidas</small><input className={input} type="number" min="0" step="1" value={limits.min} onChange={e => updateLimits({ min: Number(e.target.value) })} /></label>
                <label className="product-edit__limit-field"><span>Inclusos no preço</span><small>Sem cobrança extra</small><input className={input} type="number" min="0" step="1" value={limits.included} onChange={e => updateLimits({ included: Number(e.target.value) })} /></label>
                <label className="product-edit__limit-field"><span>Máximo de escolhas</span><small>Limite por pedido</small><input className={input} type="number" min="1" step="1" value={limits.max} onChange={e => updateLimits({ max: Number(e.target.value) })} /></label>
              </div>
              <label className="product-edit__repeat-toggle"><input type="checkbox" checked={limits.quantity} onChange={e => updateLimits({ quantity: e.target.checked })} /><span><strong>Permitir repetir a mesma opção</strong><small>Ex.: pedir duas porções do mesmo adicional.</small></span></label>
              <div className="product-edit__availability-choice">
                <strong>Disponibilidade das opções</strong>
                <label><input type="radio" name="availability-source" checked={limits.source === "fixed"} onChange={() => updateLimits({ source: "fixed" })} /><span><b>Cardápio fixo</b><small>Estas opções ficam disponíveis normalmente.</small></span></label>
                <label><input type="radio" name="availability-source" checked={limits.source === "daily_menu"} onChange={() => updateLimits({ source: "daily_menu" })} /><span><b>Cardápio do dia</b><small>Mostra apenas as opções liberadas no turno atual.</small></span></label>
              </div>
            </section>

            <section className="product-edit__items-section">
              <div className="product-edit__subsection-heading product-edit__items-heading"><div><h3>Opções deste grupo</h3><p>Configure o preço e a quantidade para cada opção.</p></div><span className="product-edit__item-count">{selected.items.length}</span></div>
              {selected.items.length ? (
                <div className="product-edit__item-list">
                  {selected.items.map(item => {
                    const rule = rules[item.id];
                    if (!rule) return null;
                    return (
                      <article key={item.id} className="product-edit__item-card">
                        <div className="product-edit__item-topline">
                          <div className="product-edit__item-identity"><span className="product-edit__item-dot" /><strong>{item.name}</strong></div>
                          <label className="product-edit__included-toggle"><input type="checkbox" checked={rule.included_eligible} onChange={e => updateItemRule(item.id, { included_eligible: e.target.checked })} /><span>Pode estar incluso</span></label>
                        </div>
                        <div className="product-edit__item-fields">
                          <label className="product-edit__item-field"><span>Preço adicional</span><div className="product-edit__price-input"><span>R$</span><input className={input} type="number" min="0" step="0.01" value={rule.extra_price} onChange={e => updateItemRule(item.id, { extra_price: Number(e.target.value) })} /></div><small>Valor cobrado além do preço base.</small></label>
                          <label className="product-edit__item-field"><span>Máximo por pedido</span><input className={input} type="number" min="1" step="1" value={rule.max_quantity} onChange={e => updateItemRule(item.id, { max_quantity: Number(e.target.value) })} /><small>Limite desta opção por cliente.</small></label>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : <div className="product-edit__empty-items"><FiPlus /><span>Este grupo ainda não possui componentes.</span></div>}
              <div className="product-edit__catalog-link"><div><strong>Precisa mudar as opções?</strong><span>Componentes e grupos são mantidos no catálogo para evitar nomes duplicados.</span></div><button type="button" className={`${button} product-edit__add-item-button`} onClick={() => navigate("/components")}><FiLayers /> Gerenciar catálogo</button></div>
            </section>

            {error && <p className="product-edit__form-error" role="alert">{error}</p>}
            <footer className="product-edit__complement-footer">
              <span>As alterações só aparecem no cardápio após salvar.</span>
              <button type="button" className={`${button} product-edit__save-rules`} disabled={!rulesReady || saving || detaching || (Boolean(linked) && !rulesDirty)} onClick={save}>{saving ? "Salvando…" : linked ? rulesDirty ? "Salvar regras" : "Regras salvas" : "Vincular ao produto"}</button>
            </footer>
          </>
        ) : (
          <div className="product-edit__select-group"><span><FiLayers /></span><h2>Escolha um grupo para começar</h2><p>Selecione um grupo existente. Para cadastrar componentes ou montar grupos, use o catálogo.</p><button type="button" className={`${button} product-edit__save-rules`} onClick={() => navigate("/components")}><FiLayers /> Abrir catálogo</button></div>
        )}
      </section>
    </div>
  );
}
