// KRØNŌS - CONFIG
module.exports = {
  // Bot Info
  botName: "KRØNŌS",
  ownerName: "KRØNŌS",
  ownerNumber: ["2340000000000"], // <-- Put your number here, no + , e.g 2348101234567
  ownerJid: ["2340000000000@s.whatsapp.net"],
  botNumber: "", // Leave empty, e go fill after pairing

  // Prefix & Mode
  prefix: "!",
  mode: "public", // public / self / private
  autoRead: false,
  autoStatus: false,
  autoReact: false,

  // Pairing - WEB PAIRING ONLY, NO QR
  pairingMethod: "pairing-code", // do not change
  useQR: false,
  port: 3001, // Web page: http://localhost:3001 - DIFFERENT from BANKAI
  pairingNumber: "", // Put number to pair, e.g "2348101234567" or leave empty to enter on web

  // Session
  sessionName: "kronos-session",
  sessionFolder: "./session",

  // Branding
  packName: "KRØNŌS",
  author: "KRØNŌS",
  watermark: "© KRØNŌS",

  // Features ON/OFF
  antiCall: false,
  antiLink: false,
  antiBot: false,

  // Messages
  mess: {
    owner: "Only owner fit use this command!",
    admin: "Only admin fit use this!",
    botAdmin: "Make me admin first!",
    group: "For group only!",
    private: "For DM only!",
    wait: "Wait small... ⏳",
    done: "Done ✅",
    error: "Error, try again!"
  }
}
