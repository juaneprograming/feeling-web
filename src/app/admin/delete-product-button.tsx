"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteProduct } from "@/lib/actions/products";

export function DeleteProductButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("¿Seguro que quieres borrar este producto?")) return;

    setLoading(true);
    const resultado = await deleteProduct(id);
    setLoading(false);

    if (resultado.error) {
      alert(resultado.error);
      return;
    }

    router.refresh();
  }

  return (
    <Button variant="outline" size="sm" onClick={handleDelete} disabled={loading}>
      <Trash2 size={14} className="text-primary" />
    </Button>
  );
}