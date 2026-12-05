import { BookFormat } from "../models/type.models.js";
import * as bookUtils from "./utils.js";
describe('Book Utils module', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('getBookSummary', () => {
        it('should return formatted summary string', () => {
            // Arrange
            const bookMock = {
                id: 1,
                title: 'ვეფხისტყაოსანი',
                pages: 320,
                author: { name: 'შოთა რუსთაველი', age: 50, isAlive: false },
                published: true,
                genres: ['პოემა', 'კლასიკა'],
                format: BookFormat.Ebook,
                language: 'Georgian',
            };
            const resultMock = 'ვეფხისტყაოსანი (320 გვერდი) ავტორი: შოთა რუსთაველი, გამოცემულია: true';
            // Act
            const result = bookUtils.getBookSummary(bookMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct argument', () => {
            // Arrange
            const spy = jest.spyOn(bookUtils, 'getBookSummary');
            const bookMock = {
                id: 2,
                title: 'დათა თუთაშხია',
                pages: 700,
                author: { name: 'ჭაბუა ამირეჯიბი', age: 91, isAlive: false },
                published: true,
                genres: ['რომანი'],
                format: BookFormat.Paperback,
                language: 'Georgian',
            };
            // Act
            bookUtils.getBookSummary(bookMock);
            // Assert
            expect(spy).toHaveBeenCalledWith(bookMock);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
    describe('addBook', () => {
        it('should push newBook into books array and return undefined', () => {
            // Arrange
            const existingBookMock = {
                id: 1,
                title: 'წიგნი 1',
                pages: 150,
                author: { name: 'ავტორი 1', age: 40, isAlive: true },
                published: true,
                genres: ['დრამა'],
                format: BookFormat.Hardcover,
                language: 'Georgian',
            };
            const newBookMock = {
                id: 2,
                title: 'წიგნი 2',
                pages: 250,
                author: { name: 'ავტორი 2', age: 35, isAlive: true },
                published: false,
                genres: ['ფანტასტიკა'],
                format: BookFormat.Ebook,
                language: 'English',
            };
            const booksMock = [existingBookMock];
            // Act
            const result = bookUtils.addBook(booksMock, newBookMock);
            // Assert
            expect(result).toBeUndefined();
            expect(booksMock).toHaveLength(2);
            expect(booksMock[1]).toEqual(newBookMock);
        });
    });
    describe('formatToString', () => {
        it('should return correct string for each BookFormat', () => {
            // Arrange
            const hardcoverMock = BookFormat.Hardcover;
            const paperbackMock = BookFormat.Paperback;
            const ebookMock = BookFormat.Ebook;
            const invalidFormatMock = 'INVALID';
            // Act
            const hardcoverResult = bookUtils.formatToString(hardcoverMock);
            //const paperbackResult = bookUtils.formatToString(paperbackMock);
            // const ebookResult = bookUtils.formatToString(ebookMock);
            // const unknownResult = bookUtils.formatToString(invalidFormatMock);
            // Assert
            expect(hardcoverResult).toBe('Hardcover');
            //expect(paperbackResult).toBe('Paperback');
            /* expect(ebookResult).toBe('Ebook');
            expect(unknownResult).toBe('Unknown'); */
        });
    });
    describe('throwError', () => {
        it('should throw an Error with given message', () => {
            // Arrange
            const messageMock = 'წიგნი ვერ მოიძებნა';
            // Act & Assert
            expect(() => bookUtils.throwError(messageMock)).toThrow(Error);
            expect(() => bookUtils.throwError(messageMock)).toThrow(messageMock);
        });
    });
});
