// 이미지 편집 앱 규칙 값. 값을 바꿀 때는 이 파일만 고칩니다.
const RULES = {
  // 올릴 수 있는 형식 (type: 파일 종류, label: 화면에 보이는 이름)
  formats: [
    { type: "image/jpeg", label: "JPG" },
    { type: "image/png", label: "PNG" },
    { type: "image/webp", label: "WebP" }
  ],

  // 최대 용량 (MB)
  maxFileSizeMB: 20,

  // 한 번에 올릴 수 있는 이미지 수
  maxFiles: 30,

  // 자주 쓰는 가로 크기 버튼 (width: 가로 px, label: 용도)
  sizePresets: [
    { width: 780, label: "쿠팡 상세" },
    { width: 860, label: "스토어 상세" },
    { width: 1000, label: "상품 썸네일" },
    { width: 1080, label: "인스타" }
  ],

  // 입력할 수 있는 가로 최대값 (px)
  maxWidth: 10000,

  // 품질 막대 (%). 높을수록 선명하고 용량이 큼. JPG, WebP에만 쓰고 PNG에는 영향 없음
  quality: { min: 10, max: 100, initial: 80 }
};
