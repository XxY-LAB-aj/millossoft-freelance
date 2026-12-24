import { expect, test } from 'vitest';
import { contactMessage, validateContact, whatsappUrl } from './whatsapp';

const textOf = (url?: string) => new URL(url!).searchParams.get('text');

test('strips everything but digits from the phone', () => {
  expect(whatsappUrl('+1 555-0100')).toBe('https://wa.me/15550100');
});

test('accents, ampersands, hashes and line breaks reach WhatsApp intact', () => {
  const message = 'Peluquería Ñandú & Cía #1\n¿Cuánto cuesta? 100% + envío';
  expect(textOf(whatsappUrl('+53 1', message))).toBe(message);
});

test('the message carries name, need and details', () => {
  const m = contactMessage({ name: ' Ana ', need: 'ERP e inventario', details: ' Dos tiendas ' });
  expect(m).toBe('Hola, soy Ana. Me interesa: ERP e inventario.\n\nDos tiendas');
});

test('an empty or blank form says what is missing', () => {
  expect(Object.keys(validateContact({ name: '  ', need: 'x', details: '' }))).toEqual(['name', 'details']);
  expect(validateContact({ name: 'Ana', need: 'x', details: 'Una tienda' })).toEqual({});
});

test('without a phone there is no link, so no button can open an empty chat', () => {
  expect(whatsappUrl('')).toBeUndefined();
  expect(whatsappUrl(' ', 'Hola')).toBeUndefined();
});
