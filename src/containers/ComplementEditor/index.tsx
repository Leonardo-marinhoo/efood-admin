import { FiArrowRight, FiLayers } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import type { Product } from "@/types/product";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Props = { onClose: () => void; product?: Product; onSaved?: () => void };

export default function ComplementEditor({ onClose, product }: Props) {
  const navigate = useNavigate();
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}>
    <DialogContent>
      <DialogHeader><DialogTitle>Configurar complementos</DialogTitle><DialogDescription>O cadastro foi separado para evitar itens duplicados e nomes em texto livre.</DialogDescription></DialogHeader>
      <div style={{ display: "grid", gap: 10, padding: 16, border: "1px solid #e7e7e1", borderRadius: 10, background: "#fafaf7" }}><FiLayers /><strong style={{ fontSize: 14 }}>Use a página completa do produto</strong><p style={{ margin: 0, color: "#737871", fontSize: 12, lineHeight: 1.55 }}>Cadastre componentes no catálogo e configure limites, inclusões e preços em {product?.name ?? "cada produto"}.</p></div>
      <DialogFooter><button type="button" onClick={onClose} style={{ minHeight: 40, padding: "0 16px", border: "1px solid #deded7", borderRadius: 9, background: "#fff", cursor: "pointer" }}>Cancelar</button><button type="button" onClick={() => { onClose(); navigate(product ? `/products/${product.id}` : "/components"); }} style={{ display: "inline-flex", minHeight: 40, alignItems: "center", gap: 8, padding: "0 16px", border: 0, borderRadius: 9, background: "#28342c", color: "#fff", cursor: "pointer" }}>Abrir configuração <FiArrowRight /></button></DialogFooter>
    </DialogContent>
  </Dialog>;
}
