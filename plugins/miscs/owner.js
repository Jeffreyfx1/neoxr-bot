export const run = {
   usage: ['owner'],
   category: 'miscs',
   async: async (m, {
      client,
      Config
   }) => {
      client.sendContact(m.chat, [{
         name: Config.owner_name,
         number: Config.owner,
         about: 'Owner & Creator'
      }], m, {
         org: '★ᴊᴇᴘʜᴛᴇʀ ᴛᴇᴄʜ',
         website: 'https://api.neoxr.my.id',
         email: 'jeffreyudenze@gmail.com'
      })
   },
   error: false
}