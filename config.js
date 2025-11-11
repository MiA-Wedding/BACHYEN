/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Lê Bách  ",
  brideName: "Hải Yến ",

  weddingDate: "11/30/2025  10:00:00",
  location: "Địa chỉ: Số 12, Xóm Văn Hoá 1, thôn Đức Trạch, xã Thượng Phúc, Hà Nội( Địa chỉ cũ: Số 12, Xóm Văn Hoá 1, thôn Đức Trạch, xã Quất Động, huyện Thường Tín, Hà Nội )",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/u7QtCBkR6fqqQDRF9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5228.780988606641!2d105.8765967!3d20.847788599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135b146c11f0d6b%3A0x479390ae443b98c1!2zVOG6oXAgaG_DoSBRdXnDqm4gTmh14buHLCDEkOG7qWMgVHLhuqFjaCxRdeG6pXQgxJDhu5luZw!5e1!3m2!1svi!2s!4v1762878538207!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"}	
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Lê Bách",
      parents: "Bố: Vũ Ngọc Sơn<br>-",
      address: "Địa chỉ: TDP Tam Giáp, phường Duy Hà, tỉnh Ninh Bình"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hải Yến ",
      parents: "Bố: Hoàng Văn Nhuệ<br>Mẹ: Đỗ Thị Khuyên",
      address: "Địa chỉ: Số 12, Xóm Văn Hoá 1, thôn Đức Trạch, xã Thượng Phúc, Hà Nội"
    }
  },


};
