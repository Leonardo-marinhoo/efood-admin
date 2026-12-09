import { useEffect, useMemo, useState } from "react";
import { FiArrowLeft, FiCalendar, FiCheck, FiRotateCcw, FiSave } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useGetDailyMenuSelectionQuery, useUpdateDailyMenuMutation, type DailyMenuItem } from "@/services/api/menuPlanningApi";
import "../DailyMenu/selector.css";
import "./styles.css";

const roleNames: Record<string, string> = { base: "Bases", protein: "Proteínas", side: "Guarnições", addon: "Adicionais", choice: "Escolhas", other: "Complementos" };

export default function DailySelectionPage() {
  const navigate = useNavigate();
  const { data, isLoading, isError, refetch } = useGetDailyMenuSelectionQuery();
  const [update, { isLoading: saving }] = useUpdateDailyMenuMutation();
  const [items, setItems] = useState<DailyMenuItem[]>([]);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");
  const menu = data?.daily_menu;
  const groups = useMemo(() => data?.selection_groups ?? [], [data?.selection_groups]);

  useEffect(() => {
    if (!menu) { setItems([]); setDirty(false); return; }
    const current = new Map(menu.items.map(item => [`${item.modifier_group_id}:${item.modifier_item_id}`, item]));
    setItems(groups.flatMap((group, groupIndex) => group.items.map((item, itemIndex) => {
      const existing = current.get(`${group.id}:${item.id}`);
      return existing ? { ...existing, item } : {
        id: -((group.id * 100000) + item.id), modifier_group_id: group.id, modifier_item_id: item.id,
        available: false, sold_out: false, sort_order: (groupIndex * 1000) + itemIndex,
        item, group: { id: group.id, name: group.name, role: group.role },
      };
    })));
    setDirty(false);
  }, [groups, menu]);

  const selectionGroups = useMemo(() => groups.map(group => ({ ...group, items: items.filter(item => item.modifier_group_id === group.id) })), [groups, items]);
  const selectedCount = items.filter(item => item.available && !item.sold_out).length;
  const change = (updater: (item: DailyMenuItem) => DailyMenuItem) => { setItems(current => current.map(updater)); setDirty(true); setMessage(""); };
  const clearAll = () => change(item => ({ ...item, available: false, sold_out: false }));
  const renderOption = (item: DailyMenuItem) => {
    const checked = item.available && !item.sold_out;
    return <label key={item.id} className={checked ? "is-selected" : ""}><input type="checkbox" checked={checked} onChange={event => change(current => current.id === item.id ? { ...current, available: event.target.checked, sold_out: false } : current)} /><span><strong>{item.item.name}</strong><small>{checked ? "Disponível no cardápio" : "Não disponível hoje"}</small></span><i><FiCheck /></i></label>;
  };
  const save = async () => {
    if (!menu || !dirty) return;
    try {
      await update({ id: menu.id, items: items.map(({ modifier_group_id, modifier_item_id, available }) => ({ modifier_group_id, modifier_item_id, available, sold_out: false })) }).unwrap();
      setDirty(false);
      setMessage("Cardápio do dia atualizado.");
      await refetch();
    } catch { setMessage("Não foi possível salvar. Tente novamente."); }
  };

  if (isLoading) return <SelectionState title="Carregando o cardápio de hoje…" />;
  if (isError) return <SelectionState title="Não foi possível carregar" text="Confira a conexão e tente novamente." action="Tentar novamente" onAction={refetch} />;
  if (!menu) return <SelectionState title="Não foi possível preparar o cardápio de hoje" text="Tente carregar novamente." action="Tentar novamente" onAction={refetch} />;

  return <main className="daily-selector daily-selector--page">
    <header className="daily-selector__topbar">
      <button className="daily-selector__back" onClick={() => navigate("/home")}><FiArrowLeft /> Painel</button>
      <div><span>Cardápio do dia</span><strong>{menu.profile?.name ?? "Cardápio personalizado"}</strong><small>{new Date(menu.service_date + "T12:00:00").toLocaleDateString("pt-BR", { dateStyle: "full" })}</small></div>
      <div className="daily-selector__progress"><span>{selectedCount} de {items.length}</span><small>opções disponíveis</small></div>
    </header>
    <section className="daily-selector__intro"><div><span>Disponibilidade de hoje</span><h1>Marque o que tem hoje</h1></div><div className="daily-selector__intro-actions"><p>As escolhas salvas valem somente para esta data e refletem automaticamente nos produtos.</p><button onClick={clearAll}><FiRotateCcw /> Limpar tudo</button></div></section>
    <div className="daily-selector__columns">{selectionGroups.map(group => {
      const selected = group.items.filter(item => item.available && !item.sold_out).length;
      const allSelected = group.items.length > 0 && selected === group.items.length;
      return <section className="daily-selector__group" key={group.id}>
        <header><div><small>{roleNames[group.role] ?? "Complementos"}</small><h2>{group.name}</h2><span>{selected} de {group.items.length} liberados</span></div><label className="daily-selector__all"><input type="checkbox" checked={allSelected} onChange={() => change(item => item.modifier_group_id === group.id ? { ...item, available: !allSelected, sold_out: false } : item)} /><span>Todos</span></label></header>
        <div className="daily-selector__items">{groupItemsByCategory(group.items).map((category, categoryIndex, categories) => {
          if (categories.length === 1 && category.id === null) return category.items.map(renderOption);
          const categorySelected = category.items.filter(item => item.available && !item.sold_out).length;
          const categoryAllSelected = categorySelected === category.items.length;
          return <details className="daily-selector__category" key={category.id ?? "uncategorized"} open={categorySelected > 0 || categoryIndex === 0}>
            <summary><span><strong>{category.name}</strong><small>{categorySelected} de {category.items.length}</small></span><button type="button" onClick={event => { event.preventDefault(); change(item => category.items.some(categoryItem => categoryItem.id === item.id) ? { ...item, available: !categoryAllSelected, sold_out: false } : item); }}>{categoryAllSelected ? "Desmarcar" : "Marcar todos"}</button></summary>
            <div className="daily-selector__category-items">{category.items.map(renderOption)}</div>
          </details>;
        })}</div>
      </section>;
    })}</div>
    <footer className="daily-selector__footer"><div><strong>{dirty ? "Alterações ainda não salvas" : message || "Seleção válida somente para hoje"}</strong><span>{dirty ? "Salve para atualizar cliente e PDV." : `${selectedCount} opções disponíveis.`}</span></div><button disabled={!dirty || saving} onClick={save}><FiSave /> {saving ? "Salvando…" : "Salvar disponibilidade"}</button></footer>
  </main>;
}

function groupItemsByCategory(items: DailyMenuItem[]) {
  const categories = new Map<string, { id: number | null; name: string; sortOrder: number; items: DailyMenuItem[] }>();
  items.forEach(item => {
    const category = item.item.category;
    const key = category ? String(category.id) : "uncategorized";
    const current = categories.get(key) ?? { id: category?.id ?? null, name: category?.name ?? "Outros", sortOrder: category?.sort_order ?? Number.MAX_SAFE_INTEGER, items: [] };
    current.items.push(item);
    categories.set(key, current);
  });
  return [...categories.values()].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "pt-BR"));
}

function SelectionState({ title, text, action, onAction }: { title: string; text?: string; action?: string; onAction?: () => void }) {
  return <main className="daily-selector-state"><FiCalendar /><h1>{title}</h1>{text && <p>{text}</p>}{action && <button onClick={onAction}>{action}</button>}</main>;
}
