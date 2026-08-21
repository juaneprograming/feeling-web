"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(1, "Ingresa tu contraseña"),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setError(null);
    setLoading(true);

    const resultado = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (resultado?.error) {
      setError("Correo o contraseña incorrectos");
      setLoading(false);
      return;
    }

    const callbackUrl = searchParams.get("callbackUrl") ?? "/";
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-secondary mb-8">Iniciar sesión</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <Label htmlFor="email" className="mb-1.5 block">Correo</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-primary mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="password" className="mb-1.5 block">Contraseña</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && <p className="text-sm text-primary mt-1">{errors.password.message}</p>}
        </div>

        {error && <p className="text-sm text-primary">{error}</p>}

        <Button type="submit" size="lg" disabled={loading} className="mt-2">
          {loading ? "Ingresando..." : "Iniciar sesión"}
        </Button>
      </form>

      <p className="text-sm text-muted-foreground mt-6 text-center">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="text-accent hover:underline">
          Regístrate
        </Link>
      </p>
    </main>
  );
}