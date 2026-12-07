import { useEffect, useMemo, useState } from "react";
import { FiEdit2, FiLayers, FiPlus, FiSearch, FiX } from "react-icons/fi";
import LayoutContainer from "@/layout/LayoutContainer";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCreateComponentMutation, useCreateComplementGroupMutation, useGetComplementGroupsQuery, useGetComponentsQuery, useUpdateComponentMutation, useUpdateComplementGroupMutation, type ComplementCatalogItem, type ComplementGroup, type ComplementRole } from "@/services/api/complementsApi";
import "./styles.css";

const roleLabels: Record<ComplementRole, string> = { base: "Bases", protein: "Proteínas", side: "Guarnições", addon: "Adicionais", choice: "Escolhas", other: "Outros" };

export default function ComponentsPage() {
  const [tab, setTab] = useState<"components" | "groups">("components");
  const [search, setSearch] = useState("");
  const [componentOpen, setComponentOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState<ComplementCatalogItem>();
  const [editingGroup, setEditingGroup] = useState<ComplementGroup>();
  const { data: components = [], isLoading: loadingComponents, isError: componentsError } = useGetComponentsQuery();
  const { data: groups = [], isLoading: loadingGroups, isError: groupsError } = useGetComplementGroupsQuery();
  const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");
  const visibleComponents = useMemo(() => components.filter(item => !normalizedSearch || item.name.toLocaleLowerCase("pt-BR").includes(normalizedSearch)), [components, normalizedSearch]);
  const visibleGroups = useMemo(() => groups.filter(group => !normalizedSearch || group.name.toLocaleLowerCase("pt-BR").includes(normalizedSearch) || roleLabels[group.role].toLocaleLowerCase("pt-BR").includes(normalizedSearch)), [groups, normalizedSearch]);

  return <LayoutContainer><main className="components-page">
    <header className="components-page__hero">
      <div><span>Catálogo estruturado</span><h1>Componentes do cardápio</h1><p>Cadastre uma vez bases, proteínas, guarnições e adicionais. Depois, reutilize nos produtos e no cardápio do dia.</p></div>
      <button type="button" className="components-page__primary" onClick={() => tab === "components" ? (setEditingComponent(undefined), setComponentOpen(true)) : (setEditingGroup(undefined), setGroupOpen(true))}><FiPlus /> {tab === "components" ? "Novo componente" : "Novo grupo"}</button>
    </header>

    <div className="components-page__toolbar">
      <div className="components-page__tabs" role="tablist" aria-label="Catálogo">
        <button type="button" role="tab" aria-selected={tab === "components"} className={tab === "components" ? "is-active" : ""} onClick={() => setTab("components")}>Componentes <span>{components.length}</span></button>
        <button type="button" role="tab" aria-selected={tab === "groups"} className={tab === "groups" ? "is-active" : ""} onClick={() => setTab("groups")}>Grupos <span>{groups.length}</span></button>
      </div>
      <label className="components-page__search"><FiSearch /><span className="sr-only">Buscar</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder={tab === "components" ? "Buscar componente" : "Buscar grupo"} />{search && <button type="button" onClick={() => setSearch("")} aria-label="Limpar busca"><FiX /></button>}</label>
    </div>

    {tab === "components" ? <CatalogState loading={loadingComponents} error={componentsError} empty={!visibleComponents.length} emptyText={search ? "Nenhum componente encontrado." : "Cadastre a primeira base, proteína, guarnição ou adicional."}>
      <section className="components-page__list" aria-label="Componentes cadastrados">{visibleComponents.map(item => <article key={item.id} className="components-page__row">
        <span className={`components-page__status ${item.active ? "is-active" : ""}`} />
        <div className="components-page__row-copy"><strong>{item.name}</strong><small>{item.groups?.length ? `Usado em ${item.groups.length} ${item.groups.length === 1 ? "grupo" : "grupos"}` : "Ainda não usado em grupos"}</small></div>
        <div className="components-page__chips">{item.groups?.slice(0, 3).map(group => <span key={group.id}>{group.name}</span>)}{(item.groups?.length ?? 0) > 3 && <span>+{(item.groups?.length ?? 0) - 3}</span>}</div>
        <span className={`components-page__availability ${item.active ? "is-active" : ""}`}>{item.active ? "Ativo" : "Inativo"}</span>
        <button type="button" className="components-page__icon-button" aria-label={`Editar ${item.name}`} onClick={() => { setEditingComponent(item); setComponentOpen(true); }}><FiEdit2 /></button>
      </article>)}</section>
    </CatalogState> : <CatalogState loading={loadingGroups} error={groupsError} empty={!visibleGroups.length} emptyText={search ? "Nenhum grupo encontrado." : "Crie um grupo usando componentes já cadastrados."}>
      <section className="components-page__group-grid" aria-label="Grupos cadastrados">{visibleGroups.map(group => <article key={group.id} className="components-page__group-card">
        <header><span><FiLayers /></span><div><small>{roleLabels[group.role]}</small><strong>{group.name}</strong></div><button type="button" className="components-page__icon-button" aria-label={`Editar ${group.name}`} onClick={() => { setEditingGroup(group); setGroupOpen(true); }}><FiEdit2 /></button></header>
        <p>{group.items.length} {group.items.length === 1 ? "componente" : "componentes"}</p>
        <div className="components-page__group-items">{group.items.slice(0, 5).map(item => <span key={item.id}>{item.name}</span>)}{group.items.length > 5 && <span>+{group.items.length - 5}</span>}</div>
      </article>)}</section>
    </CatalogState>}

    <ComponentDialog open={componentOpen} item={editingComponent} onOpenChange={setComponentOpen} />
    <GroupDialog open={groupOpen} group={editingGroup} components={components.filter(item => item.active)} onOpenChange={setGroupOpen} />
  </main></LayoutContainer>;
}

function CatalogState({ loading, error, empty, emptyText, children }: { loading: boolean; error: boolean; empty: boolean; emptyText: string; children: React.ReactNode }) {
  if (loading) return <div className="components-page__state"><span className="components-page__spinner" /><strong>Carregando catálogo…</strong></div>;
  if (error) return <div className="components-page__state is-error"><strong>Não foi possível carregar o catálogo.</strong><p>Atualize a página e tente novamente.</p></div>;
  if (empty) return <div className="components-page__state"><FiLayers /><strong>Nada por aqui</strong><p>{emptyText}</p></div>;
  return <>{children}</>;
}

function ComponentDialog({ open, item, onOpenChange }: { open: boolean; item?: ComplementCatalogItem; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);
  const [error, setError] = useState("");
  const [create, { isLoading: creating }] = useCreateComponentMutation();
  const [update, { isLoading: updating }] = useUpdateComponentMutation();
  const busy = creating || updating;
  useEffect(() => { if (open) { setName(item?.name ?? ""); setActive(item?.active ?? true); setError(""); } }, [open, item]);
  const sync = (nextOpen: boolean) => onOpenChange(nextOpen);
  const save = async () => { if (!name.trim()) return setError("Informe o nome do componente."); try { if (item) await update({ id: item.id, name: name.trim(), active }).unwrap(); else await create({ name: name.trim(), active }).unwrap(); onOpenChange(false); } catch { setError("Não foi possível salvar. Verifique se este nome já existe."); } };
  return <Dialog open={open} onOpenChange={sync}><DialogContent><DialogHeader><DialogTitle>{item ? "Editar componente" : "Novo componente"}</DialogTitle><DialogDescription>Um componente é um item reutilizável, como arroz, frango grelhado ou bacon.</DialogDescription></DialogHeader><div className="components-page__dialog-body"><label>Nome do componente<input autoFocus value={name} onChange={event => { setName(event.target.value); setError(""); }} placeholder="Ex.: Batata frita" /></label>{item && <label className="components-page__switch"><input type="checkbox" checked={active} onChange={event => setActive(event.target.checked)} /><span><strong>Componente ativo</strong><small>Itens inativos permanecem no histórico, mas não entram em novos grupos.</small></span></label>}{error && <p className="components-page__error" role="alert">{error}</p>}</div><DialogFooter><button type="button" className="components-page__secondary" onClick={() => onOpenChange(false)}>Cancelar</button><button type="button" className="components-page__primary" disabled={busy} onClick={save}>{busy ? "Salvando…" : "Salvar componente"}</button></DialogFooter></DialogContent></Dialog>;
}

function GroupDialog({ open, group, components, onOpenChange }: { open: boolean; group?: ComplementGroup; components: ComplementCatalogItem[]; onOpenChange: (open: boolean) => void }) {
  const [name, setName] = useState(""); const [role, setRole] = useState<ComplementRole>("other"); const [selected, setSelected] = useState<number[]>([]); const [filter, setFilter] = useState(""); const [error, setError] = useState("");
  const [create, { isLoading: creating }] = useCreateComplementGroupMutation(); const [update, { isLoading: updating }] = useUpdateComplementGroupMutation(); const busy = creating || updating;
  useEffect(() => { if (open) { setName(group?.name ?? ""); setRole(group?.role ?? "other"); setSelected(group?.items.map(item => item.id) ?? []); setFilter(""); setError(""); } }, [open, group]);
  const sync = (nextOpen: boolean) => onOpenChange(nextOpen);
  const visible = components.filter(item => !filter.trim() || item.name.toLocaleLowerCase("pt-BR").includes(filter.trim().toLocaleLowerCase("pt-BR")));
  const toggle = (id: number) => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const save = async () => { if (!name.trim() || !selected.length) return setError("Informe o nome e selecione ao menos um componente."); try { if (group) await update({ id: group.id, name: name.trim(), role, component_ids: selected }).unwrap(); else await create({ name: name.trim(), role, component_ids: selected }).unwrap(); onOpenChange(false); } catch { setError("Não foi possível salvar o grupo."); } };
  return <Dialog open={open} onOpenChange={sync}><DialogContent className="components-page__group-dialog"><DialogHeader><DialogTitle>{group ? "Editar grupo" : "Novo grupo"}</DialogTitle><DialogDescription>Monte o grupo selecionando componentes existentes. Nada é criado por texto solto aqui.</DialogDescription></DialogHeader><div className="components-page__dialog-body"><div className="components-page__dialog-grid"><label>Nome do grupo<input value={name} onChange={event => setName(event.target.value)} placeholder="Ex.: Escolha a proteína" /></label><label>Tipo<select value={role} onChange={event => setRole(event.target.value as ComplementRole)}>{Object.entries(roleLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div><div className="components-page__picker-heading"><div><strong>Componentes do grupo</strong><small>{selected.length} selecionados</small></div><label><FiSearch /><input value={filter} onChange={event => setFilter(event.target.value)} placeholder="Buscar" /></label></div><div className="components-page__picker">{visible.length ? visible.map(item => <label key={item.id} className={selected.includes(item.id) ? "is-selected" : ""}><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} /><span><strong>{item.name}</strong><small>{item.groups?.length ? `Em ${item.groups.length} grupos` : "Componente disponível"}</small></span></label>) : <p>Nenhum componente encontrado.</p>}</div>{!components.length && <p className="components-page__notice">Cadastre componentes antes de montar um grupo.</p>}{error && <p className="components-page__error" role="alert">{error}</p>}</div><DialogFooter><button type="button" className="components-page__secondary" onClick={() => onOpenChange(false)}>Cancelar</button><button type="button" className="components-page__primary" disabled={busy || !components.length} onClick={save}>{busy ? "Salvando…" : "Salvar grupo"}</button></DialogFooter></DialogContent></Dialog>;
}
