const bcrypt = require('bcrypt');

class BcryptUtil {
  constructor() {
    this.rounds = parseInt(process.env.BCRYPT_ROUNDS) || 10;
  }

  async hash(password) {
    return await bcrypt.hash(password, this.rounds);
  }

  async compare(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = new BcryptUtil();