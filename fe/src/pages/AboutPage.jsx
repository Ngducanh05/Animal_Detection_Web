import React from "react";
import PageHeader from "../components/common/PageHeader";

export default function AboutPage() {
  return (
    <div className="av-stack-xl">
      <PageHeader
        title="Giới thiệu mô hình"
        subtitle="Tổng quan kỹ thuật về hệ thống nhận diện động vật sử dụng YOLO."
      />

      <div className="av-panel av-stack-lg">
        <section className="av-stack-sm">
          <h3>Tổng quan</h3>
          <p className="av-muted">
            Nền tảng này sử dụng mô hình YOLO đã được huấn luyện để nhận diện
            động vật trên ba chế độ: ảnh, video và camera thời gian thực.
          </p>
        </section>

        <section className="av-stack-sm">
          <h3>Các chế độ hỗ trợ</h3>
          <div className="av-grid-3">
            <div className="av-feature-card">
              <h4>Nhận diện ảnh</h4>
              <p className="av-muted">
                Tải ảnh lên và trả về kết quả nhận diện với nhãn, độ tin cậy và
                bounding box.
              </p>
            </div>

            <div className="av-feature-card">
              <h4>Phân tích video</h4>
              <p className="av-muted">
                Xử lý toàn bộ video và hỗ trợ xem lại kết quả đầu ra sau suy luận.
              </p>
            </div>

            <div className="av-feature-card">
              <h4>Nhận diện realtime</h4>
              <p className="av-muted">
                Gửi các khung hình từ webcam lên hệ thống để nhận diện trực tiếp.
              </p>
            </div>
          </div>
        </section>

        <section className="av-stack-sm">
          <h3>Đặc điểm kỹ thuật</h3>
          <ul className="av-list">
            <li>Mô hình được khởi tạo một lần khi backend bắt đầu chạy</li>
            <li>Dự đoán được lọc theo ngưỡng độ tin cậy</li>
            <li>Lịch sử nhận diện có thể lưu để theo dõi và phân tích</li>
            <li>API trả dữ liệu thống nhất giữa các chế độ xử lý</li>
          </ul>
        </section>

        <section className="av-stack-sm">
          <h3>Giới hạn hiện tại</h3>
          <ul className="av-list">
            <li>Hiệu năng phụ thuộc vào độ phân giải của ảnh và video</li>
            <li>Tốc độ realtime phụ thuộc vào độ trễ giữa frontend và backend</li>
            <li>Độ chính xác phụ thuộc nhiều vào chất lượng tập dữ liệu huấn luyện</li>
          </ul>
        </section>
      </div>
    </div>
  );
}