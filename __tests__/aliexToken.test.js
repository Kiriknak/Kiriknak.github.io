var aliex = require('../src/aliexToken');
var buildAliexTokenUrl = aliex.buildAliexTokenUrl;

describe('buildAliexTokenUrl', function () {
  it('builds URL with the given token id', function () {
    expect(buildAliexTokenUrl('abc123')).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid=abc123'
    );
  });

  it('builds URL with a numeric token id', function () {
    expect(buildAliexTokenUrl('999')).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid=999'
    );
  });

  it('returns URL with empty aid when given empty string', function () {
    expect(buildAliexTokenUrl('')).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid='
    );
  });

  it('returns URL with empty aid when given null', function () {
    expect(buildAliexTokenUrl(null)).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid='
    );
  });

  it('returns URL with empty aid when given undefined', function () {
    expect(buildAliexTokenUrl(undefined)).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid='
    );
  });

  it('preserves special characters in the token id', function () {
    expect(buildAliexTokenUrl('a&b=c')).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid=a&b=c'
    );
  });

  it('handles a long token id', function () {
    var longId = 'x'.repeat(500);
    expect(buildAliexTokenUrl(longId)).toBe(
      'https://login.aliexpress.com/tokenLogin.htm?aid=' + longId
    );
  });
});
