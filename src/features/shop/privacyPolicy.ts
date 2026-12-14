export type PolicySection = {
  title: string;
  paragraphs: string[];
};

export const PRIVACY_POLICY_PATH = "/privacy-policy";

export const privacyPolicyIntro =
  "Tiệm Mộc Lành (The Gentle Nature) tôn trọng thông tin cá nhân của bạn. Trang này nói rõ Tiệm thu thập thông tin gì, dùng để làm gì và bạn có những quyền nào.";

/** Written to match what the website really does today. Update it whenever the data handling changes. */
export const privacyPolicySections: PolicySection[] = [
  {
    title: "1. Thông tin Tiệm thu thập",
    paragraphs: [
      "Khi bạn gửi yêu cầu tư vấn, Tiệm nhận tên và số điện thoại bạn nhập, cùng tên sản phẩm (và loại sản phẩm) bạn quan tâm.",
      "Website không yêu cầu bạn tạo tài khoản. Danh sách Yêu thích chỉ lưu tạm trên trình duyệt của bạn và không được gửi cho Tiệm.",
      "Máy chủ lưu trữ website có thể ghi nhật ký truy cập kỹ thuật theo cách thông thường, ví dụ địa chỉ IP và loại trình duyệt, để vận hành và bảo mật website.",
      "Website dùng Google Analytics để thống kê lượt truy cập. Công cụ này dùng cookie để ghi nhận dữ liệu thống kê như trang đã xem, thiết bị, trình duyệt và khu vực truy cập. Tên và số điện thoại bạn nhập trong form tư vấn không được gửi vào Google Analytics.",
    ],
  },
  {
    title: "2. Mục đích sử dụng",
    paragraphs: [
      "Tiệm chỉ dùng tên và số điện thoại của bạn để liên hệ tư vấn về những sản phẩm bạn đã chọn.",
      "Tiệm không dùng thông tin này vào việc khác nếu chưa có sự đồng ý của bạn.",
    ],
  },
  {
    title: "3. Sự đồng ý của bạn",
    paragraphs: [
      "Bạn cần chọn ô đồng ý trước khi gửi yêu cầu tư vấn. Nếu không đồng ý, bạn vẫn xem website bình thường và có thể nhắn Zalo hoặc Fanpage của Tiệm.",
      "Bạn có thể rút lại sự đồng ý bất cứ lúc nào bằng cách liên hệ Tiệm theo mục 7.",
    ],
  },
  {
    title: "4. Cách Tiệm xử lý và chia sẻ thông tin",
    paragraphs: [
      "Yêu cầu tư vấn của bạn được gửi tới chủ Tiệm qua hệ thống và dịch vụ nhắn tin mà Tiệm sử dụng. Máy chủ của các hệ thống này có thể đặt ở ngoài Việt Nam.",
      "Tiệm không bán thông tin của bạn và không chia sẻ cho bên thứ ba vì mục đích thương mại.",
      "Dữ liệu thống kê truy cập được gửi tới Google để xử lý, máy chủ của Google có thể đặt ở ngoài Việt Nam. Bạn có thể tắt cookie trong trình duyệt hoặc cài tiện ích tắt theo dõi của Google Analytics (Google Analytics Opt-out Browser Add-on) nếu không muốn được thống kê.",
    ],
  },
  {
    title: "5. Thời gian lưu trữ",
    paragraphs: [
      "Tiệm giữ thông tin trong thời gian cần thiết để tư vấn cho bạn, hoặc cho đến khi bạn yêu cầu xóa.",
    ],
  },
  {
    title: "6. Quyền của bạn",
    paragraphs: [
      "Theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân, bạn có quyền được biết thông tin của mình được xử lý ra sao, yêu cầu xem, chỉnh sửa hoặc xóa thông tin, rút lại sự đồng ý, hạn chế hoặc phản đối việc xử lý, và khiếu nại khi thấy quyền của mình bị xâm phạm.",
    ],
  },
  {
    title: "7. Liên hệ",
    paragraphs: [
      "Để thực hiện các quyền trên hoặc hỏi thêm về chính sách này, bạn nhắn Tiệm qua Zalo hoặc Fanpage dưới đây.",
    ],
  },
  {
    title: "8. Thay đổi chính sách",
    paragraphs: [
      "Khi cách Tiệm xử lý thông tin thay đổi, Tiệm sẽ cập nhật ngay tại trang này.",
    ],
  },
];
