import { UserProfile } from './userProfile';

describe('UserProfile', () => {
  it('should create an instance', () => {
    expect(new UserProfile('', '', '', '', '', '', '', '', '', '', 0)).toBeTruthy();
  });
});
