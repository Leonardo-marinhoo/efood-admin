import { useEffect, useMemo, useState } from "react";
import { FiEdit2, FiFolder, FiLayers, FiPlus, FiSearch, FiX } from "react-icons/fi";
import LayoutContainer from "@/layout/LayoutContainer";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  useCreateComponentCategoryMutation,
  useCreateComponentMutation,
  useCreateComplementGroupMutation,
  useGetComponentCategoriesQuery,
  useGetComplementGroupsQuery,
  useGetComponentsQuery,
  useUpdateComponentCategoryMutation,
  useUpdateComponentMutation,
  useUpdateComplementGroupMutation,
  type ComponentCategory,
  type ComplementCatalogItem,
  type ComplementGroup,
  type ComplementRole,
} from "@/services/api/complementsApi";
import "./styles.css";

const roleLabels: Record<ComplementRole, string> = { base: "Bases", protein: "Proteínas", side: "Guarnições", addon: "Adicionais", choice: "Escolhas", other: "Outros" };
type CatalogTab = "components" | "categories" | "groups";

export default function ComponentsPage() {
  const [tab, setTab] = useState<CatalogTab>("components");
  const [search, setSearch] = useState("");
  const [componentOpen, setComponentOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState<ComplementCatalogItem>();
  const [editingCategory, setEditingCategory] = useState<ComponentCategory>();
  const [editingGroup, setEditingGroup] = useState<ComplementGroup>();
  const { data: components = [], isLoading: loadingComponents, isError: componentsError } = useGetComponentsQuery();
  const { data: categories = [], isLoading: loadingCategories, isError: categoriesError } = useGetComponentCategoriesQuery();
  const { data: groups = [], isLoading: loadingGroups, isError: groupsError } = useGetComplementGroupsQuery();
  const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");
  const matches = (value?: string) => !normalizedSearch || value?.toLocaleLowerCase("pt-BR").includes(normalizedSearch);
  const visibleComponents = useMemo(() => components.filter(item => matches(item.name) || matches(item.category?.name)), [components, normalizedSearch]);
  const visibleCategories = useMemo(() => categories.filter(category => matches(category.name)), [categories, normalizedSearch]);
  const visibleGroups = useMemo(() => groups.filter(group => matches(group.name) || matches(roleLabels[group.role])), [groups, normalizedSearch]);

  const openCreate = () => {
    if (tab === "components") { setEditingComponent(undefined); setComponentOpen(true); }
    else if (tab === "categories") { setEditingCategory(undefined); setCategoryOpen(true); }
    else { setEditingGroup(undefined); setGroupOpen(true); }
  };
  const createLabel = tab === "components" ? "Novo componente" : tab === "categories" ? "Nova categoria" : "Novo grupo";
  const searchLabel = tab === "components" ? "Buscar componente ou categoria" : tab === "categories" ? "Buscar categoria" : "Buscar grupo";

  return <LayoutContainer><main className="components-page">
    <header className="components-page__hero">
      <div><span>Catálogo estruturado</span><h1>Componentes do cardápio</h1><p>Organize componentes em categorias internas e reutilize tudo nos produtos e no Cardápio do dia.</p></div>
      <button type="button" className="components-page__primary" onClick={openCreate}><FiPlus /> {createLabel}</button>
    </header>
    <div className="components-page__toolbar">
      <div className="components-page__tabs" role="tablist" aria-label="Catálogo">
        <TabButton tab="components" current={tab} setTab={setTab} label="Componentes" count={components.length} />
        <TabButton tab="categories" current={tab} setTab={setTab} label="Categorias" count={categories.length} />
        <TabButton tab="groups" current={tab} setTab={setTab} label="Grupos" count={groups.length} />
      </div>
      <label className="components-page__search"><FiSearch /><span className="sr-only">Buscar</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder={searchLabel} />{search && <button type="button" onClick={() => setSearch("")} aria-label="Limpar busca"><FiX /></button>}</label>
    </div>

    {tab === "components" && <CatalogState loading={loadingComponents} error={componentsError} empty={!visibleComponents.length} emptyText={search ? "Nenhum componente encontrado." : "Cadastre a primeira base, proteína, guarnição ou adicional."}>
      <section className="components-page__list" aria-label="Componentes cadastrados">{visibleComponents.map(item => <article key={item.id} className="components-page__row">
        <span className={`components-page__status ${item.active ? "is-active" : ""}`} />
        <div className="components-page__row-copy"><strong>{item.name}</strong><small>{item.groups?.length ? `Usado em ${item.groups.length} ${item.groups.length === 1 ? "grupo" : "grupos"}` : "Ainda não usado em grupos"}</small></div>
        <div className="components-page__chips">{item.category && <span className="is-category">{item.category.name}</span>}{item.groups?.slice(0, 2).map(group => <span key={group.id}>{group.name}</span>)}</div>
        <span className={`components-page__availability ${item.active ? "is-active" : ""}`}>{item.active ? "Ativo" : "Inativo"}</span>
        <button type="button" className="components-page__icon-button" aria-label={`Editar ${item.name}`} onClick={() => { setEditingComponent(item); setComponentOpen(true); }}><FiEdit2 /></button>
      </article>)}</section>
    </CatalogState>}

    {tab === "categories" && <CatalogState loading={loadingCategories} error={categoriesError} empty={!visibleCategories.length} emptyText={search ? "Nenhuma categoria encontrada." : "Crie categorias como Bovino, Frango, Peixe e Massas."}>
      <section className="components-page__category-grid" aria-label="Categorias internas">{visibleCategories.map(category => <article key={category.id} className="components-page__category-card">
        <span className="components-page__category-icon"><FiFolder /></span>
        <div><strong>{category.name}</strong><small>{category.items_count ?? 0} {(category.items_count ?? 0) === 1 ? "componente" : "componentes"}</small></div>
        <span className={`components-page__availability ${category.active ? "is-active" : ""}`}>{category.active ? "Ativa" : "Inativa"}</span>
        <button type="button" className="components-page__icon-button" aria-label={`Editar ${category.name}`} onClick={() => { setEditingCategory(category); setCategoryOpen(true); }}><FiEdit2 /></button>
      </article>)}</section>
    </CatalogState>}

    {tab === "groups" && <CatalogState loading={loadingGroups} error={groupsError} empty={!visibleGroups.length} emptyText={search ? "Nenhum grupo encontrado." : "Crie um grupo usando componentes já cadastrados."}>
      <section className="components-page__group-grid" aria-label="Grupos cadastrados">{visibleGroups.map(group => <article key={group.id} className="components-page__group-card">
        <header><span><FiLayers /></span><div><small>{roleLabels[group.role]}</small><strong>{group.name}</strong></div><button type="button" className="components-page__icon-button" aria-label={`Editar ${group.name}`} onClick={() => { setEditingGroup(group); setGroupOpen(true); }}><FiEdit2 /></button></header>
        <p>{group.items.length} {group.items.length === 1 ? "componente" : "componentes"}</p>
        <div className="components-page__group-items">{group.items.slice(0, 5).map(item => <span key={item.id}>{item.name}</span>)}{group.items.length > 5 && <span>+{group.items.length - 5}</span>}</div>
      </article>)}</section>
    </CatalogState>}

    <ComponentDialog open={componentOpen} item={editingComponent} categories={categories.filter(category => category.active)} onOpenChange={setComponentOpen} />
    <CategoryDialog open={categoryOpen} item={editingCategory} onOpenChange={setCategoryOpen} />
    <GroupDialog open={groupOpen} group={editingGroup} components={components.filter(item => item.active)} onOpenChange={setGroupOpen} />
  </main></LayoutContainer>;
}

function TabButton({ tab, current, setTab, label, count }: { tab: CatalogTab; current: CatalogTab; setTab: (tab: CatalogTab) => void; label: string; count: number }) {
  return <button type="button" role="tab" aria-selected={current === tab} className={current === tab ? "is-active" : ""} onClick={() => setTab(tab)}>{label} <span>{count}</span></button>;
}

function CatalogState({ loading, error, empty, emptyText, children }: { loading: boolean; error: boolean; empty: boolean; emptyText: string; children: React.ReactNode }) {
  if (loading) return <div className="components-page__state"><span className="components-page__spinner" /><strong>Carregando catálogo…</strong></div>;
  if (error) return <div className="components-page__state is-error"><strong>Não foi possível carregar o catálogo.</strong><p>Atualize a página e tente novamente.</p></div>;
  if (empty) return <div className="components-page__state"><FiLayers /><strong>Nada por aqui</strong><p>{emptyText}</p></div>;
  return <>{children}</>;
}

function ComponentDialog({ open, item, categories, onOpenChange }: { open: boolean; item?: ComplementCatalogItem; categories: ComponentCategory[]; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState(""); const [categoryId, setCategoryId] = useState<number | "">(""); const [active, setActive] = useState(true); const [error, setError] = useState("");
  const [create, { isLoading: creating }] = useCreateComponentMutation(); const [update, { isLoading: updating }] = useUpdateComponentMutation(); const busy = creating || updating;
  useEffect(() => { if (open) { setName(item?.name ?? ""); setCategoryId(item?.category?.id ?? ""); setActive(item?.active ?? true); setError(""); } }, [open, item]);
  const save = async () => { if (!name.trim()) return setError("Informe o nome do componente."); try { const data = { name: name.trim(), component_category_id: categoryId || null, active }; if (item) await update({ id: item.id, ...data }).unwrap(); else await create(data).unwrap(); onOpenChange(false); } catch { setError("Não foi possível salvar. Verifique se este nome já existe."); } };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>{item ? "Editar componente" : "Novo componente"}</DialogTitle><DialogDescription>A categoria organiza listas grandes sem alterar as regras de seleção do grupo.</DialogDescription></DialogHeader><div className="components-page__dialog-body"><label>Nome do componente<input autoFocus value={name} onChange={event => { setName(event.target.value); setError(""); }} placeholder="Ex.: Bife acebolado" /></label><label>Categoria interna<select value={categoryId} onChange={event => setCategoryId(event.target.value ? Number(event.target.value) : "")}><option value="">Sem categoria</option>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select><small className="components-page__field-help">Usada no Cardápio do dia e na escolha do cliente.</small></label>{item && <label className="components-page__switch"><input type="checkbox" checked={active} onChange={event => setActive(event.target.checked)} /><span><strong>Componente ativo</strong><small>Itens inativos permanecem no histórico.</small></span></label>}{error && <p className="components-page__error" role="alert">{error}</p>}</div><DialogFooter><button type="button" className="components-page__secondary" onClick={() => onOpenChange(false)}>Cancelar</button><button type="button" className="components-page__primary" disabled={busy} onClick={save}>{busy ? "Salvando…" : "Salvar componente"}</button></DialogFooter></DialogContent></Dialog>;
}

function CategoryDialog({ open, item, onOpenChange }: { open: boolean; item?: ComponentCategory; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState(""); const [active, setActive] = useState(true); const [error, setError] = useState("");
  const [create, { isLoading: creating }] = useCreateComponentCategoryMutation(); const [update, { isLoading: updating }] = useUpdateComponentCategoryMutation(); const busy = creating || updating;
  useEffect(() => { if (open) { setName(item?.name ?? ""); setActive(item?.active ?? true); setError(""); } }, [open, item]);
  const save = async () => { if (!name.trim()) return setError("Informe o nome da categoria."); try { if (item) await update({ id: item.id, name: name.trim(), active }).unwrap(); else await create({ name: name.trim(), active }).unwrap(); onOpenChange(false); } catch { setError("Não foi possível salvar. Verifique se esta categoria já existe."); } };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>{item ? "Editar categoria" : "Nova categoria"}</DialogTitle><DialogDescription>Exemplos: Bovino, Frango, Peixe, Suíno, Massas e Vegetariano.</DialogDescription></DialogHeader><div className="components-page__dialog-body"><label>Nome da categoria<input autoFocus value={name} onChange={event => { setName(event.target.value); setError(""); }} placeholder="Ex.: Bovino" /></label>{item && <label className="components-page__switch"><input type="checkbox" checked={active} onChange={event => setActive(event.target.checked)} /><span><strong>Categoria ativa</strong><small>Categorias inativas deixam de aparecer em novos cadastros.</small></span></label>}{error && <p className="components-page__error" role="alert">{error}</p>}</div><DialogFooter><button type="button" className="components-page__secondary" onClick={() => onOpenChange(false)}>Cancelar</button><button type="button" className="components-page__primary" disabled={busy} onClick={save}>{busy ? "Salvando…" : "Salvar categoria"}</button></DialogFooter></DialogContent></Dialog>;
}

function GroupDialog({ open, group, components, onOpenChange }: { open: boolean; group?: ComplementGroup; components: ComplementCatalogItem[]; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState(""); const [role, setRole] = useState<ComplementRole>("other"); const [selected, setSelected] = useState<number[]>([]); const [filter, setFilter] = useState(""); const [error, setError] = useState("");
  const [create, { isLoading: creating }] = useCreateComplementGroupMutation(); const [update, { isLoading: updating }] = useUpdateComplementGroupMutation(); const busy = creating || updating;
  useEffect(() => { if (open) { setName(group?.name ?? ""); setRole(group?.role ?? "other"); setSelected(group?.items.map(item => item.id) ?? []); setFilter(""); setError(""); } }, [open, group]);
  const query = filter.trim().toLocaleLowerCase("pt-BR");
  const visible = components.filter(item => !query || item.name.toLocaleLowerCase("pt-BR").includes(query) || item.category?.name.toLocaleLowerCase("pt-BR").includes(query));
  const toggle = (id: number) => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const save = async () => { if (!name.trim() || !selected.length) return setError("Informe o nome e selecione ao menos um componente."); try { if (group) await update({ id: group.id, name: name.trim(), role, component_ids: selected }).unwrap(); else await create({ name: name.trim(), role, component_ids: selected }).unwrap(); onOpenChange(false); } catch { setError("Não foi possível salvar o grupo."); } };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="components-page__group-dialog"><DialogHeader><DialogTitle>{group ? "Editar grupo" : "Novo grupo"}</DialogTitle><DialogDescription>Monte o grupo selecionando componentes existentes. As categorias servem apenas para organização.</DialogDescription></DialogHeader><div className="components-page__dialog-body"><div className="components-page__dialog-grid"><label>Nome do grupo<input value={name} onChange={event => setName(event.target.value)} placeholder="Ex.: Misturas" /></label><label>Tipo<select value={role} onChange={event => setRole(event.target.value as ComplementRole)}>{Object.entries(roleLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div><div className="components-page__picker-heading"><div><strong>Componentes do grupo</strong><small>{selected.length} selecionados</small></div><label><FiSearch /><input value={filter} onChange={event => setFilter(event.target.value)} placeholder="Buscar" /></label></div><div className="components-page__picker">{visible.length ? visible.map(item => <label key={item.id} className={selected.includes(item.id) ? "is-selected" : ""}><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} /><span><strong>{item.name}</strong><small>{item.category?.name ?? "Sem categoria"}</small></span></label>) : <p>Nenhum componente encontrado.</p>}</div>{!components.length && <p className="components-page__notice">Cadastre componentes antes de montar um grupo.</p>}{error && <p className="components-page__error" role="alert">{error}</p>}</div><DialogFooter><button type="button" className="components-page__secondary" onClick={() => onOpenChange(false)}>Cancelar</button><button type="button" className="components-page__primary" disabled={busy || !components.length} onClick={save}>{busy ? "Salvando…" : "Salvar grupo"}</button></DialogFooter></DialogContent></Dialog>;
}
