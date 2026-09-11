"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registrarUsuario } from "@/lib/actions/auth";
import { claimGuestOrder } from "@/lib/actions/checkout";

type PostOrderRegisterProps = {
  orderId: string;
  nombreSugerido: string;
  onClose: () => void;
};

export function PostOrderRegister({ orderId, nombreSugerido, onClose }: PostOrderRegisterProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setError(null);

    if (!email.trim() || password.length < 6) {
      setError("Correo válido y contraseña de al menos 6 caracteres");
      return;
    }

    setLoading(true);

    const resultado = await registrarUsuario({ nombre: nombreSugerido, email, password });
    if (resultado.error) {
      setError(resultado.error);
      setLoading(false);
      return;
    }

    await signIn("credentials", { email, password, redirect: false });
    await claimGuestOrder(orderId);

    setLoading(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm p-6">
      <div className="bg-white rounded-lg shadow-2xl max-w-sm w-full p-6">
        <div className="flex items-center gap-2 text-accent mb-3">
          <CheckCircle2 size={20} />
          <p className="font-semibold text-secondary">¡Pedido enviado!</p>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          ¿Quieres crear una cuenta para hacer seguimiento a este pedido más adelante? Solo te
          faltan correo y contraseña.
        </p>

        <div className="flex flex-col gap-3">
          <div>
            <Label htmlFor="reg-email" className="mb-1 block text-sm">Correo</Label>
            <Input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="reg-password" className="mb-1 block text-sm">Contraseña</Label>
            <Input id="reg-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {error && <p className="text-sm text-primary">{error}</p>}

          <Button onClick={handleRegister} disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Ahora no
          </Button>
        </div>
      </div>
    </div>
  );
}