import { BookFormat } from '../models/type.models.js';
// --- ფუნქციები წიგნებისათვის ---
// წიგნის მოკლე აღწერა
export function getBookSummary(book) {
    return `${book.title} (${book.pages} გვერდი) ავტორი: ${book.author.name}, გამოცემულია: ${book.published}`;
}
// წიგნის დამატება სიაში
export function addBook(books, newBook) {
    books.push(newBook); // void ტიპი
}
// წიგნის ფორმატის სახელის დაბრუნება
export function formatToString(format) {
    switch (format) {
        case BookFormat.Hardcover:
            return 'Hardcover';
        case BookFormat.Ebook:
            return 'Paperback';
        case BookFormat.Paperback:
            return 'Ebook';
        default:
            return 'Unknown';
    }
}
// Never ტიპის მაგალითი - შეცდომის მოხდენა
export function throwError(message) {
    throw new Error(message);
}
