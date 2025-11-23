const ApiResponse = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  if (err.code === 'ER_DUP_ENTRY') {
    return ApiResponse.badRequest(res, 'Dữ liệu đã tồn tại');
  }

  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return ApiResponse.badRequest(res, 'Dữ liệu tham chiếu không tồn tại');
  }

  return ApiResponse.error(res, err.message || 'Lỗi server');
};

module.exports = errorHandler;