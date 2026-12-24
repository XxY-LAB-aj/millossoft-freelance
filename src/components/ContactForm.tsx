import { useState, type MouseEvent } from 'react';
import { contactMessage, validateContact, whatsappUrl } from '../lib/whatsapp';

export default function ContactForm({ phone, needs }: { phone: string; needs: string[] }) {
  const [form, setForm] = useState({ name: '', need: needs[0], details: '' });
  const [tried, setTried] = useState(false);
  const errors = tried ? validateContact(form) : {};

  const send = (e: MouseEvent) => {
    const found = validateContact(form);
    if (!Object.keys(found).length) return;
    e.preventDefault();
    setTried(true);
    document.getElementById(found.name ? 'c-name' : 'c-details')?.focus();
  };

  return (
    <form className="form" noValidate onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="c-name">Tu nombre</label>
        <input id="c-name" autoComplete="name" value={form.name} aria-invalid={!!errors.name} aria-describedby={errors.name && 'e-name'} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        {errors.name && <p className="error" id="e-name">{errors.name}</p>}
      </div>
      <fieldset>
        <legend>Qué necesitas</legend>
        <div className="chips">
          {needs.map((need) => (
            <label key={need}>
              <input type="radio" name="need" value={need} checked={form.need === need} onChange={() => setForm({ ...form, need })} />
              <span>{need}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="c-details">Cuéntanos un poco</label>
        <textarea id="c-details" rows={4} placeholder="Tengo dos tiendas y quiero saber qué queda en cada una" value={form.details} aria-invalid={!!errors.details} aria-describedby={errors.details && 'e-details'} onChange={(e) => setForm({ ...form, details: e.target.value })} />
        {errors.details && <p className="error" id="e-details">{errors.details}</p>}
      </div>
      {phone ? (
        <>
          <a className="button" href={whatsappUrl(phone, contactMessage(form))} onClick={send}>Seguir en WhatsApp</a>
          <p className="hint">Se abre WhatsApp con tu mensaje escrito. Lo revisas y lo envías tú.</p>
        </>
      ) : (
        <p className="missing">Falta el WhatsApp del equipo. Al ponerlo, aquí aparece el botón para enviar. Este aviso solo se ve en el borrador.</p>
      )}
    </form>
  );
}
