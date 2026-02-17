import { format } from 'date-fns'

export const run = {
   usage: ['botstat'],
   hidden: ['stat'],
   category: 'miscs',
   async: async (m, {
      client,
      blockList,
      setting,
      Utils
   }) => {
      try {
         const db = global.db
         const users = db.users.length
         const chats = db.chats.filter(v => v.jid?.endsWith('.net')).length
         const groups = Object.keys(await client.groupFetchAllParticipating()).length

         const banned = db.users.filter(v => v.banned).length
         const premium = db.users.filter(v => v.premium).length

         class Hit extends Array {
            total(key) {
               return this.reduce((sum, item) => sum + (item[key] || 0), 0)
            }
         }

         const hitData = new Hit(...Object.values(db.statistic))
         const hitstat = hitData.total('hitstat') || 0
         const stats = { users, chats, groups, banned, blocked: blockList.length, premium, hitstat, temp: await Utils.getFolderSize(`${process.cwd()}/temp`), uptime: Utils.toTime(process.uptime() * 1000) }
         const system = db.setting

         await client.sendMessageModify(m.chat, buildStatisticMessage(Utils, stats, system), m, {
            largeThumb: true,
            thumbnail: Utils.isUrl(setting.cover) ? setting.cover : Buffer.from(setting.cover, 'base64')
         })
      } catch (error) {
         client.reply(m.chat, Utils.jsonFormat(error), m)
      }
   },
   error: false
}

const buildStatisticMessage = (Utils, stats, system) => {
   const formatCheck = val => Utils.texted('bold', val ? '[ √ ]' : '[ × ]')
   const formatNum = num => Utils.texted('bold', Utils.formatNumber(num))
   const formatSize = size => Utils.texted('bold', Utils.formatSize(size))
   const bold = text => Utils.texted('bold', text)

   const prefixText = system.multiprefix
      ? `( ${system.prefix.join(' ')} )`
      : `( ${system.onlyprefix} )`

   const resetAt = format(Date.now(), 'dd/MM/yy HH:mm')

   // ────── BOT STATS ──────
   let botStats = ''
   botStats += `${formatNum(stats.groups)} Groups Joined\n`
   botStats += `${formatNum(stats.chats)} Personal Chats\n`
   botStats += `${formatNum(stats.users)} Users In Database\n`
   botStats += `${formatNum(stats.banned)} Users Banned\n`
   botStats += `${formatNum(stats.blocked)} Users Blocked\n`
   botStats += `${formatNum(stats.premium)} Premium Users\n`
   botStats += `${formatNum(stats.hitstat)} Commands Hit\n`
   botStats += `${formatSize(stats.temp)} ./temp Folder`
   if (system.style !== 2) botStats += `\nRuntime : ${bold(stats.uptime)}`

   // ────── SYSTEM STATS ──────
   let systemStats = ''
   systemStats += `${formatCheck(system.autobackup)}  ᴀᴜᴛᴏ ʙᴀᴄᴋᴜᴘ\n`
   systemStats += `${formatCheck(system.autodownload)}  ᴀᴜᴛᴏ ᴅᴏᴡɴʟᴏᴀᴅ\n`
   systemStats += `${formatCheck(system.antispam)}  Anti Spam\n`
   systemStats += `${formatCheck(system.debug)}  ᴅᴇʙᴜɢ ᴍᴏᴅᴇ\n`
   systemStats += `${formatCheck(system.groupmode)}  ɢʀᴏᴜᴘ ᴍᴏᴅᴇ\n`
   systemStats += `${formatCheck(system.online)}  ᴀʟᴡᴀʏꜱ ᴏɴʟɪɴᴇ\n`
   systemStats += `${formatCheck(system.notifier)}  ᴇxᴘɪʀʏ ɴᴏᴛɪꜰɪᴄᴀᴛɪᴏɴ\n`
   systemStats += `${formatCheck(system.self)}  ꜱᴇʟꜰ ᴍᴏᴅᴇ\n`
   systemStats += `${formatCheck(system.noprefix)}  ɴᴏ ᴘʀᴇꜰɪx\n`
   systemStats += `ᴘʀᴇꜰɪx : ${bold(prefixText)}`
   if (system.style !== 2) systemStats += `\nʀᴇꜱᴇᴛ ᴀᴛ : ${resetAt}`

   // ────── STYLE 2 (Frame Boxed) ──────
   if (system.style === 2) {
      let result = ''
      result += `–  *B O T S T A T*\n\n`
      result += `┌  ◦  ${botStats.replace(/\n/g, '\n│  ◦  ')}\n`
      result += `└  ◦  Runtime : ${bold(stats.uptime)}\n\n`
      result += `–  *S Y S T E M*\n\n`
      result += `┌  ◦  ${systemStats.replace(/\n/g, '\n│  ◦  ')}\n`
      result += `└  ◦  Reset At : ${resetAt}\n\n`
      result += `${global.footer}`
      return result.trim()
   }

   // ────── DEFAULT STYLE (Simpler layout) ──────
   let result = ''
   result += `乂  *B O T S T A T*\n\n`
   result += `\t◦  ${botStats.replace(/\n/g, '\n\t◦  ')}\n\n`
   result += `乂  *S Y S T E M*\n\n`
   result += `\t◦  ${systemStats.replace(/\n/g, '\n\t◦  ')}\n\n`
   result += `${global.footer}`
   return result.trim()
} 