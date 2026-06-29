/**
 * Builds the AliExpress token-login URL for the given token id.
 *
 * @param {string} tokenId - The token/aid value entered by the user.
 * @returns {string} Full AliExpress token-login URL.
 */
function buildAliexTokenUrl(tokenId) {
  return 'https://login.aliexpress.com/tokenLogin.htm?aid=' + (tokenId || '');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildAliexTokenUrl: buildAliexTokenUrl };
}
