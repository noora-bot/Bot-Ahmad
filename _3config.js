import { watchFile, unwatchFile } from 'fs'

import chalk from 'chalk'

import { fileURLToPath } from 'url'

import fs from 'fs'

/* ~ إعدادات المالكين والمشرفين ~ */

global.owner = [

  ['967737635893', '𝕄𝔼ℤ𝕆 ℍ𝔸ℂ𝕂𝔼ℝ', true],  // [الرقم, الاسم, هل هو مالك ؟]

  ['+967770074230', '𝑅𝐴𝐷𝐼𝛩 𝐷𝐸𝑀𝛩𝑁', true],

  ['967734561195', 'SASUKE', true]

]

global.mods = []  // المشرفون الإضافيون

global.prems = []  // المستخدمون المميزون

/* ~ إعدادات البوت الأساسية ~ */

global.botname = "🄱🄾🅃⚡🄼🄴🅉🄾"

global.packname = "🄱🄾🅃⚡🄼🄴🅉🄾"

global.author = "𝕄𝔼ℤ𝕆 ℍ𝔸ℂ𝕂𝔼ℝ"

global.wm = "🄱🄾🅃⚡🄼🄴🅉🄾"

global.version = "1.9.5"

global.gatabot = true // تفعيل وضع التكرار التلقائي

/* ~ إعدادات القنوات ~ */

global.ch = {

  main: '120363400587181301@newsletter', // القناة الرئيسية

  backup: '120363400587181301@newsletter' // قناة احتياطية

}

/* ~ روابط التواصل ~ */

global.social = {

  youtube: 'https://www.youtube.com/@b',

  tiktok: 'tiktok.com/@bea57',

  facebook: 'https://www.facebook.com/yge',

  instagram: 'https://instagram.com/yfile',

  whatsapp: 'https://whatsapp.com/channel/0029Vb5JdLALo4hZHouwsK0U'

}

/* ~ إعدادات الوسائط ~ */

global.media = {

  thumbnail: 'https://qu.ax/TjNaY.jpg',

  menu: fs.readFileSync('./media/Menu.jpg'),

  sticker: {

    packname: '🄱🄾🅃⚡🄼🄴🅉🄾',

    author: '𝕄𝔼ℤ𝕆 ℍ𝔸ℂ𝕂𝔼ℝ'

  }

}

/* ~ إعدادات الأدمن ~ */

global.maxwarn = 4 // الحد الأقصى للتحذيرات

global.autoread = true // قراءة الرسائل تلقائياً

/* ~ إعدادات API ~ */

global.keys = {

  openai: 'sk-...OzYy', // مفتاح OpenAI

  violetics: 'beta',

  lolhuman: 'GataDiosV2'

}

global.APIs = {

  xteam: 'https://api.xteam.xyz',

  lolhuman: 'https://api.lolhuman.xyz',

  violetics: 'https://violetics.pw'

}

/* ~ رسائل البوت ~ */

global.messages = {

  wait: '⏳ جاري المعالجة...',

  success: '✅ تم التنفيذ بنجاح',

  error: '❌ حدث خطأ',

  admin: '⚠️ هذا الأمر للادمن فقط',

  group: '⚠️ هذا الأمر للمجموعات فقط',

  owner: '⚠️ هذا الأمر للمالك فقط',

  premium: '⚠️ هذا الأمر للأعضاء المميزين فقط'

}

/* ~ إيموجيات ~ */

global.emojis = {

  success: '✅',

  error: '❌',

  warning: '⚠️',

  loading: '⏳'

}

/* ~ التحديث التلقائي ~ */

let file = fileURLToPath(import.meta.url)

watchFile(file, () => {

  unwatchFile(file)

  console.log(chalk.redBright("تم تحديث ملف الإعدادات (config.js)"))

  import(`${file}?update=${Date.now()}`)

})