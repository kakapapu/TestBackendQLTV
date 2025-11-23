class ApiResponse {
  static success(res, data, message = 'Thành công', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  static error(res, message = 'Có lỗi xảy ra', statusCode = 500, errors = null) {
    return res.status(statusCode).json({
      success: false,
      message,
      errors
    });
  }

  static notFound(res, message = 'Không tìm thấy dữ liệu') {
    return res.status(404).json({
      success: false,
      message
    });
  }

  static badRequest(res, message = 'Dữ liệu không hợp lệ', errors = null) {
    return res.status(400).json({
      success: false,
      message,
      errors
    });
  }
}

module.exports = ApiResponse;