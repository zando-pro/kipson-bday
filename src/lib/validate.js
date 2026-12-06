// Indian mobile numbers: 10 digits starting with 6, 7, 8 or 9.
export const isPhone = (v) => /^[6-9]\d{9}$/.test(v);

// Indian pincodes: 6 digits, never starting with 0.
export const isPincode = (v) => /^[1-9]\d{5}$/.test(v);

export const isLink = (v) => {
  try {
    const url = new URL(v.trim());
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
};

/** Keeps only digits, up to `max` characters (for phone & pincode inputs). */
export const digitsOnly = (v, max) => v.replace(/\D/g, '').slice(0, max);

/** Validates checkout details; returns { field: 'errors.key' } for each problem. */
export function validateCheckout(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'errors.name';
  if (!isPhone(f.phone)) e.phone = 'errors.phone';
  if (f.address.trim().length < 8) e.address = 'errors.address';
  if (f.city.trim().length < 2) e.city = 'errors.city';
  if (!f.state) e.state = 'errors.state';
  if (!isPincode(f.pincode)) e.pincode = 'errors.pincode';
  return e;
}

export function validateCustom(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'errors.name';
  if (!isPhone(f.phone)) e.phone = 'errors.phone';
  if (f.what.trim().length < 5) e.what = 'errors.what';
  if (f.refLink.trim() && !isLink(f.refLink)) e.refLink = 'errors.link';
  return e;
}
