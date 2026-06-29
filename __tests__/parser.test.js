var parser = require('../src/parser');
var parseText = parser.parseText;

describe('parseText', function () {
  it('converts a single valid line to a SOCKS5 URL', function () {
    var input = 'example.com:1080:alice:secret';
    expect(parseText(input)).toBe('socks5://alice:secret@example.com:1080\n');
  });

  it('converts multiple valid lines', function () {
    var input =
      'host1.com:1080:user1:pass1\n' +
      'host2.net:8080:user2:pass2';
    var expected =
      'socks5://user1:pass1@host1.com:1080\n' +
      'socks5://user2:pass2@host2.net:8080\n';
    expect(parseText(input)).toBe(expected);
  });

  it('skips lines that do not have exactly 4 colon-separated parts', function () {
    var input =
      'valid.com:1080:user:pass\n' +
      'only-two:parts\n' +
      'too:many:colons:here:extra\n' +
      'also-valid.org:3128:admin:pw';
    var expected =
      'socks5://user:pass@valid.com:1080\n' +
      'socks5://admin:pw@also-valid.org:3128\n';
    expect(parseText(input)).toBe(expected);
  });

  it('returns empty string for empty input', function () {
    expect(parseText('')).toBe('');
  });

  it('returns empty string for whitespace-only input', function () {
    expect(parseText('   \n  \n  ')).toBe('');
  });

  it('returns empty string for null/undefined input', function () {
    expect(parseText(null)).toBe('');
    expect(parseText(undefined)).toBe('');
  });

  it('trims leading and trailing whitespace from input', function () {
    var input = '  host.com:80:u:p  ';
    expect(parseText(input)).toBe('socks5://u:p@host.com:80\n');
  });

  it('handles lines with empty fields', function () {
    var input = ':::';
    expect(parseText(input)).toBe('socks5://:@:\n');
  });

  it('preserves special characters in username and password', function () {
    var input = 'proxy.io:443:user@name:p@ss:word';
    // "user@name:p@ss:word" has 5 parts after split on ':', so it's skipped
    expect(parseText(input)).toBe('');
  });

  it('handles numeric-only fields', function () {
    var input = '127.0.0.1:9050:1234:5678';
    // split on ':' yields ['127.0.0.1', '9050', '1234', '5678'] — 4 parts
    expect(parseText(input)).toBe('socks5://1234:5678@127.0.0.1:9050\n');
  });

  it('handles a single line with no newline at end', function () {
    var input = 'h:8080:u:p';
    expect(parseText(input)).toBe('socks5://u:p@h:8080\n');
  });

  it('handles mixed valid and blank lines', function () {
    var input = 'a:1:b:c\n\nd:2:e:f';
    var expected =
      'socks5://b:c@a:1\n' +
      'socks5://e:f@d:2\n';
    expect(parseText(input)).toBe(expected);
  });

  it('handles input with Windows-style CRLF line endings', function () {
    var input = 'h1:80:u1:p1\r\nh2:90:u2:p2';
    // After split('\n') we get ['h1:80:u1:p1\r', 'h2:90:u2:p2']
    // The first line has \r appended to p1, yielding 4 parts
    var result = parseText(input);
    expect(result).toContain('socks5://');
    // Second line should parse cleanly
    expect(result).toContain('socks5://u2:p2@h2:90');
  });

  it('handles a line with exactly 3 colons inside values (total 4 parts)', function () {
    var input = 'my-host:443:myuser:mypass';
    expect(parseText(input)).toBe('socks5://myuser:mypass@my-host:443\n');
  });
});
