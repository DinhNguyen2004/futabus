export const policy = [
  {
    id: 1,
    title: "Chính sách hủy vé",
    items: [
      "Chỉ được chuyển đổi vé 1 lần duy nhất.",
      "Chi phí hủy vé từ 10% - 30% giá vé tùy thuộc thời gian hủy vé so với giờ khởi hành ghi trên vé và số lượng vé cá nhân/tập thể áp dụng theo các quy định hiện hành.",
      "Quý khách khi có nhu cầu muốn thay đổi hoặc hủy vé đã thanh toán, cần liên hệ với Trung tâm tổng đài 1900 6067 hoặc quầy vé chậm nhất trước 24h so với giờ xe khởi hành được ghi trên vé, trên email hoặc tin nhắn để được hướng dẫn thêm.",
    ],
  },
  {
    id: 2,
    title: "Yêu cầu khi lên xe",
    items: [
      "Có mặt tại Văn phòng/Bến xe (Địa điểm xe đón trực tiếp) trước 30 phút để làm thủ tục lên xe (đối với ngày lễ tết cần ra trước 60 phút).",
      "Xuất trình thông tin vé được gửi qua SMS/Email/Futa App hoặc liên hệ quầy vé để nhận thông tin vé trước khi lên xe.",
      "Không mang thức ăn/đồ uống có mùi lên xe.",
      "Không hút thuốc, không sử dụng đồ uống có cồn hoặc sử dụng chất kích thích trên xe.",
      "Không mang các vật dễ cháy nổ lên xe.",
      "Không vứt rác trên xe.",
      "Không mang động vật lên xe.",
    ],
  },
  {
    id: 3,
    title: "Hành lý xách tay",
    items: [
      "Tổng trọng lượng hành lý không vượt quá 20kg",
      "Không vận chuyển hàng hoá cồng kềnh",
    ],
  },
  {
    id: 4,
    title: "Trẻ em dưới 6 tuổi và phụ nữ có thai",
    items: [
      "Trẻ em dưới 6 tuổi, cao từ 1.3m trở xuống, cân nặng dưới 30kg thì không phải mua vé.",
      "Trong trường hợp trẻ em không thoả 1 trong 3 tiêu chí trên sẽ mua 01 vé tương đương với người lớn.",
      "Mỗi người lớn sẽ đi kèm tối đa một trẻ em.",
      "Phụ nữ có thai cần đảm bảo sức khoẻ trong suốt quá trình di chuyển.",
    ],
  },
  {
    id: 5,
    title: "Vé đón đường",
    items: [
      "Trường hợp có nhu cầu lên xe dọc đường, Quý khách vui lòng liên hệ tổng đài 19006067 để đăng kí trước ít nhất 2 tiếng so với giờ xe khởi hành và vui lòng chuẩn bị hành lý nhỏ gọn (tối đa 20kg).",
      "Lưu ý, chúng tôi chỉ hỗ trợ đón ở một số địa điểm thuận tiện nằm trên lộ trình",
    ],
  },
];

export const transferPolicy = [
  {
    label: "Thời gian nhận khách",
    content: "Trước 4 tiếng.",
  },
  {
    label: "Thời gian xe đón",
    content:
      "Chuẩn bị trước 2 - 3 tiếng, do mật độ giao thông trong thành phố và sẽ kết hợp đón nhiều điểm khác nhau nên thời gian đón cụ thể tài xế sẽ liên hệ hẹn giờ.",
  },
  {
    label: "Hẻm nhỏ xe không quay đầu được",
    content: "Xe trung chuyển sẽ đón Khách đầu hẻm/ đầu đường.",
  },
  {
    label: "Khu vực có biển cấm dừng đỗ xe không đón được",
    content: "Xe trung chuyển sẽ đón tại vị trí gần nhất có thể.",
  },
  {
    label: "Hành lý",
    content:
      "Hành lý nhỏ gọn dưới 20 kg, không vận chuyển kèm động vật, thú cưng, không mang đồ có mùi, đồ chảy nước trên xe.",
  },
];

export const popularTrip = [
  {
    id: 1,
    title: "Tp Hồ Chí Minh",
    image:
      "https://cdn.futabus.vn/futa-busline-cms-dev/Rectangle_23_2_8bf6ed1d78/Rectangle_23_2_8bf6ed1d78.png",
    trips: [
      {
        id: 1,
        destination: "Đà Lạt",
        distance: "310km",
        duration: "480 giờ",
        price: 290000,
      },
      {
        id: 2,
        destination: "Cần Thơ",
        distance: "172km",
        duration: "313 giờ",
        price: 165000,
      },
      {
        id: 3,
        destination: "Long Xuyên",
        distance: "209km",
        duration: "267 giờ",
        price: 200000,
      },
    ],
  },
  {
    id: 2,
    title: "Đà Lạt",
    image:
      "https://cdn.futabus.vn/futa-busline-cms-dev/Rectangle_23_3_2d8ce855bc/Rectangle_23_3_2d8ce855bc.png",
    trips: [
      {
        id: 1,
        destination: "Tp. Hồ Chí Minh",
        distance: "305km",
        duration: "480 giờ",
        price: 290000,
      },
      {
        id: 2,
        destination: "Đà Nẵng",
        distance: "700km",
        duration: "840 giờ",
        price: 430000,
      },
      {
        id: 3,
        destination: "Cần Thơ",
        distance: "464km",
        duration: "660 giờ",
        price: 445000,
      },
    ],
  },
  {
    id: 3,
    title: "Đà Nẵng",
    image:
      "https://cdn.futabus.vn/futa-busline-cms-dev/Rectangle_23_4_061f4249f6/Rectangle_23_4_061f4249f6.png",
    trips: [
      {
        id: 1,
        destination: "Đà Lạt",
        distance: "700km",
        duration: "840 giờ",
        price: 290000,
      },
      {
        id: 2,
        destination: "Tp. Hồ Chí Minh",
        distance: "990km",
        duration: "1200 giờ",
        price: 430000,
      },
      {
        id: 3,
        destination: "Nha Trang",
        distance: "550km",
        duration: "600 giờ",
        price: 445000,
      },
    ],
  },
];
export const companyStats = [
  {
    id: 1,
    icon: "https://cdn.futabus.vn/futa-busline-cms-dev/Group_662c4422ba/Group_662c4422ba.svg",
    value: "Hơn 40 Triệu",
    label: "Lượt khách",
    description:
      "Phương Trang phục vụ hơn 40 triệu lượt khách bình quân 1 năm trên toàn quốc",
  },
  {
    id: 2,
    icon: "https://cdn.futabus.vn/futa-busline-cms-dev/Store_55c0da8bd7/Store_55c0da8bd7.svg",
    value: "Hơn 350",
    label: "Phòng vé - Bưu cục",
    description:
      "Phương Trang có hơn 350 phòng vé, trạm trung chuyển, bến xe,... trên toàn hệ thống",
  },
  {
    id: 3,
    icon: "https://cdn.futabus.vn/futa-busline-cms-dev/Group_2_75b5ed1dfd/Group_2_75b5ed1dfd.svg",
    value: "Hơn 6,500",
    label: "Chuyến xe",
    description:
      "Phương Trang phục vụ hơn 6,500 chuyến xe đường dài và liên tỉnh mỗi ngày",
  },
];

export const tripSchedule = [
  {
    id: 1,
    fromLocation: "Tp. Hồ Chí Minh",
    toLocation: "Đà Lạt",
    busType: "Limousine",
    distance: "310km",
    duration: "480 giờ",
    price: 290000,
  },
  {
    id: 2,
    fromLocation: "Tp. Hồ Chí Minh",
    toLocation: "Cần Thơ",
    busType: "Ghế ngồi",
    distance: "172km",
    duration: "313 giờ",
    price: 165000,
  },
  {
    id: 3,
    fromLocation: "Tp. Hồ Chí Minh",
    toLocation: "Long Xuyên",
    busType: "Limousine",
    distance: "209km",
    duration: "267 giờ",
    price: 200000,
  },
  {
    id: 4,
    fromLocation: "Đà Lạt",
    toLocation: "Tp. Hồ Chí Minh",
    busType: "Limousine",
    distance: "305km",
    duration: "480 giờ",
    price: 290000,
  },
  {
    id: 5,
    fromLocation: "Đà Lạt",
    toLocation: "Đà Nẵng",
    busType: "Ghế ngồi",
    distance: "700km",
    duration: "840 giờ",
    price: 430000,
  },
  {
    id: 6,
    fromLocation: "Đà Lạt",
    toLocation: "Cần Thơ",
    busType: "Limousine",
    distance: "464km",
    duration: "660 giờ",
    price: 445000,
  },
  {
    id: 7,
    fromLocation: "Đà Nẵng",
    toLocation: "Đà Lạt",
    busType: "Limousine",
    distance: "700km",
    duration: "840 giờ",
    price: 290000,
  },
  {
    id: 8,
    fromLocation: "Đà Nẵng",
    toLocation: "Tp. Hồ Chí Minh",
    busType: "Limousine",
    distance: "990km",
    duration: "1200 giờ",
    price: 430000,
  },
  {
    id: 9,
    fromLocation: "Đà Nẵng",
    toLocation: "Nha Trang",
    busType: "Ghế ngồi",
    distance: "550km",
    duration: "600 giờ",
    price: 445000,
  },
  {
    id: 10,
    fromLocation: "Tp. Hồ Chí Minh",
    toLocation: "Nha Trang",
    busType: "Limousine",
    distance: "450km",
    duration: "540 giờ",
    price: 350000,
  },
];
