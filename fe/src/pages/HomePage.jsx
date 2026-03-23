import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";

export default function HomePage() {
  let displayName = "Người dùng";

  try {
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      const user = JSON.parse(rawUser);
      displayName =
        user?.name ||
        user?.full_name ||
        user?.username ||
        user?.email ||
        "Người dùng";
    }
  } catch (error) {
    console.error("Không đọc được thông tin người dùng từ localStorage:", error);
  }

  return (
    <div className="av-stack-xl">
      <PageHeader
        title="AnimalVision AI"
        subtitle="Nền tảng web AI đa chế độ sử dụng YOLO để nhận diện động vật từ ảnh, video và camera thời gian thực."
        right={
          <div className="av-actions-row">
            <div
              className="av-btn av-btn-secondary"
              style={{
                padding: "8px 20px",
                cursor: "default",
                pointerEvents: "none",
              }}
            >
              Xin chào, {displayName}
            </div>
          </div>
        }
      />

      <section className="av-hero">
        <div className="av-hero-content">
          <span className="av-badge av-badge-success">YOLO đã fine-tune</span>
          <h2>Biến mô hình đã huấn luyện thành một sản phẩm AI thực thụ.</h2>
          <p className="av-muted">
            Tải ảnh lên, phân tích video, chạy nhận diện webcam thời gian thực và xem lại lịch sử trong một giao diện thống nhất.
          </p>
          <div className="av-actions-row">
            <Link className="av-btn av-btn-primary" to="/detect/image">
              Bắt đầu với ảnh
            </Link>
            <Link className="av-btn av-btn-secondary" to="/dashboard">
              Mở bảng điều khiển
            </Link>
          </div>
        </div>

        <div className="av-hero-grid">
          <StatCard label="Chế độ nhận diện" value="3" hint="Ảnh • Video • Realtime" />
          <StatCard label="Phong cách hệ thống" value="AI Dashboard" hint="Trải nghiệm hiện đại như sản phẩm thật" />
          <StatCard label="Ứng dụng chính" value="Nhận diện động vật" hint="Quy trình suy luận trên nền web" />
          <StatCard label="Sẵn sàng cho" value="Demo & CV" hint="Chất lượng để thuyết trình đề tài" />
        </div>
      </section>

      <section className="av-grid-3">
        <div className="av-feature-card">
          <h3>Nhận diện ảnh</h3>
          <p className="av-muted">
            Tải lên một ảnh đơn và kiểm tra bounding box, nhãn và độ tin cậy của mô hình.
          </p>
        </div>

        <div className="av-feature-card">
          <h3>Phân tích video</h3>
          <p className="av-muted">
            Xử lý toàn bộ tệp video và hiển thị kết quả đầu ra của mô hình kèm khả năng phát lại.
          </p>
        </div>

        <div className="av-feature-card">
          <h3>Nhận diện thời gian thực</h3>
          <p className="av-muted">
            Kết nối webcam và gửi frame về backend để tạo trải nghiệm nhận diện trực tiếp.
          </p>
        </div>
      </section>
    </div>
  );
}