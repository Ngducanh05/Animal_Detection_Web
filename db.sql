-- ==============================================================================
-- DỰ ÁN: WEB AI NHẬN DIỆN ĐỘNG VẬT (YOLO + OKTA)
-- DATABASE: POSTGRESQL
-- ==============================================================================

-- 0. Kích hoạt extension để tạo UUID tự động (Cực kỳ quan trọng cho Postgres)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. BẢNG USERS (Quản lý người dùng - Tích hợp Okta)
-- ==========================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    okta_id VARCHAR(255) UNIQUE NOT NULL, -- Subject ID (sub) lấy từ Okta JWT
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',      -- 'user' hoặc 'admin'
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 2. BẢNG ANIMALS (Danh mục các loài động vật AI có thể nhận diện)
-- ==========================================
CREATE TABLE animals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    common_name VARCHAR(255) NOT NULL,    -- Tên thường gọi (vd: Hổ Bengal)
    scientific_name VARCHAR(255),         -- Tên khoa học (vd: Panthera tigris)
    description TEXT,                     -- Mô tả ngắn
    conservation_status VARCHAR(100),     -- Tình trạng bảo tồn (vd: Nguy cấp)
    wiki_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. BẢNG AI_MODELS (Quản lý phiên bản YOLO - Điểm cộng cực lớn cho đồ án)
-- ==========================================
CREATE TABLE ai_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,            -- Vd: 'YOLOv8_Animal_Detection'
    version VARCHAR(50) NOT NULL,          -- Vd: 'v1.0.0'
    is_active BOOLEAN DEFAULT false,       -- Xác định model nào đang được dùng chính
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 4. BẢNG PREDICTION_REQUESTS (Lịch sử upload ảnh của user)
-- ==========================================
CREATE TABLE prediction_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Lưu lại data train ngay cả khi user xóa tài khoản
    model_id UUID REFERENCES ai_models(id) ON DELETE SET NULL, -- Ảnh này được predict bởi model version nào?
    image_url TEXT NOT NULL,              -- Link ảnh gốc lưu trên Cloud/Local
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
    processing_time_ms INTEGER,           -- Thời gian YOLO xử lý (ms)
    error_message TEXT,                   -- Lưu log lỗi nếu AI chết/fail
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 5. BẢNG PREDICTION_RESULTS (Lưu TỪNG KẾT QUẢ/BOUNDING BOX của YOLO)
-- ==========================================
CREATE TABLE prediction_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID REFERENCES prediction_requests(id) ON DELETE CASCADE, -- Xóa request thì xóa luôn result
    animal_id UUID REFERENCES animals(id) ON DELETE SET NULL,
    confidence_score DECIMAL(5,4) NOT NULL, -- Độ tự tin của YOLO (vd: 0.9850)
    bounding_box JSONB,                     -- Tọa độ YOLO trả về: {"x": 10, "y": 20, "w": 100, "h": 150}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 6. BẢNG USER_FEEDBACKS (Dữ liệu học tăng cường - MLOps)
-- ==========================================
CREATE TABLE user_feedbacks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    result_id UUID REFERENCES prediction_results(id) ON DELETE CASCADE, -- Đánh giá trên từng con vật/khung hình cụ thể
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    is_correct BOOLEAN NOT NULL,            -- True = AI đoán đúng, False = AI đoán sai
    corrected_animal_id UUID REFERENCES animals(id) ON DELETE SET NULL, -- Nếu sai, user chỉ ra con vật đúng
    comments TEXT,                          -- Ghi chú thêm của user
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- TẠO INDEXES (Tối ưu hóa tốc độ truy vấn - Rất cần thiết khi dữ liệu phình to)
-- ==============================================================================
CREATE INDEX idx_users_okta_id ON users(okta_id);
CREATE INDEX idx_prediction_requests_user ON prediction_requests(user_id);
CREATE INDEX idx_prediction_requests_model ON prediction_requests(model_id);
CREATE INDEX idx_prediction_results_request ON prediction_results(request_id);
CREATE INDEX idx_user_feedbacks_result ON user_feedbacks(result_id);
CREATE INDEX idx_user_feedbacks_user ON user_feedbacks(user_id);