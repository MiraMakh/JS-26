// ვაიმპორტებთ ქუქის სამართავ ფუნქციებს შესაბამისი მოდულიდან
import {
  setCookie,
  getCookie,
  hasCookie,
  deleteCookie,
  setJsonCookie,
  getJsonCookie,
} from './cookie.service.ts';

// ვქმნით მთავარ სატესტო ჯგუფს (suite) ქუქის უტილიტების შესამოწმებლად
describe('Cookie Service', () => {
  // ვქმნით Map ტიპის ცვლადს ქუქების მეხსიერებაში შესანახად (ბრაუზერის საცავის სიმულაციისთვის)
  let cookieStore: Map<string, string>;
  // ვინახავთ ბოლოს მინიჭებულ სრულ ქუქის სტრინგს ატრიბუტების (path, max-age და ა.შ.) შესამოწმებლად
  let lastAssignedCookie: string;

  // თითოეული ტესტის გაშვებამდე ვასუფთავებთ გარემოს და თავიდან ვქმნით document.cookie-ს იმიტაციას
  beforeEach(() => {
    // ვასუფთავებთ ქუქების საცავს
    cookieStore = new Map();
    // ვასუფთავებთ ბოლოს ჩაწერილი ქუქის სტრინგს
    lastAssignedCookie = '';

    // Node.js გარემოში ვქმნით გლობალურ document ობიექტს browser-ის document.cookie-ს სიმულაციისთვის
    Object.defineProperty(globalThis, 'document', {
      // ვაძლევთ უფლებას, რომ ტესტის შემდეგ ეს თვისება წაიშალოს ან შეიცვალოს
      configurable: true,
      // ვაძლევთ მნიშვნელობის გადაწერის უფლებას
      writable: true,
      // ვსაზღვრავთ document ობიექტის შიგთავსს
      value: {
        // getter: document.cookie-ს წაკითხვისას აბრუნებს შენახულ ქუქებს '; '-ით გამოყოფილი სტრინგის სახით
        get cookie(): string {
          return (
            Array.from(cookieStore.entries())
              // თითოეულ წყვილს ვაქცევთ "key=value" ფორმატში
              .map(([key, val]) => `${key}=${val}`)
              // ვაერთიანებთ ყველა ქუქის ერთ სტრინგად
              .join('; ')
          );
        },
        // setter: document.cookie-ზე მნიშვნელობის მინიჭებისას ამუშავებს და ინახავს ქუქის
        set cookie(rawCookie: string) {
          // ვინახავთ გადაცემულ სრულ სტრინგს შესამოწმებლად
          lastAssignedCookie = rawCookie;
          // ვყოფთ ქუქის სახელ/მნიშვნელობასა (firstPair) და დანარჩენ ატრიბუტებად
          const [firstPair, ...attributes] = rawCookie.split('; ');
          // ვპოულობთ პირველი '=' სიმბოლოს ინდექსს
          const eqIndex = firstPair.indexOf('=');
          // თუ '=' არ მოიძებნა, ქუქი არასწორია და ვწყვეტთ შესრულებას
          if (eqIndex === -1) return;

          // ვიღებთ ქუქის კოდირებულ სახელს '='-მდე
          const key = firstPair.slice(0, eqIndex);
          // ვიღებთ ქუქის კოდირებულ მნიშვნელობას '='-ის შემდეგ
          const value = firstPair.slice(eqIndex + 1);

          // ვამოწმებთ, გადმოცემულია თუ არა max-age=0 (რაც ბრაუზერში ქუქის წაშლას ნიშნავს)
          const isExpired = attributes.some(
            (attr) => attr.toLowerCase() === 'max-age=0'
          );

          // თუ ვადა ამოწურულია, ვშლით ქუქის საცავიდან
          if (isExpired) {
            cookieStore.delete(key);
          } else {
            // წინააღმდეგ შემთხვევაში ვინახავთ ან ვანახლებთ ქუქის საცავში
            cookieStore.set(key, value);
          }
        },
      },
    });
  });

  // თითოეული ტესტის დასრულების შემდეგ ვასუფთავებთ გლობალურ ცვლილებებს
  afterEach(() => {
    // ვშლით ხელოვნურად შექმნილ document ობიექტს globalThis-დან
    Reflect.deleteProperty(globalThis, 'document');
    // ვასუფთავებთ ყველა Jest spy-სა და mock-ს
    jest.restoreAllMocks();
  });

  // ტესტების ქვეჯგუფი setCookie ფუნქციისთვის
  describe('setCookie', () => {
    // ვამოწმებთ სპეციალური სიმბოლოებისა და სფეისების სწორ URI კოდირებას
    it('should encode name and value properly', () => {
      // ვიძახებთ setCookie-ს სახელითა და მნიშვნელობით, რომლებიც შეიცავს სფეისებს, წერტილ-მძიმესა და მძიმეს
      setCookie('user name', 'hello; world=1,2');

      // ვამოწმებთ, რომ document.cookie-ს მიენიჭა სწორად კოდირებული სტრინგი
      expect(lastAssignedCookie).toBe('user%20name=hello%3B%20world%3D1%2C2');
    });

    // ვამოწმებთ ყველა შესაძლო CookieOptions პარამეტრის სწორად ფორმირებას
    it('should include all provided CookieOptions attributes', () => {
      // ვქმნით ვადის გასვლის ფიქსირებულ თარიღს
      const expiresDate = new Date('2026-12-31T23:59:59.000Z');

      // ვიძახებთ setCookie-ს ყველა ოფციით
      setCookie('session', 'abc123', {
        path: '/admin',
        domain: 'example.com',
        maxAge: 3600,
        expires: expiresDate,
        sameSite: 'Strict',
        secure: true,
        partitioned: true,
      });

      // ვამოწმებთ, რომ ყველა ატრიბუტი ზუსტი თანმიმდევრობით და ფორმატით ჩაიწერა
      expect(lastAssignedCookie).toBe(
        `session=abc123; path=/admin; domain=example.com; max-age=3600; expires=${expiresDate.toUTCString()}; SameSite=Strict; Secure; Partitioned`
      );
    });

    // ვამოწმებთ, რომ maxAge: 0 არ იგნორირდება (როგორც falsy მნიშვნელობა) და ემატება max-age=0
    it('should include max-age=0 when maxAge is explicitly 0', () => {
      // ვაყენებთ ქუქის maxAge: 0 პარამეტრით
      setCookie('temp', '1', { maxAge: 0 });

      // ვამოწმებთ, რომ სტრინგში ნამდვილად მოხვდა max-age=0
      expect(lastAssignedCookie).toBe('temp=1; max-age=0');
    });

    // ვამოწმებთ, რომ SameSite=None-ის დროს ავტომატურად ემატება Secure ატრიბუტი
    it('should automatically add Secure flag when sameSite is "None"', () => {
      // ვიძახებთ setCookie-ს მხოლოდ sameSite: 'None' პარამეტრით
      setCookie('crossSite', 'token', { sameSite: 'None' });

      // ვამოწმებთ, რომ ავტომატურად დაემატა Secure ფლაგი
      expect(lastAssignedCookie).toBe('crossSite=token; SameSite=None; Secure');
    });

    // ვამოწმებთ, რომ Secure ფლაგი ორჯერ არ ჩაიწერება, თუ both sameSite='None' და secure=true გადმოეცა
    it('should not duplicate Secure flag when both sameSite="None" and secure=true are set', () => {
      // გადავცემთ ორივე პარამეტრს ერთდროულად
      setCookie('crossSite', 'token', { sameSite: 'None', secure: true });

      // ვამოწმებთ, რომ Secure მხოლოდ ერთხელ ფიგურირებს
      expect(lastAssignedCookie).toBe('crossSite=token; SameSite=None; Secure');
    });
  });

  // ტესტების ქვეჯგუფი getCookie ფუნქციისთვის
  describe('getCookie', () => {
    // ვამოწმებთ არსებული ქუქის დეკოდირებული მნიშვნელობის დაბრუნებას
    it('should return decoded value for an existing cookie', () => {
      // ვინახავთ ქუქის მძიმითა და ძახილის ნიშნით
      setCookie('greeting', 'Hello, Tbilisi!');

      // ვამოწმებთ, რომ getCookie აბრუნებს საწყის, დეკოდირებულ სტრინგს
      expect(getCookie('greeting')).toBe('Hello, Tbilisi!');
    });

    // ვამოწმებთ, რომ არარსებული ქუქის ძებნისას ბრუნდება null
    it('should return null when cookie does not exist', () => {
      // ვინახავთ სხვა ქუქის
      setCookie('username', 'giorgi');

      // ვამოწმებთ, რომ არარსებულ სახელზე ბრუნდება null
      expect(getCookie('nonExistent')).toBeNull();
    });

    // ვამოწმებთ, რომ მსგავსი პრეფიქსის მქონე ქუქები (user და username) ერთმანეთში არ აირევა
    it('should not falsely match prefix collisions (e.g., "user" vs "username")', () => {
      // ვინახავთ ქუქის სახელით "username"
      setCookie('username', 'giorgi');

      // ვეძებთ "user"-ს და ვრწმუნდებით, რომ null ბრუნდება
      expect(getCookie('user')).toBeNull();
    });

    // ვამოწმებთ სფეისების შემცველი (კოდირებული) სახელის მქონე ქუქის წაკითხვას
    it('should handle encoded cookie names accurately', () => {
      // ვინახავთ ქუქის, რომლის სახელიც შეიცავს სფეისს
      setCookie('my key', 'my value');

      // ვამოწმებთ, რომ ზუსტი სახელით ხდება მისი პოვნა და წაკითხვა
      expect(getCookie('my key')).toBe('my value');
    });
  });

  // ტესტების ქვეჯგუფი hasCookie ფუნქციისთვის
  describe('hasCookie', () => {
    // ვამოწმებთ, რომ არსებულ ქუქიზე აბრუნებს true-ს
    it('should return true if cookie exists', () => {
      // ვქმნით ქუქის "theme"
      setCookie('theme', 'dark');

      // ვამოწმებთ, რომ hasCookie აბრუნებს true-ს
      expect(hasCookie('theme')).toBe(true);
    });

    // ვამოწმებთ, რომ არარსებულ ან მხოლოდ მსგავსი პრეფიქსის მქონე ქუქიზე აბრუნებს false-ს
    it('should return false if cookie does not exist or only shares a prefix', () => {
      // ვქმნით ქუქის "themeMode"
      setCookie('themeMode', 'dark');

      // ვამოწმებთ, რომ "theme"-ზე აბრუნებს false-ს
      expect(hasCookie('theme')).toBe(false);
    });

    // ვამოწმებთ ქუქის პოვნას მაშინაც, როცა ';'-ის შემდეგ სფეისი არ წერია ან ზედმეტი სფეისებია
    it('should detect cookies even when semicolon separator has no trailing space', () => {
      // ხელით ვუწერთ document.cookie-ს არასტანდარტულ დაშორებებს
      Object.defineProperty(globalThis.document, 'cookie', {
        get: () => 'a=1;b=2;  c=3',
      });

      // ვამოწმებთ, რომ item.trim()-ის დახმარებით ორივე ქუქი სწორად მოიძებნება
      expect(hasCookie('b')).toBe(true);
      expect(hasCookie('c')).toBe(true);
    });
  });

  // ტესტების ქვეჯგუფი deleteCookie ფუნქციისთვის
  describe('deleteCookie', () => {
    // ვამოწმებთ ქუქის წაშლას სტანდარტული პარამეტრებით (path='/' და sameSite='Lax')
    it('should expire cookie with default path="/" and sameSite="Lax"', () => {
      // ჯერ ვქმნით ქუქის
      setCookie('token', 'secret');
      // ვრწმუნდებით, რომ ქუქი ნამდვილად არსებობს
      expect(hasCookie('token')).toBe(true);

      // ვშლით ქუქის
      deleteCookie('token');

      // ვამოწმებთ, რომ გაიგზავნა ცარიელი მნიშვნელობა, max-age=0 და Epoch 0 თარიღი
      expect(lastAssignedCookie).toBe(
        'token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax'
      );
      // ვამოწმებთ, რომ ქუქი საცავიდან წაიშალა
      expect(hasCookie('token')).toBe(false);
    });

    // ვამოწმებთ, რომ წაშლისას ნარჩუნდება მომხმარებლის მიერ გადაცემული path, domain, sameSite და secure
    it('should preserve custom path, domain, sameSite, and secure options when deleting', () => {
      // ვშლით ქუქის კონკრეტული ოფციების მითითებით
      deleteCookie('token', {
        path: '/dashboard',
        domain: 'sub.example.com',
        sameSite: 'None',
        secure: true,
      });

      // ვამოწმებთ, რომ წაშლის სტრინგში შენარჩუნებულია ყველა მითითებული ატრიბუტი
      expect(lastAssignedCookie).toBe(
        'token=; path=/dashboard; domain=sub.example.com; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=None; Secure'
      );
    });
  });

  // ტესტების ქვეჯგუფი setJsonCookie და getJsonCookie ფუნქციებისთვის
  describe('setJsonCookie & getJsonCookie', () => {
    // ვსაზღვრავთ სატესტო ინტერფეისს ტიპიზაციის შესამოწმებლად
    interface UserPrefs {
      theme: 'light' | 'dark';
      itemsPerPage: number;
    }

    // ვამოწმებთ ობიექტის JSON-ად სერიალიზაციასა და უკან ობიექტად წაკითხვას
    it('should serialize and deserialize typed JSON objects', () => {
      // ვქმნით სატესტო ობიექტს
      const prefs: UserPrefs = { theme: 'dark', itemsPerPage: 25 };

      // ვინახავთ ობიექტს ქუქიში JSON ფორმატით
      setJsonCookie('prefs', prefs, { path: '/' });
      // ვკითხულობთ და ვაბრუნებთ ობიექტს საწყისი ტიპით
      const retrieved = getJsonCookie<UserPrefs>('prefs');

      // ვამოწმებთ, რომ წაკითხული ობიექტი ზუსტად ემთხვევა საწყისს
      expect(retrieved).toEqual(prefs);
    });

    // ვამოწმებთ, რომ არარსებული JSON ქუქის შემთხვევაში ბრუნდება null
    it('should return null when JSON cookie does not exist', () => {
      // ვამოწმებთ შედეგს არარსებულ ქუქიზე
      expect(getJsonCookie('missingPrefs')).toBeNull();
    });

    // ვამოწმებთ, რომ დაზიანებული JSON-ის წაკითხვისას ფუნქცია არ აგდებს შეცდომას (error) და აბრუნებს null-ს
    it('should return null without throwing when cookie contains malformed JSON', () => {
      // ქუქიში ვწერთ არავალიდურ JSON სტრინგს
      setCookie('corrupted', '{invalid-json:');

      // ვრწმუნდებით, რომ getJsonCookie არ ისვრის გამონაკლისს (exception)
      expect(() => getJsonCookie('corrupted')).not.toThrow();
      // ვამოწმებთ, რომ უსაფრთხოდ აბრუნებს null-ს
      expect(getJsonCookie('corrupted')).toBeNull();
    });

    // ვამოწმებთ, რომ ცარიელი სტრინგის შემთხვევაში ბრუნდება null
    it('should return null when cookie value is an empty string', () => {
      // ვინახავთ ცარიელი მნიშვნელობის მქონე ქუქის
      setCookie('emptyJson', '');

      // ვამოწმებთ, რომ შედეგი არის null
      expect(getJsonCookie('emptyJson')).toBeNull();
    });
  });
});
