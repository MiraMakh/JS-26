import * as userModule from "./user.js";
describe('User', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    describe('user properties', () => {
        it('should have correct default firstName and lastName', () => {
            // Arrange
            const firstNameMock = 'John';
            const lastNameMock = 'Doe';
            // Act
            const { firstName, lastName } = userModule.user;
            // Assert
            expect(firstName).toBe(firstNameMock);
            expect(lastName).toBe(lastNameMock);
        });
    });
    describe('getFullName', () => {
        it('should return full name combining firstName and lastName', () => {
            // Arrange
            const resultMock = 'John Doe';
            // Act
            const result = userModule.user.getFullName();
            // Assert
            expect(result).toBe(resultMock);
        });
        it('should return updated full name when firstName or lastName changes', () => {
            // Arrange
            const originalFirstName = userModule.user.firstName;
            const originalLastName = userModule.user.lastName;
            userModule.user.firstName = 'Jane';
            userModule.user.lastName = 'Smith';
            const resultMock = 'Jane Smith';
            // Act
            const result = userModule.user.getFullName();
            // Assert
            expect(result).toBe(resultMock);
            // Cleanup — ვაბრუნებთ საწყის მნიშვნელობებს, რომ სხვა ტესტებზე არ იმოქმედოს
            userModule.user.firstName = originalFirstName;
            userModule.user.lastName = originalLastName;
        });
        it('should be called without arguments', () => {
            // Arrange
            const spy = jest.spyOn(userModule.user, 'getFullName');
            // Act
            userModule.user.getFullName();
            // Assert
            expect(spy).toHaveBeenCalledWith();
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
