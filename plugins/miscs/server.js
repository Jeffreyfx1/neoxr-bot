import os from 'node:os'

export const run = {
   usage: ['server'],
   category: 'miscs',
   async: async (m, {
      client,
      setting,
      Utils
   }) => {
      try {
         const json = await Utils.fetchAsJSON('http://ip-api.com/json')
         delete json.status
         delete json.query
         let caption = `乂  *ꜱ ᴇ ʀ ᴠ ᴇ ʀ*\n\n`
         caption += `┌  ◦  𝑜𝓈 : ${os.type()} (${os.arch()} / ${os.release()})\n`
         caption += `│  ◦  𝓇𝒶𝓂 : ${Utils.formatSize(process.memoryUsage().rss)} / ${Utils.formatSize(os.totalmem())}\n`
         for (let key in json) caption += `│  ◦  ${Utils.ucword(key)} : ${json[key]}\n`
         caption += `│  ◦  𝓊𝓅𝓉𝒾𝓂𝑒 : ${Utils.toTime(os.uptime * 1000)}\n`
         caption += `└  ◦  𝒫𝓇𝑜𝒸𝑒𝓈𝓈𝑜𝓇 : ${os.cpus()[0].model}\n\n`
         caption += global.footer
         client.sendMessageModify(m.chat, caption, m, {
            ads: false,
            largeThumb: true,
            thumbnail: Utils.isUrl(setting.cover) ? setting.cover : Buffer.from(setting.cover, 'base64')
         })
      } catch (e) {
         client.reply(m.chat, Utils.jsonFormat(e), m)
      }
   },
   error: false
}