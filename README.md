# JS_26

# TypeScript პროექტის ინსტალაცია

ეს პროექტი იყენებს TypeScript-ს ტიპების უსაფრთხოების, უკეთესი ინსტრუმენტების მხარდაჭერის და მასშტაბური კოდის უზრუნველსაყოფად.

## ინსტალაციის ნაბიჯები

შეასრულე შემდეგი ნაბიჯები TypeScript-ის დაყენებისთვის პროექტში.

## 1. npm პროექტის ინიციალიზაცია

npm init -y

## 2. TypeScript-ის ინსტალაცია

npm install typescript --save-dev

## 3. TypeScript კონფიგურაციის ფაილის (tsconfig.json) გენერაცია

npx tsc --init

{
// TypeScript კომპილატორის პარამეტრების მთავარი ბლოკი
"compilerOptions": {
// განსაზღვრავს, რა ECMAScript (JavaScript) ვერსიაში დაკომპილირდეს კოდი (აქ: ES2020)
"target": "ES2020",

    // განსაზღვრავს მოდულების სისტემას; "NodeNext" კარგია, როცა package.json-ში "type": "module" გაქვს მითითებული
    "module": "NodeNext",

    // მიუთითებს საწყის საქაღალდეს, საიდანაც TypeScript-ის (.ts) ფაილები უნდა წაიკითხოს
    "rootDir": "./src",

    // მიუთითებს გამომავალ საქაღალდეს, სადაც დაკომპილირებული JavaScript-ის (.js) ფაილები ჩაიწერება
    "outDir": "./dist",

    // ააქტიურებს ტიპების შემოწმების ყველა მკაცრ რეჟიმს (მაგ. noImplicitAny, strictNullChecks და სხვ.)
    "strict": true,

    // უზრუნველყოფს ES მოდულების და CommonJS მოდულების უფრო მარტივ და თავსებად იმპორტს
    "esModuleInterop": true,

    // აიძულებს ფაილების სახელებში დიდი/პატარა ასოების (case) თანმიმდევრულობას სხვადასხვა ოპერაციულ სისტემაზე პრობლემების ასარიდებლად
    "forceConsistentCasingInFileNames": true,

    // გამოტოვებს ტიპების შემოწმებას `.d.ts` ბიბლიოთეკის ფაილებში, რაც კომპილაციას აჩქარებს
    "skipLibCheck": true,

    // განსაზღვრავს, როგორ მოძებნოს კომპილატორმა იმპორტირებული მოდულები ("NodeNext" შეესაბამება თანამედროვე Node.js-ის მოდულების რეზოლუციას)
    "moduleResolution": "NodeNext"

},

// მიუთითებს, რომელი ფაილები ან საქაღალდეები მოხვდეს კომპილაციაში (აქ: მხოლოდ `src` საქაღალდე)
"include": ["src"]
}

## 4. პროექტის სტრუქტურის შექმნა

<!-- ქმნის ახალ საქაღალდეს სახელწოდებით src (source — საწყისი კოდი) მიმდინარე დირექტორიაში. (mkdir ნიშნავს Make Directory) -->

mkdir src

<!-- ახლად შექმნილ src საქაღალდეში ქმნის ცარიელ TypeScript ფაილს სახელწოდებით index.ts.
-Path src\index.ts — უთითებს ფაილის მისამართს და სახელს.
-ItemType File — აკონკრეტებს, რომ იქმნება ფაილი (და არა საქაღალდე).
მოკლედ, ამ ორი ბრძანებით ქმნი src/index.ts ფაილს, სადაც შენს მთავარ TypeScript კოდს ჩაწერ. -->

New-Item -Path src\index.ts -ItemType File

## 5. package.json-ს სკრიპტების განახლება

"scripts": {
"start": "node dist/index.js",
"build": "tsc",
"format": "prettier --write \"**/*.ts\""
}

## 5. TypeScript-ის კომპილაცია JavaScript-ში

npm run build

## 6. JS გაშვება Node.js-ით:

npm start

### 7. გარდა ამისა, შეგიძლია გაშვება პირდაპირ watch mode-ში:

npx tsc --watch

# 8. Jest-ის ინსტალაცია TypeScript პროექტში

## დააინსტალირე Jest + TypeScript მხარდაჭერა

<!-- npm install --save-dev jest ts-jest @types/jest -->

npm install --save-dev typescript@^6 jest ts-jest @types/jest

## შექმენი Jest კონფიგურაცია

npx ts-jest config:init

## NPM სქრიპტების დამატება package.json-ში

"scripts": {
"start": "node dist/index.js",
"build": "tsc",
"format": "prettier --write \"**/*.ts\"",
"test": "jest",
"test:watch": "jest --watchAll",
"test:coverage": "node --coverage"
}

# 9. Git Hooks, კოდის ფორმატირება და ავტომატური შემოწმება (Husky + lint-staged)

## საჭირო პაკეტების ინსტალაცია

## დააინსტალირეთ husky და lint-staged როგორც devDependencies

npm install --save-dev husky lint-staged

## Husky-ს ინიციალიზაცია

## გაუშვით ინიციალიზაციის ბრძანება

npx husky init

<!-- ეს ბრძანება ავტომატურად შეასრულებს ორ მოქმედებას:
პროექტის ძირეულ დირექტორიაში შექმნის .husky/ საქაღალდეს და მასში pre-commit ფაილს.
package.json-ის scripts სექციაში დაამატებს "prepare": "husky" ბრძანებას (რაც უზრუნველყოფს, რომ პროექტის კლონირებისა და npm install-ის შემდეგ Git hooks-ები ყველა დეველოპერისთვის ავტომატურად გააქტიურდეს). -->

## package.json-ის კონფიგურაცია

## განაახლეთ package.json ფაილი: დაამატეთ "type-check" სკრიპტი (ტიპების შესამოწმებლად dist/ ფაილების გენერაციის გარეშე) და "lint-staged" ბლოკი, რომელიც Prettier-ს გაუშვებს მხოლოდ Git-ის staging ზონაში დამატებულ (git add) .ts ფაილებზე.

{
"name": "my-js-project",
"version": "1.0.0",
"type": "module",
"scripts": {
"start": "node dist/index.js",
"build": "tsc",
"build:watch": "tsc --watch",
"type-check": "tsc --noEmit",
"format": "prettier --write \"**/_.ts\"",
"test": "jest",
"test:watch": "jest --watchAll",
"test:coverage": "jest --coverage",
"prepare": "husky"
},
"lint-staged": {
"_.ts": [
"prettier --write"
]
},
"dependencies": {
"chalk": "^6.0.1"
},
"devDependencies": {
"@types/jest": "^30.0.0",
"@types/mocha": "^10.0.10",
"husky": "^9.1.7",
"jest": "^30.5.2",
"lint-staged": "^16.0.0",
"prettier": "^3.10.1",
"ts-jest": "^29.4.15",
"typescript": "^6.0.3"
}
}

## pre-commit Hook-ის გამართვა

## გახსენით .husky/pre-commit ფაილი, წაშალეთ ნაგულისხმევი ტექსტი (npm test) და ჩაწერეთ შემდეგი ბრძანებები:

npx lint-staged
npm run type-check
npm test
<!-- 
რას აკეთებს თითოეული ნაბიჯი კომიტის დროს:
npx lint-staged — Prettier-ით ავტომატურად აფორმატებს მხოლოდ შეცვლილ და git add-ით მონიშნულ .ts ფაილებს.
npm run type-check — ამოწმებს TypeScript-ის კომპილაციასა და ტიპების სისწორეს (tsc --noEmit).
npm test — უშვებს Jest-ის unit ტესტებს.
შენიშვნა: თუ რომელიმე საფეხური დასრულდება შეცდომით, git commit ავტომატურად შეჩერდება, სანამ ხარვეზი არ გამოსწორდება. -->

## მუშაობის შემოწმება
## გააკეთეთ სატესტო კომიტი პროცესის გადასამოწმებლად