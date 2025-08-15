// BAI 1
function tinhDiem() {
  var diemChuan = document.getElementById("diemChuan").value * 1;
  var diem1 = document.getElementById("diem1").value * 1;
  var diem2 = document.getElementById("diem2").value * 1;
  var diem3 = document.getElementById("diem3").value * 1;
  var khuVuc = document.getElementById("khuVuc").value;
  var doiTuong = document.getElementById("doiTuong").value;

  var tongDiem = diem1 + diem2 + diem3;

  if (diem1 === 0 || diem2 === 0 || diem3 === 0) {
    document.querySelector(
      "#result"
    ).innerHTML = `Bạn đã rớt! <br>Tổng điểm: ${tongDiem}`;
    return;
  }

  switch (khuVuc) {
    case "A":
    case "a":
      tongDiem += 2;
      break;
    case "B":
    case "b":
      tongDiem += 1;
      break;
    case "C":
    case "c":
      tongDiem += 0.5;
      break;
    case "X":
    case "x":
      tongDiem += 0;
      break;
  }

  switch (doiTuong) {
    case "1":
      tongDiem += 2.5;
      break;
    case "2":
      tongDiem += 1.5;
      break;
    case "3":
      tongDiem += 1;
      break;
    case "0":
      tongDiem += 0;
      break;
  }
  if (tongDiem >= diemChuan) {
    document.querySelector(
      "#result"
    ).innerHTML = `Bạn đã đậu! <br>Tổng điểm: ${tongDiem}`;
  } else {
    document.querySelector(
      "#result"
    ).innerHTML = `Bạn đã rớt! <br>Tổng điểm: ${tongDiem}`;
  }
}

// BAI 2
function tinhTienDien() {
  var ten = document.getElementById("ten").value;
  var soKw = document.getElementById("soKw").value * 1;

  var tongTien = 0;
  while (soKw != 0) {
    if (soKw <= 50) {
      tongTien += 500;
    } else if (soKw <= 100) {
      tongTien += 650;
    } else if (soKw <= 200) {
      tongTien += 850;
    } else if (soKw <= 350) {
      tongTien += 1100;
    } else {
      tongTien += 1300;
    }
    soKw--;
  }

  document.querySelector(
    "#result2"
  ).innerHTML = `Tên: ${ten} <br> Số tiền điện: ${tongTien.toLocaleString()} VNĐ`;
}

// BAI 3
function tinhThue() {
    var ten = document.querySelector("#hoTen").value;
    var thunhap = document.querySelector("#thuNhap").value * 1;
    var songuoiphuthuoc = document.querySelector("#soNguoiPhuThuoc").value * 1;
    var thunhapchiuthue = thunhap - 4 - songuoiphuthuoc * 1.6;
    var thuesuat;
    var thuephainop = 0;
    
    if (thunhapchiuthue <= 60) {
        thuesuat = 5;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else if (thunhapchiuthue <= 120) {
        thuesuat = 10;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else if (thunhapchiuthue <= 210) {
        thuesuat = 15;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else if (thunhapchiuthue <= 384) {
        thuesuat = 20;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else if (thunhapchiuthue <= 624) {
        thuesuat = 25;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else if (thunhapchiuthue <= 960) {
        thuesuat = 30;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    } else {
        thuesuat = 35;
        thuephainop = thunhapchiuthue * thuesuat / 100;
    }
    document.querySelector("#result3").innerHTML = `Họ tên: ${ten} <br> Thuế phải nộp: ${(thuephainop.toFixed(0) * 1).toLocaleString()} VNĐ`;
}

// BAI 4
function ktLoaiKH() {
    var loaiKH = document.querySelector("#loaiKH").value;
    if (loaiKH === "Nhà dân") {
        document.querySelector("#soKetNoi").style.display = "none";
    } else {
        document.querySelector("#soKetNoi").style.display = "inline-block";
    }
}

function tinhTienCap() {
    var maKH = document.querySelector("#maKH").value;
    var loaiKH = document.querySelector("#loaiKH").value;
    var soKetNoi = document.querySelector("#soKetNoi").value * 1;
    var soKenhCaoCap = document.querySelector("#soKenhCaoCap").value * 1;

    if (loaiKH === "Nhà dân") {
        var tongTien = 4.5 + 20.5 + 7.5 * soKenhCaoCap;
        document.querySelector("#result4").innerHTML = `Mã KH: ${maKH} <br> Tiền cáp: ${tongTien.toLocaleString()}$`;
    } else {
        var tongTien = 15 + (soKetNoi > 10 ? 75 + (soKetNoi - 10) * 5 : 75) + 50 * soKenhCaoCap;
        document.querySelector("#result4").innerHTML = `Mã KH: ${maKH} <br> Tiền cáp: ${tongTien.toLocaleString()}$`;
    }
}
