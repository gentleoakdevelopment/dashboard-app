import { UserProfile } from './userProfile';

describe('UserProfile', () => {
  it('should create an instance', () => {
    expect(new UserProfile('', '', '', '', '', '', '', '', '', '', '')).toBeTruthy();
  });

  it('should preserve phone numbers as strings', () => {
    const userProfile = new UserProfile('', '', '', '', '', '', '', '', '', '', '0012345678');
    expect(userProfile.phoneNumber).toBe('0012345678');
  });
});
