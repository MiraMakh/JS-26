import * as api from './api';
describe('Async API', () => {
    afterEach(() => {
        jest.restoreAllMocks();
        jest.useRealTimers();
    });
    describe('fetchData', () => {
        it('should return correct object for given id', async () => {
            // Arrange
            const idMock = 42;
            const resultMock = { id: 42, name: 'Item 42' };
            // Act
            const result = await api.fetchData(idMock);
            // Assert
            expect(result).toEqual(resultMock);
        });
        it('should resolve after 100ms delay using fake timers', async () => {
            // Arrange
            jest.useFakeTimers();
            const idMock = 7;
            const resultMock = { id: 7, name: 'Item 7' };
            // Act
            const promise = api.fetchData(idMock);
            jest.advanceTimersByTime(100);
            const result = await promise;
            // Assert
            expect(result).toEqual(resultMock);
        });
        it('should be called with correct argument', async () => {
            // Arrange
            const spy = jest.spyOn(api, 'fetchData');
            const idMock = 99;
            // Act
            await api.fetchData(idMock);
            // Assert
            expect(spy).toHaveBeenCalledWith(99);
            expect(spy).toHaveBeenCalled();
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
