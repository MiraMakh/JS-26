import * as mathUtils from "./sum.js";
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
    it('should return correct sum for decimal numbers', () => {
        // Arrange
        const aMock = 0.1;
        const bMock = 0.2;
        // Act
        const result = mathUtils.sum(aMock, bMock);
        // Assert — ათწილადებისთვის გამოიყენება toBeCloseTo (0.30000000000000004-ის გამო)
        expect(result).toBeCloseTo(0.3);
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
