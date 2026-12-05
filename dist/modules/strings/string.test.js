import * as stringUtils from "./string.js";
describe('String', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('capitalize', () => {
        it('should capitalize the first letter of a lowercase string', () => {
            // Arrange
            const strMock = 'hello world';
            const resultMock = 'Hello world';
            // Act
            const result = stringUtils.capitalize(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should keep the first letter uppercase if already capitalized', () => {
            // Arrange
            const strMock = 'TypeScript';
            const resultMock = 'TypeScript';
            // Act
            const result = stringUtils.capitalize(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return an empty string when given an empty string', () => {
            // Arrange
            const strMock = '';
            const resultMock = '';
            // Act
            const result = stringUtils.capitalize(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct argument', () => {
            // Arrange
            const spy = jest.spyOn(stringUtils, 'capitalize');
            const strMock = 'jest';
            // Act
            stringUtils.capitalize(strMock);
            // Assert
            expect(spy).toHaveBeenCalledWith('jest');
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
    describe('reverse', () => {
        it('should reverse a given string', () => {
            // Arrange
            const strMock = 'hello';
            const resultMock = 'olleh';
            // Act
            const result = stringUtils.reverse(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return an empty string when given an empty string', () => {
            // Arrange
            const strMock = '';
            const resultMock = '';
            // Act
            const result = stringUtils.reverse(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should reverse strings with spaces and numbers', () => {
            // Arrange
            const strMock = 'abc 123';
            const resultMock = '321 cba';
            // Act
            const result = stringUtils.reverse(strMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct argument', () => {
            // Arrange
            const spy = jest.spyOn(stringUtils, 'reverse');
            const strMock = 'test';
            // Act
            stringUtils.reverse(strMock);
            // Assert
            expect(spy).toHaveBeenCalledWith('test');
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
