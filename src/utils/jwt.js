const jwt = require('jsonwebtoken');

class JwtUtil {
  constructor() {
    this.accessTokenSecret = process.env.JWT_SECRET;
    this.refreshTokenSecret = process.env.JWT_REFRESH_SECRET;
    this.accessTokenExpiry = process.env.JWT_EXPIRES_IN || '1h';
    this.refreshTokenExpiry = process.env.JWT_REFRESH_EXPIRES_IN || '7d';
  }

  generateAccessToken(payload) {
    return jwt.sign(payload, this.accessTokenSecret, {
      expiresIn: this.accessTokenExpiry
    });
  }

  generateRefreshToken(payload) {
    return jwt.sign(payload, this.refreshTokenSecret, {
      expiresIn: this.refreshTokenExpiry
    });
  }

  verifyAccessToken(token) {
    return jwt.verify(token, this.accessTokenSecret);
  }

  verifyRefreshToken(token) {
    return jwt.verify(token, this.refreshTokenSecret);
  }

  getRefreshTokenExpiry() {
    const days = parseInt(this.refreshTokenExpiry.replace('d', ''));
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + days);
    return expiryDate;
  }
}

module.exports = new JwtUtil();