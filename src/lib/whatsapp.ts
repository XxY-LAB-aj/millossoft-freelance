export type ContactForm = { name: string; need: string; details: string };

export function whatsappUrl(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return undefined;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function contactMessage({ name, need, details }: ContactForm) {
  return `Hola, soy ${name.trim()}. Me interesa: ${need}.\n\n${details.trim()}`;
}

export function validateContact({ name, details }: ContactForm) {
  const errors: Partial<Record<'name' | 'details', string>> = {};
  if (!name.trim()) errors.name = 'Escribe tu nombre para saber con quién hablamos.';
  if (!details.trim()) errors.details = 'Cuéntanos en una línea qué necesitas.';
  return errors;
}
