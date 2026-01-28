var environment = 'testing' //live

var baseUrl =
 environment === 'testing'
  ? 'https://mobile.sweet-meitner.185-208-207-107.plesk.page'
  : 'https://mobileapi.sprogteam.dk'

module.exports = {
 baseUrl,
}
