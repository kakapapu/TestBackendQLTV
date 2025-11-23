const JwtUtil = require('../utils/jwt');
const ApiResponse = require('../utils/response');

class AuthMiddleware {
  authenticate(req, res, next) {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return ApiResponse.error(res, 'Không tìm thấy token xác thực', 401);
      }

      const token = authHeader.split(' ')[1];

      if (!token) {
        return ApiResponse.error(res, 'Token không hợp lệ', 401);
      }

      const decoded = JwtUtil.verifyAccessToken(token);
      req.user = decoded;

      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return ApiResponse.error(res, 'Token đã hết hạn', 401);
      }
      if (error.name === 'JsonWebTokenError') {
        return ApiResponse.error(res, 'Token không hợp lệ', 401);
      }
      return ApiResponse.error(res, 'Xác thực thất bại', 401);
    }
  }

  authorize(...allowedRoles) {
    return (req, res, next) => {
      if (!req.user) {
        return ApiResponse.error(res, 'Chưa xác thực', 401);
      }

      if (!allowedRoles.includes(req.user.role)) {
        return ApiResponse.error(res, 'Không có quyền truy cập', 403);
      }

      next();
    };
  }
}

module.exports = new AuthMiddleware();