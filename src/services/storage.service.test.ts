// ვაიმპორტებთ შესამოწმებელ Web Storage ფუნქციებს შესაბამისი მოდულიდან
import {
  setStorageItem,
  getStorageItem,
  hasStorageItem,
  removeStorageItem,
  clearStorageArea,
  setJsonStorageItem,
  getJsonStorageItem,
  subscribeToStorageChanges,
} from './storage.service.ts';
// ვაიმპორტებთ ტიპებს storage.models.ts ფაილიდან
import type { StorageUpdateDetail } from '../models/storage.models.ts';

// დამხმარე ფუნქცია, რომელიც Node.js გარემოში ქმნის ბრაუზერის Storage ინტერფეისის (localStorage/sessionStorage) იმიტაციას
function createMockStorage(): Storage {
  // ვქმნით შიდა Map-ს მონაცემების შესანახად
  const store = new Map<string, string>();

  // ვაბრუნებთ ობიექტს, რომელიც ზუსტად იმეორებს Web Storage API-ის მეთოდებს
  return {
    // აბრუნებს საცავში შენახული ჩანაწერების რაოდენობას
    get length(): number {
      return store.size;
    },
    // აბრუნებს გასაღებს მითითებული ინდექსის მიხედვით
    key(index: number): string | null {
      return Array.from(store.keys())[index] ?? null;
    },
    // კითხულობს მნიშვნელობას გასაღებით ან აბრუნებს null-ს
    getItem(key: string): string | null {
      return store.has(key) ? store.get(key)! : null;
    },
    // ინახავს ან ანახლებს ჩანაწერს გასაღებით
    setItem(key: string, value: string): void {
      store.set(key, String(value));
    },
    // შლის კონკრეტულ ჩანაწერს
    removeItem(key: string): void {
      store.delete(key);
    },
    // ასუფთავებს მთელ საცავს
    clear(): void {
      store.clear();
    },
  };
}

// ვქმნით მთავარ სატესტო ჯგუფს (suite) Web Storage უტილიტების შესამოწმებლად
describe('Storage Service', () => {
  // ვინახავთ localStorage-ის სატესტო ობიექტს
  let localStorageMock: Storage;
  // ვინახავთ sessionStorage-ის სატესტო ობიექტს
  let sessionStorageMock: Storage;
  // ვინახავთ რეგისტრირებულ 'storage' event listener-ებს მოვლენების სიმულაციისთვის
  let storageListeners: Array<(event: StorageEvent) => void>;

  // თითოეული ტესტის წინ თავიდან ვქმნით სუფთა გარემოს და window ობიექტს
  beforeEach(() => {
    // ვქმნით სუფთა localStorage-ის იმიტაციას
    localStorageMock = createMockStorage();
    // ვქმნით სუფთა sessionStorage-ის იმიტაციას
    sessionStorageMock = createMockStorage();
    // ვასუფთავებთ listener-ების სიას
    storageListeners = [];

    // Node.js გარემოში ვქმნით გლობალურ window ობიექტს საჭირო თვისებებითა და მეთოდებით
    Object.defineProperty(globalThis, 'window', {
      // ვაძლევთ წაშლის/შეცვლის უფლებას ტესტის შემდეგ
      configurable: true,
      // ვაძლევთ გადაწერის უფლებას
      writable: true,
      // ვსაზღვრავთ window ობიექტის შიგთავსს
      value: {
        // ვამაგრებთ localStorage-ის იმიტაციას
        localStorage: localStorageMock,
        // ვამაგრებთ sessionStorage-ის იმიტაციას
        sessionStorage: sessionStorageMock,
        // ვქმნით addEventListener-ის Jest mock ფუნქციას
        addEventListener: jest.fn(
          (type: string, listener: EventListenerOrEventListenerObject) => {
            // თუ მოვლენა არის 'storage' და გადმოცემულია ფუნქცია, ვამატებთ სიაში
            if (type === 'storage' && typeof listener === 'function') {
              storageListeners.push(listener as (event: StorageEvent) => void);
            }
          }
        ),
        // ვქმნით removeEventListener-ის Jest mock ფუნქციას
        removeEventListener: jest.fn(
          (type: string, listener: EventListenerOrEventListenerObject) => {
            // თუ მოვლენა არის 'storage', ვშლით შესაბამის ფუნქციას სიიდან
            if (type === 'storage') {
              storageListeners = storageListeners.filter(
                (fn) => fn !== listener
              );
            }
          }
        ),
      },
    });
  });

  // თითოეული ტესტის შემდეგ ვასუფთავებთ გლობალურ window ობიექტსა და mock-ებს
  afterEach(() => {
    // ვშლით ხელოვნურად შექმნილ window ობიექტს globalThis-დან
    Reflect.deleteProperty(globalThis, 'window');
    // ვასუფთავებთ ყველა Jest spy-სა და mock-ს
    jest.restoreAllMocks();
  });

  // ტესტების ქვეჯგუფი setStorageItem და getStorageItem ფუნქციებისთვის
  describe('setStorageItem & getStorageItem', () => {
    // ვამოწმებთ მონაცემის შენახვასა და წაკითხვას localStorage-ში ('local')
    it('should store and retrieve a string item in localStorage', () => {
      // ვინახავთ მნიშვნელობას 'local' საცავში
      setStorageItem('local', 'theme', 'dark');

      // ვამოწმებთ, რომ getStorageItem აბრუნებს შენახულ მნიშვნელობას
      expect(getStorageItem('local', 'theme')).toBe('dark');
      // ვრწმუნდებით, რომ მონაცემი არ მოხვდა sessionStorage-ში (იზოლაციის შემოწმება)
      expect(getStorageItem('session', 'theme')).toBeNull();
    });

    // ვამოწმებთ მონაცემის შენახვასა და წაკითხვას sessionStorage-ში ('session')
    it('should store and retrieve a string item in sessionStorage', () => {
      // ვინახავთ მნიშვნელობას 'session' საცავში
      setStorageItem('session', 'step', '2');

      // ვამოწმებთ, რომ getStorageItem აბრუნებს შენახულ მნიშვნელობას
      expect(getStorageItem('session', 'step')).toBe('2');
      // ვრწმუნდებით, რომ მონაცემი არ მოხვდა localStorage-ში
      expect(getStorageItem('local', 'step')).toBeNull();
    });

    // ვამოწმებთ, რომ არარსებული გასაღების წაკითხვისას ბრუნდება null
    it('should return null when key does not exist', () => {
      // ვამოწმებთ შედეგს არარსებულ გასაღებზე
      expect(getStorageItem('local', 'missingKey')).toBeNull();
    });

    // ვამოწმებთ დაცულ/სპეციალურ გასაღებებთან ('length', 'toString') უსაფრთხო მუშაობას
    it('should safely handle reserved property names like "length" and "toString"', () => {
      // ვინახავთ მნიშვნელობებს სპეციალური სახელებით
      setStorageItem('local', 'length', 'customLength');
      setStorageItem('local', 'toString', 'customToString');

      // ვამოწმებთ, რომ ორივე მნიშვნელობა სწორად იკითხება და არ იწვევს შეცდომას
      expect(getStorageItem('local', 'length')).toBe('customLength');
      expect(getStorageItem('local', 'toString')).toBe('customToString');
    });
  });

  // ტესტების ქვეჯგუფი hasStorageItem ფუნქციისთვის
  describe('hasStorageItem', () => {
    // ვამოწმებთ, რომ არსებულ გასაღებზე აბრუნებს true-ს (მაშინაც კი, როცა მნიშვნელობა ცარიელი სტრინგია)
    it('should return true if key exists, even when value is an empty string', () => {
      // ვინახავთ ცარიელ სტრინგს
      setStorageItem('local', 'emptyVal', '');

      // ვამოწმებთ, რომ hasStorageItem აბრუნებს true-ს
      expect(hasStorageItem('local', 'emptyVal')).toBe(true);
    });

    // ვამოწმებთ, რომ არარსებულ გასაღებზე აბრუნებს false-ს
    it('should return false if key does not exist', () => {
      // ვამოწმებთ შედეგს არარსებულ გასაღებზე
      expect(hasStorageItem('session', 'unknown')).toBe(false);
    });
  });

  // ტესტების ქვეჯგუფი removeStorageItem ფუნქციისთვის
  describe('removeStorageItem', () => {
    // ვამოწმებთ კონკრეტული ჩანაწერის წაშლას ისე, რომ სხვა ჩანაწერები ხელუხლებელი დარჩეს
    it('should remove only the specified item from the chosen storage area', () => {
      // ვინახავთ ორ ჩანაწერს localStorage-ში
      setStorageItem('local', 'token', '123');
      setStorageItem('local', 'user', 'nino');

      // ვშლით მხოლოდ 'token'-ს
      removeStorageItem('local', 'token');

      // ვამოწმებთ, რომ 'token' წაიშალა
      expect(hasStorageItem('local', 'token')).toBe(false);
      // ვამოწმებთ, რომ 'user' ისევ ადგილზეა
      expect(getStorageItem('local', 'user')).toBe('nino');
    });
  });

  // ტესტების ქვეჯგუფი clearStorageArea ფუნქციისთვის
  describe('clearStorageArea', () => {
    // ვამოწმებთ არჩეული საცავის სრულად გასუფთავებას მეორე საცავზე გავლენის გარეშე
    it('should clear all items in the target area without affecting the other area', () => {
      // ვამატებთ ჩანაწერებს localStorage-ში
      setStorageItem('local', 'a', '1');
      setStorageItem('local', 'b', '2');
      // ვამატებთ ჩანაწერს sessionStorage-ში
      setStorageItem('session', 'c', '3');

      // ვასუფთავებთ მხოლოდ 'local' საცავს
      clearStorageArea('local');

      // ვამოწმებთ, რომ 'local' საცავი სრულად ცარიელია
      expect(hasStorageItem('local', 'a')).toBe(false);
      expect(hasStorageItem('local', 'b')).toBe(false);
      // ვამოწმებთ, რომ 'session' საცავის მონაცემი შენარჩუნებულია
      expect(getStorageItem('session', 'c')).toBe('3');
    });
  });

  // ტესტების ქვეჯგუფი setJsonStorageItem და getJsonStorageItem ფუნქციებისთვის
  describe('setJsonStorageItem & getJsonStorageItem', () => {
    // ვსაზღვრავთ სატესტო ინტერფეისს ობიექტის ტიპის შესამოწმებლად
    interface CartItem {
      id: number;
      title: string;
    }

    // ვამოწმებთ ობიექტებისა და მასივების JSON-ად შენახვას და უკან წაკითხვას
    it('should serialize and deserialize typed objects and arrays', () => {
      // ვქმნით სატესტო მასივს
      const cart: CartItem[] = [{ id: 1, title: 'Book' }];

      // ვინახავთ მასივს JSON ფორმატით
      setJsonStorageItem('local', 'cart', cart);
      // ვკითხულობთ და ვაბრუნებთ მასივს საწყისი ტიპით
      const result = getJsonStorageItem<CartItem[]>('local', 'cart');

      // ვამოწმებთ, რომ დაბრუნებული მასივი ზუსტად ემთხვევა საწყისს
      expect(result).toEqual(cart);
    });

    // ვამოწმებთ, რომ არარსებული გასაღების შემთხვევაში ბრუნდება null
    it('should return null when key does not exist', () => {
      // ვამოწმებთ შედეგს არარსებულ გასაღებზე
      expect(getJsonStorageItem('local', 'nonExistentJson')).toBeNull();
    });

    // ვამოწმებთ, რომ დაზიანებული JSON სტრინგის წაკითხვისას ფუნქცია არ ისვრის შეცდომას და აბრუნებს null-ს
    it('should return null without throwing when stored value is malformed JSON', () => {
      // ხელით ვწერთ არავალიდურ JSON სტრინგს
      setStorageItem('local', 'brokenJson', '{not-valid-json');

      // ვრწმუნდებით, რომ getJsonStorageItem არ აგდებს გამონაკლისს (error)
      expect(() => getJsonStorageItem('local', 'brokenJson')).not.toThrow();
      // ვამოწმებთ, რომ უსაფრთხოდ აბრუნებს null-ს
      expect(getJsonStorageItem('local', 'brokenJson')).toBeNull();
    });
  });

  // ტესტების ქვეჯგუფი subscribeToStorageChanges ფუნქციისთვის
  describe('subscribeToStorageChanges', () => {
    // ვამოწმებთ 'storage' მოვლენის დამუშავებას localStorage-ის ცვლილებისას
    it('should invoke callback with normalized StorageUpdateDetail for localStorage events', () => {
      // ვქმნით Jest mock ფუნქციას ცვლილებების მისაღებად
      const onUpdate = jest.fn<void, [StorageUpdateDetail]>();
      // ვააქტიურებთ გამოწერას
      subscribeToStorageChanges(onUpdate);

      // ვქმნით სატესტო StorageEvent ობიექტს localStorage-ისთვის
      const mockEvent = {
        key: 'username',
        oldValue: 'oldUser',
        newValue: 'newUser',
        url: 'https://example.com/profile',
        storageArea: window.localStorage,
      } as StorageEvent;

      // ხელით ვიძახებთ დარეგისტრირებულ listener-ებს
      storageListeners.forEach((listener) => listener(mockEvent));

      // ვამოწმებთ, რომ onUpdate გამოიძახა სწორი სტრუქტურითა და area: 'local' მნიშვნელობით
      expect(onUpdate).toHaveBeenCalledTimes(1);
      expect(onUpdate).toHaveBeenCalledWith({
        key: 'username',
        oldValue: 'oldUser',
        newValue: 'newUser',
        url: 'https://example.com/profile',
        area: 'local',
      });
    });

    // ვამოწმებთ, რომ sessionStorage-ის მოვლენისას area განისაზღვრება როგორც 'session'
    it('should identify area as "session" when event.storageArea is window.sessionStorage', () => {
      // ვქმნით Jest mock ფუნქციას
      const onUpdate = jest.fn<void, [StorageUpdateDetail]>();
      // ვააქტიურებთ გამოწერას
      subscribeToStorageChanges(onUpdate);

      // ვქმნით სატესტო StorageEvent ობიექტს sessionStorage-ისთვის
      const mockEvent = {
        key: 'tabToken',
        oldValue: null,
        newValue: 'xyz',
        url: 'https://example.com',
        storageArea: window.sessionStorage,
      } as StorageEvent;

      // ვააქტიურებთ მოვლენას
      storageListeners.forEach((listener) => listener(mockEvent));

      // ვამოწმებთ, რომ area არის 'session'
      expect(onUpdate).toHaveBeenCalledWith(
        expect.objectContaining({ area: 'session', key: 'tabToken' })
      );
    });

    // ვამოწმებთ, რომ დაბრუნებული unsubscribe ფუნქცია ხსნის listener-ს და წყვეტს შეტყობინებების მიღებას
    it('should remove event listener when unsubscribe function is called', () => {
      // ვქმნით Jest mock ფუნქციას
      const onUpdate = jest.fn();
      // ვინახავთ გამოწერის გამაუქმებელ ფუნქციას
      const unsubscribe = subscribeToStorageChanges(onUpdate);

      // ვამოწმებთ, რომ addEventListener გამოიძახა
      expect(window.addEventListener).toHaveBeenCalledWith(
        'storage',
        expect.any(Function)
      );

      // ვაუქმებთ გამოწერას
      unsubscribe();

      // ვამოწმებთ, რომ removeEventListener გამოიძახა
      expect(window.removeEventListener).toHaveBeenCalledWith(
        'storage',
        expect.any(Function)
      );

      // ვცდილობთ მოვლენის გაშვებას გამოწერის გაუქმების შემდეგ
      storageListeners.forEach((listener) =>
        listener({ storageArea: window.localStorage } as StorageEvent)
      );

      // ვრწმუნდებით, რომ callback აღარ გამოძახებულა
      expect(onUpdate).not.toHaveBeenCalled();
    });
  });
});
