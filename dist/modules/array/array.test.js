import * as arrayUtils from "./array.js";
describe('Array', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('sumArray', () => {
        it('should return the sum of all numbers in the array', () => {
            // Arrange
            const arrMock = [1, 2, 3, 4, 5];
            const resultMock = 15;
            // Act
            const result = arrayUtils.sumArray(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return 0 when an empty array is passed', () => {
            // Arrange
            const arrMock = [];
            const resultMock = 0;
            // Act
            const result = arrayUtils.sumArray(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return the correct sum when negative numbers are included', () => {
            // Arrange
            const arrMock = [-10, 5, -3, 8];
            const resultMock = 0;
            // Act
            const result = arrayUtils.sumArray(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct argument', () => {
            // Arrange
            const spy = jest.spyOn(arrayUtils, 'sumArray');
            const arrMock = [10, 20];
            // Act
            arrayUtils.sumArray(arrMock);
            // Assert
            expect(spy).toHaveBeenCalledWith([10, 20]);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
    describe('maxValue', () => {
        it('should return the maximum number from the array', () => {
            // Arrange
            const arrMock = [3, 17, 9, 42, 5];
            const resultMock = 42;
            // Act
            const result = arrayUtils.maxValue(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return the maximum value when all numbers are negative', () => {
            // Arrange
            const arrMock = [-15, -3, -27, -8];
            const resultMock = -3;
            // Act
            const result = arrayUtils.maxValue(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return -Infinity when an empty array is passed', () => {
            // Arrange
            const arrMock = [];
            const resultMock = -Infinity;
            // Act
            const result = arrayUtils.maxValue(arrMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct argument', () => {
            // Arrange
            const spy = jest.spyOn(arrayUtils, 'maxValue');
            const arrMock = [1, 99, 50];
            // Act
            arrayUtils.maxValue(arrMock);
            // Assert
            expect(spy).toHaveBeenCalledWith([1, 99, 50]);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
