import type { CookieOptions } from '../models/cookie.models.ts';

export function setCookie(
  name: string,
  value: string,
  options: CookieOptions = {}
): void {
  // encodeURIComponent() იცავს სახელსა და მნიშვნელობას მძიმეების, წერტილ-მძიმეებისა და სფეისებისგან,
  // რომლებიც ქუქის სინტაქსში დაუშვებელია.
  const encodedName = encodeURIComponent(name);
  const encodedValue = encodeURIComponent(value);
  const segments: string[] = [`${encodedName}=${encodedValue}`];

  if (options.path) {
    segments.push(`path=${options.path}`);
  }

  if (options.domain) {
    segments.push(`domain=${options.domain}`);
  }

  if (typeof options.maxAge === 'number') {
    segments.push(`max-age=${options.maxAge}`);
  }

  // expires ატრიბუტს სჭირდება UTC/GMT თარიღის სტრინგი, რასაც Date.prototype.toUTCString() აბრუნებს.
  if (options.expires) {
    segments.push(`expires=${options.expires.toUTCString()}`);
  }

  if (options.sameSite) {
    segments.push(`SameSite=${options.sameSite}`);
  }

  // SameSite=None მოითხოვს Secure ატრიბუტს
  // თანამედროვე ბრაუზერებში SameSite=None მხოლოდ Secure ფლაგთან ერთად მიიღება;
  // ამ პირობით თავიდან ვიცილებთ ქუქის უხმოდ უარყოფას cross-site კონტექსტში.
  if (options.secure || options.sameSite === 'None') {
    segments.push('Secure');
  }

  if (options.partitioned) {
    segments.push('Partitioned');
  }

  // document.cookie არის accessor property (setter): ერთ ჯერზე ამატებს ან ანახლებს
  // მხოლოდ ერთ ქუქის და არ შლის სხვა არსებულ ქუქიებს.
  document.cookie = segments.join('; ');
}

export function getCookie(name: string): string | null {
  // ვამატებთ '='-ს, რათა მაგალითად "user"-ის ძებნისას შემთხვევით არ დაემთხვეს "username=".
  const targetPrefix = `${encodeURIComponent(name)}=`;

  // document.cookie კითხვისას აბრუნებს ';'-ით გამოყოფილ key=value წყვილების სტრინგს.
  const matchedItem = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(targetPrefix));

  if (!matchedItem) {
    return null;
  }

  const rawValue = matchedItem.slice(targetPrefix.length);

  // ვაბრუნებთ მხოლოდ მნიშვნელობას და ვხსნით URI კოდირებას decodeURIComponent()-ით.
  return decodeURIComponent(rawValue);
}

// item.trim() იცავს იმ შემთხვევისგან, როცა ';'-ის შემდეგ სფეისი არ არის ან დამატებითი whitespace გვხვდება.
export function hasCookie(name: string): boolean {
  const targetPrefix = `${encodeURIComponent(name)}=`;
  return document.cookie
    .split(';')
    .some((item) => item.trim().startsWith(targetPrefix));
}

// ქუქის წასაშლელად ვაყენებთ ცარიელ მნიშვნელობას, maxAge: 0-ს და expires-ს წარსულ თარიღზე (Epoch 0),
// თან ვინარჩუნებთ იგივე path-სა და domain-ს, რითაც ქუქი შეიქმნა.
export function deleteCookie(
  name: string,
  options: Pick<CookieOptions, 'path' | 'domain' | 'sameSite' | 'secure'> = {}
): void {
  setCookie(name, '', {
    path: options.path ?? '/',
    domain: options.domain,
    sameSite: options.sameSite ?? 'Lax',
    secure: options.secure,
    maxAge: 0,
    expires: new Date(0), // Thu, 01 Jan 1970 00:00:00 GMT
  });
}

export function setJsonCookie<T>(
  name: string,
  payload: T,
  options: CookieOptions = {}
): void {
  setCookie(name, JSON.stringify(payload), options);
}

// ქუქი ყოველთვის სტრინგულია; JSON.parse() მოთავსებულია try/catch ბლოკში,
// რომ დაზიანებულმა ან არასწორმა JSON სტრინგმა აპლიკაცია არ გათიშოს.
export function getJsonCookie<T>(name: string): T | null {
  const raw = getCookie(name);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
