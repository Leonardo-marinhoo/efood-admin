import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCreateProductMutation } from "@/services/api/productsApi";
import type { ProductCategory } from "@/types/product/Category";

type Props = { category?: ProductCategory; open: boolean; onOpenChange: (open: boolean) => void };
const field = "grid gap-1.5 text-sm font-medium text-[#343936]";
const input = "w-full rounded-md border border-[#d7d6d0] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1c211f] focus:ring-2 focus:ring-[#1c211f]/10";

export default function ProductCreateDialog({ category, open, onOpenChange }: Props) {
  const navigate = useNavigate();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const [error, setError] = useState("");
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!category) return;
    const values = new FormData(event.currentTarget);
    values.set("category_id", String(category.id)); values.set("stock_quantity", "1");
    try { const product = await createProduct(values).unwrap(); onOpenChange(false); navigate(`/products/${product.id}`); }
    catch { setError("Não foi possível criar. Revise os campos."); }
  };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent>
    <DialogHeader><DialogTitle>Novo produto</DialogTitle><DialogDescription>Crie o produto em {category?.name}. Depois você configura imagens e complementos na página dele.</DialogDescription></DialogHeader>
    <form id="create-product" onSubmit={submit} className="grid gap-4">
      <label className={field}>Nome<input className={input} name="name" required autoFocus /></label>
      <label className={field}>Descrição<textarea className={`${input} min-h-24 resize-y`} name="description" /></label>
      <div className="grid grid-cols-2 gap-3">
        <label className={field}>Preço<input className={input} name="price" type="number" min="0.01" step="0.01" required /></label>
        <label className={field}>Custo<input className={input} name="cost_per_unit" type="number" min="0" step="0.01" defaultValue="0" required /></label>
      </div>
      <label className={field}>Foto inicial <input className={`${input} file:mr-3 file:border-0 file:bg-transparent file:font-medium`} name="images[]" type="file" accept="image/*" /></label>
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
    </form>
    <DialogFooter><button type="button" className="rounded-md border border-[#d7d6d0] px-4 py-2 text-sm" onClick={() => onOpenChange(false)}>Cancelar</button><button form="create-product" disabled={isLoading} className="rounded-md bg-[#1c211f] px-4 py-2 text-sm text-white disabled:opacity-50">{isLoading ? "Criando…" : "Criar e configurar"}</button></DialogFooter>
  </DialogContent></Dialog>;
}
