const ApiResponse = require('../utils/response');

class Validation {
  // Validate đăng ký
  static register(req, res, next) {
    const { username, email, password, ho_ten } = req.body;
    const errors = [];

    if (!username || username.trim() === '') {
      errors.push('Username không được để trống');
    } else if (username.length < 3) {
      errors.push('Username phải ít nhất 3 ký tự');
    }

    if (!email || email.trim() === '') {
      errors.push('Email không được để trống');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Email không hợp lệ');
    }

    if (!password || password.trim() === '') {
      errors.push('Mật khẩu không được để trống');
    } else if (password.length < 6) {
      errors.push('Mật khẩu phải ít nhất 6 ký tự');
    }

    if (!ho_ten || ho_ten.trim() === '') {
      errors.push('Họ tên không được để trống');
    }

    if (errors.length > 0) {
      return ApiResponse.badRequest(res, 'Dữ liệu không hợp lệ', errors);
    }

    next();
  }

  // Validate đăng nhập
  static login(req, res, next) {
    const { username, password } = req.body;
    const errors = [];

    if (!username || username.trim() === '') {
      errors.push('Username không được để trống');
    }

    if (!password || password.trim() === '') {
      errors.push('Mật khẩu không được để trống');
    }

    if (errors.length > 0) {
      return ApiResponse.badRequest(res, 'Dữ liệu không hợp lệ', errors);
    }

    next();
  }

  // Validate thể loại
  static theLoai(req, res, next) {
    const { ten_the_loai } = req.body;

    if (!ten_the_loai || ten_the_loai.trim() === '') {
      return ApiResponse.badRequest(res, 'Tên thể loại không được để trống');
    }

    next();
  }

  // Validate sách
  static sach(req, res, next) {
    const { ma_sach, ten_sach, tac_gia, the_loai_id, so_luong } = req.body;
    const errors = [];

    if (!ma_sach || ma_sach.trim() === '') {
      errors.push('Mã sách không được để trống');
    }

    if (!ten_sach || ten_sach.trim() === '') {
      errors.push('Tên sách không được để trống');
    }

    if (!tac_gia || tac_gia.trim() === '') {
      errors.push('Tác giả không được để trống');
    }

    if (!the_loai_id) {
      errors.push('Thể loại không được để trống');
    }

    if (so_luong === undefined || isNaN(so_luong) || so_luong < 0) {
      errors.push('Số lượng phải là số không âm');
    }

    if (errors.length > 0) {
      return ApiResponse.badRequest(res, 'Dữ liệu không hợp lệ', errors);
    }

    next();
  }

  // Validate bạn đọc
  static banDoc(req, res, next) {
    const { ma_ban_doc, ho_ten, email } = req.body;
    const errors = [];

    if (!ma_ban_doc || ma_ban_doc.trim() === '') {
      errors.push('Mã bạn đọc không được để trống');
    }

    if (!ho_ten || ho_ten.trim() === '') {
      errors.push('Họ tên không được để trống');
    }

    if (!email || email.trim() === '') {
      errors.push('Email không được để trống');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Email không hợp lệ');
    }

    if (errors.length > 0) {
      return ApiResponse.badRequest(res, 'Dữ liệu không hợp lệ', errors);
    }

    next();
  }

  // Validate mượn sách
  static muonSach(req, res, next) {
    const { ban_doc_id, sach_id } = req.body;
    const errors = [];

    if (!ban_doc_id) {
      errors.push('ID bạn đọc không được để trống');
    }

    if (!sach_id) {
      errors.push('ID sách không được để trống');
    }

    if (errors.length > 0) {
      return ApiResponse.badRequest(res, 'Dữ liệu không hợp lệ', errors);
    }

    next();
  }
}

module.exports = Validation;