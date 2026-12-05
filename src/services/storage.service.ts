import {
  StorageAreaType,
  StorageUpdateDetail,
} from '../models/storage.models.ts';

// ირჩევს localStorage-ს (მუდმივი საცავი) ან sessionStorage-ს (მხოლოდ მიმდინარე ტაბის სესია)
function getStorage(area: StorageAreaType): Storage {
  return area === 'local' ? window.localStorage : window.sessionStorage;
}

// ინახავს სტრინგს setItem() მეთოდით (უსაფრთხოა 'length' ან 'toString' მსგავსი გასაღებებისთვის)
export function setStorageItem(
  area: StorageAreaType,
  key: string,
  value: string
): void {
  getStorage(area).setItem(key, value);
}

// კითხულობს მნიშვნელობას გასაღებით; თუ ჩანაწერი არ არსებობს, აბრუნებს null-ს
export function getStorageItem(
  area: StorageAreaType,
  key: string
): string | null {
  return getStorage(area).getItem(key);
}

// ამოწმებს, არსებობს თუ არა კონკრეტული გასაღები არჩეულ საცავში
export function hasStorageItem(area: StorageAreaType, key: string): boolean {
  return getStorage(area).getItem(key) !== null;
}

// შლის კონკრეტულ ჩანაწერს გასაღების მიხედვით
export function removeStorageItem(area: StorageAreaType, key: string): void {
  getStorage(area).removeItem(key);
}

// ასუფთავებს არჩეული საცავის ყველა ჩანაწერს მიმდინარე origin-ის ფარგლებში
export function clearStorageArea(area: StorageAreaType): void {
  getStorage(area).clear();
}

// რადგან Web Storage მხოლოდ სტრინგებს ინახავს, ობიექტებსა და მასივებს ვაქცევთ JSON სტრინგად
export function setJsonStorageItem<T>(
  area: StorageAreaType,
  key: string,
  payload: T
): void {
  setStorageItem(area, key, JSON.stringify(payload));
}

// კითხულობს JSON სტრინგს და try/catch ბლოკით უსაფრთხოდ აბრუნებს საწყის ტიპიზებულ მონაცემს
export function getJsonStorageItem<T>(
  area: StorageAreaType,
  key: string
): T | null {
  const raw = getStorageItem(area, key);
  if (raw === null) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

// უსმენს 'storage' მოვლენას — ირთვება სხვა ღია ტაბებში/ფანჯრებში (იმავე origin-ზე) ცვლილებისას
export function subscribeToStorageChanges(
  onUpdate: (detail: StorageUpdateDetail) => void
): () => void {
  const listener = (event: StorageEvent): void => {
    const area: StorageAreaType =
      event.storageArea === window.sessionStorage ? 'session' : 'local';

    onUpdate({
      key: event.key,
      oldValue: event.oldValue,
      newValue: event.newValue,
      url: event.url,
      area,
    });
  };

  window.addEventListener('storage', listener);

  // აბრუნებს გამომწერის გასაუქმებელ ფუნქციას (memory leak-ის თავიდან ასაცილებლად)
  return () => {
    window.removeEventListener('storage', listener);
  };
}
