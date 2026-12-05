import * as mathUtils from "./math.js";
describe('Math', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('sum', () => {
        it('should return the sum of two positive numbers', () => {
            // Arrange
            const aMock = 5;
            const bMock = 3;
            const resultMock = 8;
            // Act
            const result = mathUtils.sum(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return the correct sum when negative numbers are passed', () => {
            // Arrange
            const aMock = -4;
            const bMock = 6;
            const resultMock = 2;
            // Act
            const result = mathUtils.sum(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct arguments', () => {
            // Arrange
            const spy = jest.spyOn(mathUtils, 'sum');
            const aMock = 10;
            const bMock = 20;
            // Act
            mathUtils.sum(aMock, bMock);
            // Assert
            expect(spy).toHaveBeenCalledWith(10, 20);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
    describe('multiply', () => {
        it('should return the product of two positive numbers', () => {
            // Arrange
            const aMock = 4;
            const bMock = 5;
            const resultMock = 20;
            // Act
            const result = mathUtils.multiply(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return 0 when multiplied by zero', () => {
            // Arrange
            const aMock = 7;
            const bMock = 0;
            const resultMock = 0;
            // Act
            const result = mathUtils.multiply(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return negative product when one number is negative', () => {
            // Arrange
            const aMock = -3;
            const bMock = 4;
            const resultMock = -12;
            // Act
            const result = mathUtils.multiply(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should be called with correct arguments', () => {
            // Arrange
            const spy = jest.spyOn(mathUtils, 'multiply');
            const aMock = 3;
            const bMock = 6;
            // Act
            mathUtils.multiply(aMock, bMock);
            // Assert
            expect(spy).toHaveBeenCalledWith(3, 6);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
    describe('divide', () => {
        it('should return the quotient of two numbers', () => {
            // Arrange
            const aMock = 20;
            const bMock = 4;
            const resultMock = 5;
            // Act
            const result = mathUtils.divide(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return correct decimal quotient', () => {
            // Arrange
            const aMock = 5;
            const bMock = 2;
            const resultMock = 2.5;
            // Act
            const result = mathUtils.divide(aMock, bMock);
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should throw an Error when dividing by zero', () => {
            // Arrange
            const aMock = 10;
            const bMock = 0;
            const errorMessageMock = 'Division by zero';
            // Act & Assert
            expect(() => mathUtils.divide(aMock, bMock)).toThrow(Error);
            expect(() => mathUtils.divide(aMock, bMock)).toThrow(errorMessageMock);
        });
        it('should be called with correct arguments', () => {
            // Arrange
            const spy = jest.spyOn(mathUtils, 'divide');
            const aMock = 15;
            const bMock = 3;
            // Act
            mathUtils.divide(aMock, bMock);
            // Assert
            expect(spy).toHaveBeenCalledWith(15, 3);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
