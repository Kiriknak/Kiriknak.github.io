/**
 * Parses lines of "hostname:port:username:password" into SOCKS5 proxy URLs.
 *
 * @param {string} inputText - Raw multiline text with colon-delimited fields.
 * @returns {string} Converted SOCKS5 proxy URLs, one per line.
 */
function parseText(inputText) {
  const trimmed = (inputText || '').trim();
  if (!trimmed) return '';

  const lines = trimmed.split('\n');
  let output = '';

  lines.forEach(function (line) {
    const parts = line.split(':');
    if (parts.length === 4) {
      var hostname = parts[0];
      var port = parts[1];
      var username = parts[2];
      var password = parts[3];

      output += 'socks5://' + username + ':' + password + '@' + hostname + ':' + port + '\n';
    }
  });

  return output;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { parseText: parseText };
}
