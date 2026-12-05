export const user = {
  firstName: 'John',
  lastName: 'Doe',
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  },
};
