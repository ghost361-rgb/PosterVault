/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrUpdateCartItem,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  DELIVERY_CHARGE_PKR,
  filterPosters,
  formatPkr,
  generateNextOrderNumber,
  removeCartItem,
  setCartItemQuantity,
  validateCheckoutForm,
  validatePakistaniPhone,
} from './commerce';
import { INITIAL_POSTERS } from '../data/catalog';

test('validatePakistaniPhone accepts the 4 allowed formats and normalizes spacing', () => {
  const validCases = [
    ['03001234567', '0300 1234567'],
    ['0349 1595901', '0349 1595901'],
    ['+923001234567', '+92 300 1234567'],
    ['+92 333 9821407', '+92 333 9821407'],
  ];
  for (const [input, expected] of validCases) {
    const res = validatePakistaniPhone(input);
    assert.equal(res.valid, true, `Expected ${input} to be valid`);
    assert.equal(res.normalized, expected);
  }
});

test('validatePakistaniPhone rejects malformed or non-mobile numbers', () => {
  const invalidCases = [
    '',
    '   ',
    '12345',
    '04235761999',
    '0300-1234567',
    '0300 123456',
    '0300 12345678',
    '923001234567',
    '+92 42 12345678',
    '+92 0300 1234567',
    '0300 abcdefg',
  ];
  for (const input of invalidCases) {
    const res = validatePakistaniPhone(input);
    assert.equal(res.valid, false, `Expected ${input} to be invalid`);
    assert.ok(res.error && res.error.length > 0);
  }
});

test('calculateCartTotals applies flat Rs 300 delivery only when cart is non-empty', () => {
  assert.deepEqual(calculateCartTotals([]), {
    itemCount: 0,
    subtotal: 0,
    deliveryCharge: 0,
    grandTotal: 0,
  });

  const poster = INITIAL_POSTERS[0];
  let cart = addOrUpdateCartItem([], poster, 'A2', 2);
  cart = addOrUpdateCartItem(cart, poster, 'A4', 1);
  cart = addOrUpdateCartItem(cart, poster, 'A2', 1); // total A2 = 3 (9600) + A4 = 1 (1500) = 11100

  assert.deepEqual(calculateCartTotals(cart), {
    itemCount: 4,
    subtotal: 11100,
    deliveryCharge: DELIVERY_CHARGE_PKR,
    grandTotal: 11400,
  });

  cart = setCartItemQuantity(cart, poster.id, 'A2', 0);
  assert.equal(cart.length, 1);
  cart = removeCartItem(cart, poster.id, 'A4');
  assert.equal(cart.length, 0);
});

test('filterPosters filters by category and search query accurately', () => {
  assert.equal(INITIAL_POSTERS.length, 12);
  assert.equal(filterPosters(INITIAL_POSTERS, 'Anime Art', '').length, 2);
  assert.equal(filterPosters(INITIAL_POSTERS, 'Anime Art', 'ronin').length, 1);
  assert.equal(filterPosters(INITIAL_POSTERS, 'All', 'karakoram').length, 1);
  assert.equal(filterPosters(INITIAL_POSTERS, 'Sports', 'nonexistent').length, 0);
});

test('generateNextOrderNumber increments cleanly from existing orders', () => {
  assert.equal(generateNextOrderNumber([]), 'PV-1001');
  assert.equal(
    generateNextOrderNumber([{ orderNumber: 'PV-1001' }, { orderNumber: 'PV-1002' }]),
    'PV-1003',
  );
  assert.equal(
    generateNextOrderNumber([{ orderNumber: 'PV-1042' }, { orderNumber: 'PV-1009' }]),
    'PV-1043',
  );
});

test('validateCheckoutForm reports inline errors for missing or invalid fields', () => {
  const errs = validateCheckoutForm({
    fullName: '',
    phone: '0421234567',
    address: 'Short',
    city: '',
    notes: '',
  });
  assert.ok(errs.fullName);
  assert.ok(errs.phone);
  assert.ok(errs.address);
  assert.ok(errs.city);

  const ok = validateCheckoutForm({
    fullName: 'Hamza Tariq',
    phone: '+92 349 1595901',
    address: 'House 14-B, Satellite Town',
    city: 'Gujranwala',
    notes: '',
  });
  assert.deepEqual(ok, {});
});

test('formatPkr and buildWhatsAppOrderUrl produce expected strings', () => {
  assert.equal(formatPkr(1500), 'Rs 1,500');
  assert.equal(formatPkr(3200), 'Rs 3,200');
  const url = buildWhatsAppOrderUrl('PV-1005', 'Hamza Tariq', 3500);
  assert.ok(url.startsWith('https://wa.me/923491595901?text='));
  assert.ok(decodeURIComponent(url).includes('PV-1005'));
});
