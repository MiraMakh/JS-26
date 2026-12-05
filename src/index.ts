import { books, authors } from './constants/data.constants.js';
import {
  getBookSummary,
  addBook,
  formatToString,
  throwError,
} from './utils/utils.js';
import { Book, BookFormat } from './models/type.models.js';
import {
  deleteCookie,
  getJsonCookie,
  hasCookie,
  setCookie,
  setJsonCookie,
} from './services/cookie.service.ts';
import { UserPreferences } from './models/cookie.models.ts';
import {
  getJsonStorageItem,
  hasStorageItem,
  removeStorageItem,
  setJsonStorageItem,
  setStorageItem,
  subscribeToStorageChanges,
} from './services/storage.service.ts';
import { CartItem, UserSettings } from './models/storage.models.ts';

// --- არსებული წიგნების ჩვენება ---
console.log('არსებული წიგნები:');
books.forEach((book) => {
  console.log(getBookSummary(book));
});

// --- ახალი წიგნის დამატება ---
const newBook: Book = {
  id: 3,
  title: 'Advanced TypeScript',
  pages: 500,
  published: true,
  author: authors[0],
  genres: ['Programming', 'Advanced'],
  format: BookFormat.Hardcover,
  language: 'English',
};

addBook(books, newBook);
console.log('\nახალი წიგნი დამატებულია!\n');

// --- ყველა წიგნის ჩვენება ---
books.forEach((book) => {
  console.log(
    `${book.title} - ფორმატი: ${book.format ? formatToString(book.format) : 'No format'}`
  );
});

// JSON ობიექტის ჩაწერა და წაკითხვა
setJsonCookie<UserPreferences>(
  'ui_prefs',
  { theme: 'dark', language: 'ka' },
  { path: '/', maxAge: 60 * 60 * 24 * 30, sameSite: 'Lax', secure: false } // true/false ანახე
);

// კონსოლისთის
// document.cookie = 'debug_cookie=ok; path=/; SameSite=Lax';
// console.log('isSecureContext:', window.isSecureContext);
// console.log('document.cookie:', document.cookie);

const prefs = getJsonCookie<UserPreferences>('ui_prefs');
console.log(prefs?.theme); // "dark"

// ერთჯერადი ფლაგის შემოწმება და დაყენება
if (!hasCookie('onboarding_seen')) {
  setCookie('onboarding_seen', '1', { path: '/', maxAge: 60 * 60 * 24 * 365 });
  console.log('პირველი ვიზიტი — ტური გაეშვა');
}

// ქუქის წაშლა
// deleteCookie('onboarding_seen', { path: '/' });
// console.log(hasCookie('onboarding_seen')); // false

//კონსოლისთვის
// document.cookie = 'onboarding_seen=1; path=/; SameSite=Lax';
// console.log('before delete:', document.cookie.includes('onboarding_seen='));

// document.cookie = 'onboarding_seen=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
// console.log('after delete:', document.cookie.includes('onboarding_seen='));

// 1. localStorage: მუდმივი პარამეტრები და "Remember Me" (რჩება ბრაუზერის დახურვის შემდეგაც)
setJsonStorageItem<UserSettings>('local', 'user_settings', {
  theme: 'dark',
  rememberUsername: 'nika',
});

const savedSettings = getJsonStorageItem<UserSettings>(
  'local',
  'user_settings'
);
console.log('Saved theme:', savedSettings?.theme); // "dark"

// 2. sessionStorage: კონკრეტული ტაბის საყიდლების კალათა (იშლება ტაბის დახურვისთანავე)
function addToTabCart(newItem: CartItem): void {
  const currentCart =
    getJsonStorageItem<CartItem[]>('session', 'tab_cart') ?? [];
  currentCart.push(newItem);
  setJsonStorageItem<CartItem[]>('session', 'tab_cart', currentCart);
}

addToTabCart({ id: 'p-101', name: 'Laptop', quantity: 1 });
addToTabCart({ id: 'p-102', name: 'Mouse', quantity: 2 });
console.log(
  'Current tab cart:',
  getJsonStorageItem<CartItem[]>('session', 'tab_cart')
);

// 3. ერთჯერადი ფლაგის შემოწმება და წაშლა
if (!hasStorageItem('local', 'welcome_banner_seen')) {
  setStorageItem('local', 'welcome_banner_seen', '1');
  console.log('პირველი ვიზიტი — ბანერი გამოჩნდა');
}

removeStorageItem('local', 'welcome_banner_seen');
console.log('Has banner flag:', hasStorageItem('local', 'welcome_banner_seen')); // false

// 4. სხვა ტაბში მომხდარი ცვლილებების დაჭერა (მაგ. თემის სინქრონიზაცია ტაბებს შორის)
const unsubscribe = subscribeToStorageChanges((detail) => {
  if (detail.area === 'local' && detail.key === 'user_settings') {
    console.log('სხვა ტაბში განახლდა პარამეტრები:', detail.newValue);
  }
});

// საჭიროების შემთხვევაში მოსმენის შეწყვეტა:
// unsubscribe();
void unsubscribe;
