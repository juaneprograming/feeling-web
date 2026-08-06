import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatCOP } from "@/lib/format";

type ProductCardProps = {
    slug: string;
    nombre: string;
    imagenUrl?: string;
    precioDesde: number;
    categoriaNombre: string;
};

export function ProductCard({
    slug,
    nombre,
    imagenUrl,
    precioDesde,
    categoriaNombre,
}: ProductCardProps) {
    return (
        <Link href={`/productos/${slug}`}>
            <Card className="overflow-hidden py-0 gap-0 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="relative aspect-[3/4] bg-muted overflow-hidden">
                    {imagenUrl ? (
                        <Image
                            src={imagenUrl}
                            alt={nombre}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
                            Sin imagen
                        </div>
                    )}
                </div>
                <CardContent className="pt-4">
                    <p className="text-xs text-accent uppercase tracking-wide font-medium">
                        {categoriaNombre}
                    </p>
                    <p className="font-semibold text-secondary line-clamp-1">{nombre}</p>
                </CardContent>
                <CardFooter className="pb-4 pt-0">
                    <p className="text-sm text-muted-foreground">
                        Desde <span className="font-semibold text-primary">{formatCOP(precioDesde)}</span>
                    </p>
                </CardFooter>
            </Card>
        </Link>
    );
}