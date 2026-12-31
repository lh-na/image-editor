# 이미지 편집기

여러 이미지의 크기, 용량, 형식을 한꺼번에 바꾸는 웹 앱입니다.
설치와 로그인 없이 브라우저에서 바로 쓰고, 올린 이미지는 내 컴퓨터 안에서만 처리합니다.

## 할 수 있는 것

- **여러 장 한꺼번에 처리**: JPG, PNG, WebP 이미지를 한 번에 30장까지 (한 장에 최대 20MB)
- **사이즈 변경**: 가로를 정하면 세로는 비율에 맞춰 자동으로 계산. 780, 860, 1000, 1080 버튼 제공
- **용량 압축**: 품질을 10~100%로 조절 (JPG, WebP)
- **형식 변환**: JPG, PNG, WebP로 바꾸기
- **원본과 결과 비교**: 나란히 놓고 100%, 200%로 크게 보기
- **다운로드**: 한 장씩 받거나 ZIP 하나로 모두 받기

## 여는 방법

1. 이 페이지 위쪽의 **Code** 버튼을 누르고 **Download ZIP**을 고릅니다.
2. 받은 ZIP의 압축을 풉니다.
3. `index.html`을 더블클릭합니다.

`index.html`만 따로 옮기면 동작하지 않습니다. 폴더째로 두고 써 주세요.

## 사용한 오픈소스

| 이름 | 쓰는 곳 | 라이선스 | GitHub |
| --- | --- | --- | --- |
| Compressor.js v1.4.0 | 사이즈 변경, 압축, 형식 변환 | [MIT](lib/LICENSE) | https://github.com/fengyuanchen/compressorjs |
| JSZip v3.10.2 | ZIP으로 묶기 | [MIT](lib/LICENSE-jszip.markdown) (MIT와 GPLv3 중 MIT 선택) | https://github.com/Stuk/jszip |
