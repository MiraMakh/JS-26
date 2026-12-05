export type SameSitePolicy = 'Lax' | 'Strict' | 'None';
// ზღუდავს SameSite ატრიბუტის დასაშვებ მნიშვნელობებს, რათა შემთხვევით არ ჩაიწეროს არასწორი პოლიტიკა.

export interface CookieOptions {
  path?: string; // აბსოლუტური გზა (ნაგულისხმევად მიმდინარე გზა); არ არის უსაფრთხოების ბარიერი.
  domain?: string; // დომენი/ქვედომენები, რომლებზეც ქუქი ვრცელდება.
  maxAge?: number; // სიცოცხლის ხანგრძლივობა წამებში (0 ნიშნავს ქუქის წაშლას).
  expires?: Date; // კონკრეტული ვადის გასვლის თარიღი (გადაიყვანება toUTCString() ფორმატში).
  sameSite?: SameSitePolicy; // აკონტროლებს ქუქის გაგზავნას cross-site მოთხოვნებში.
  secure?: boolean; // მოითხოვს ქუქის გადაცემას მხოლოდ დაცული (HTTPS) არხით.
  partitioned?: boolean; // მიუთითებს დამოუკიდებელ გაყოფილ საცავზე (CHIPS).
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  language: 'ka' | 'en';
}
