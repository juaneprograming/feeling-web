const TAMANO_LABELS: Record<string, string> = {
  T20x30: "20x30 cm",
  T28x35: "28x35 cm",
  T35x45: "35x45 cm",
  T40x50: "40x50 cm",
  T50x70: "50x70 cm",
};

type WhatsappOrderItem = {
  nombre: string;
  tamano: string;
  cantidad: number;
  precio: number;
};

type BuildWhatsappMessageParams = {
  orderId: string;
  nombreCliente: string;
  direccion: string;
  telefono: string;
  items: WhatsappOrderItem[];
  total: number;
};

type BuildPersonalizationMessageParams = {
  requestId: string;
  tituloTemplate: string;
  tamano: string;
  datos: Record<string, string>;
  telefono: string;
};

function formatCOP(n: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n);
}

export function buildWhatsappMessage({
  orderId,
  nombreCliente,
  direccion,
  telefono,
  items,
  total,
}: BuildWhatsappMessageParams) {
  const lineas = items.map(
    (item) =>
      `• ${item.nombre} (${TAMANO_LABELS[item.tamano] ?? item.tamano}) x${item.cantidad} - ${formatCOP(item.precio * item.cantidad)}`
  );

  const mensaje = [
    `¡Hola! Quiero confirmar mi pedido #${orderId.slice(-8).toUpperCase()}`,
    "",
    ...lineas,
    "",
    `Total: ${formatCOP(total)}`,
    "",
    `Nombre: ${nombreCliente}`,
    `Dirección: ${direccion}`,
    `Teléfono: ${telefono}`,
  ].join("\n");

  return encodeURIComponent(mensaje);
}

// Reemplaza este número por el real de tu amigo (con indicativo, sin + ni espacios)
export const WHATSAPP_NUMBER = "573126329237";

export function getWhatsappLink(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;
}

export function buildPersonalizationMessage({
  requestId,
  tituloTemplate,
  tamano,
  datos,
  telefono,
}: BuildPersonalizationMessageParams) {
  const detalles = Object.entries(datos)
    .filter(([key]) => key !== "telefono" && key !== "tamano")
    .map(([, value]) => `• ${value}`);

  const mensaje = [
    `¡Hola! Quiero personalizar este diseño (#${requestId.slice(-8).toUpperCase()})`,
    "",
    tituloTemplate,
    `Tamaño: ${tamano}`,
    "",
    ...detalles,
    "",
    `Mi teléfono: ${telefono}`,
  ].join("\n");

  return encodeURIComponent(mensaje);
}