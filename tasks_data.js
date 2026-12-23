// ============================================================================
// DIGITALZONE 2027 개선 과제 데이터 모듈 (tasks_data.js)
// 향후 과제 내용 수정 또는 신규 과제 추가 시 이 파일만 업데이트하면 됩니다.
// ============================================================================

// 1. 타임라인 월별 컬럼 (2026년 12월 ~ 2027년 12월, 월별 1W/2W 2주 단위 = 총 26슬롯)
// 슬롯 인덱스: 0~1(26.12), 2~3(27.01), 4~5(27.02), 6~7(27.03), 8~9(27.04),
// 10~11(27.05), 12~13(27.06), 14~15(27.07), 16~17(27.08), 18~19(27.09),
// 20~21(27.10), 22~23(27.11), 24~25(27.12)
const monthsList = [
  "26.12", "27.01", "27.02", "27.03", "27.04", "27.05",
  "27.06", "27.07", "27.08", "27.09", "27.10", "27.11", "27.12"
];

// 2. 통합 WBS 및 간트 차트 데이터
const wbsTasks = [
  {
    "id": "imp-01",
    "trackType": "프로젝트",
    "name": "견적·주문 통합 (1·12·21번 통합)",
    "targetQuarter": "2027 2Q",
    "scale": "대",
    "estMd": "99~157MD",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 추진 — 1번(견적·주문 통합)·12번(주문서/견적 방식 개선)·21번(주문 내역 생성 기능) 통합 (합계 약 99~157MD)",
    "summary": "단일 콘솔 통합·DB 이관, 콘솔 주문서 생성·이전 주문 불러오기(12번), 스마트스토어 외부 주문 업로드·셀러 공유(21번)",
    "periodText": "27.04~06",
    "monthRange": [
      4,
      6
    ],
    "totalRange": [
      8,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27 2Q"
  },
  {
    "id": "imp-02-p1",
    "detailId": "imp-02",
    "trackType": "운영개발",
    "name": "렌탈 서비스 도입 (1단계: 6단계 추천 제외)",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "5~8MD",
    "midMd": 6.5,
    "devReviewNote": "6단계 맞춤 추천 제외 기준 (5~8MD). 디자인·데이터 확정 후 2월 초 오픈 목표",
    "summary": "1단계 Apple B2B 렌탈 안내 기획전·상담문의 확장·관리기 필터 조기 오픈",
    "periodText": "27.02 (2/2 목표, 지연 시 2/23)",
    "monthRange": [
      1,
      2
    ],
    "totalRange": [
      2,
      4
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "imp-02",
    "trackType": "프로젝트",
    "name": "렌탈 서비스 도입 (2단계: 솔루션·PG·전자계약 연동)",
    "targetQuarter": "2027 1Q",
    "scale": "대",
    "midMd": 0,
    "devReviewNote": "2단계(렌탈 솔루션·PG·심사·전자계약 연동)는 별도 프로젝트로 요건 확정 후 산정",
    "summary": "2단계 렌탈 솔루션 연동 (셀러포털 상품 API·아이프레임·B2B 심사·전자계약·정기결제)",
    "periodText": "27.01~03",
    "monthRange": [
      1,
      3
    ],
    "totalRange": [
      2,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27 1Q"
  },
  {
    "id": "imp-03",
    "trackType": "프로젝트",
    "name": "마일리지 시스템",
    "targetQuarter": "2027 3Q",
    "scale": "대",
    "estMd": "46~72MD",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 추진 (기존 산정 약 46~72MD)",
    "summary": "통합 마일리지 원장 DB 구축 및 주문 결제 적립·차감·소멸 연동",
    "periodText": "27.07~09 (프로젝트)",
    "monthRange": [
      7,
      9
    ],
    "totalRange": [
      14,
      19
    ],
    "subTasks": [],
    "targetDisplay": "27 3Q"
  },
  {
    "id": "imp-04",
    "trackType": "프로젝트",
    "name": "AI 최적화",
    "targetQuarter": "2027 2Q",
    "scale": "대",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 — 요건 확정 후 범위·공수 산정",
    "summary": "AI 라우팅·비용 최적화 솔루션 검토 및 화이트라벨링 기반 AI MSP 구축",
    "periodText": "27.04~06",
    "monthRange": [
      4,
      6
    ],
    "totalRange": [
      8,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27 2Q"
  },
  {
    "id": "imp-05",
    "trackType": "프로젝트",
    "name": "잉그램 Xvantage",
    "targetQuarter": "2027 4Q",
    "scale": "대",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 — 요건 확정 후 범위·공수 산정",
    "summary": "셀러포털 내 Xvantage 해외 상품 소싱관 및 추천 AI·주문 API 연동",
    "periodText": "27.10~12",
    "monthRange": [
      10,
      12
    ],
    "totalRange": [
      20,
      25
    ],
    "subTasks": [],
    "targetDisplay": "27 4Q"
  },
  {
    "id": "imp-06",
    "trackType": "프로젝트",
    "name": "F&T 연동 플랫폼",
    "targetQuarter": "2027 4Q",
    "scale": "대",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 — 요건 확정 후 범위·공수 산정",
    "summary": "Hub & Spoke 방식 Biz Solution 중앙 데이터·과금 미들웨어 구축",
    "periodText": "27.09~12",
    "monthRange": [
      9,
      12
    ],
    "totalRange": [
      18,
      25
    ],
    "subTasks": [],
    "targetDisplay": "27 4Q"
  },
  {
    "id": "imp-07",
    "trackType": "운영개발",
    "name": "외부망 접속 분리 1단계 (콘솔 비개인정보 메뉴)",
    "targetQuarter": "2027 1Q",
    "scale": "중",
    "estMd": "26~32.5MD",
    "midMd": 29.25,
    "devReviewNote": "셀러포털 콘솔 개인정보 미포함 메뉴 분리(6~7.5MD) + 마스킹 보강(20~25MD). ISMS 본심사 전 2/2 반영 목표",
    "summary": "VDI 유지 + 외부망 관리자 서버 분리, 개인정보 상시 마스킹 및 망별 기능 통제",
    "periodText": "26.12~27.02 (2/2 운영 반영)",
    "monthRange": [
      0,
      2
    ],
    "totalRange": [
      0,
      4
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "imp-07-p2",
    "detailId": "imp-07",
    "trackType": "운영개발",
    "name": "외부망 접속 분리 2단계 (어드민·개인정보 메뉴)",
    "targetQuarter": "2027 2Q",
    "scale": "중",
    "estMd": "15~18MD",
    "midMd": 16.5,
    "devReviewNote": "디지털존 어드민 및 개인정보 포함 메뉴 분리(15~18MD). ISMS 심사 영향 확인 필요",
    "summary": "디지털존 어드민(OMP) 및 콘솔 내 개인정보 포함 메뉴 외부망 분리·상시 마스킹 적용",
    "periodText": "27.04 (4/13 목표, 지연 시 6/1)",
    "monthRange": [
      4,
      4
    ],
    "totalRange": [
      8,
      9
    ],
    "subTasks": [],
    "targetDisplay": "27.04"
  },
  {
    "id": "op-10",
    "trackType": "운영개발",
    "name": "[프론트] 매출전표/거래명세서 고객 출력 기능",
    "targetQuarter": "2027 2Q",
    "scale": "소",
    "estMd": "6~9MD",
    "midMd": 7.5,
    "devReviewNote": "요건 정의 후 2Q 진행 (5/18 목표, 지연 시 7/27)",
    "summary": "마이페이지 내 키움페이 매출전표 및 거래명세서(주문 데이터 자동 입력) 출력",
    "periodText": "27.05 (5/18 목표, 지연 시 7/27)",
    "monthRange": [
      5,
      5
    ],
    "totalRange": [
      10,
      11
    ],
    "subTasks": [],
    "targetDisplay": "27.05"
  },
  {
    "id": "op-11",
    "trackType": "운영개발",
    "name": "[프론트] 주문서 현금영수증 / 세금계산서 영역 고도화",
    "targetQuarter": "2027 2Q",
    "scale": "소",
    "estMd": "8~12MD",
    "midMd": 10.0,
    "devReviewNote": "요건 확정 후 2Q 진행 (6/1 목표, 지연 시 8/24)",
    "summary": "세금계산서 발급 대상 전체 확대 및 주문서 내 증빙(현금영수증/세금계산서) 선택",
    "periodText": "27.06 (6/1 목표, 지연 시 8/24)",
    "monthRange": [
      5,
      6
    ],
    "totalRange": [
      10,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27.06"
  },
  {
    "id": "op-12",
    "trackType": "운영개발",
    "name": "[프론트/콘솔] 기획전 댓글 작성 기능",
    "targetQuarter": "2026 4Q",
    "scale": "소",
    "estMd": "10MD",
    "midMd": 10.0,
    "devReviewNote": "FLOW-2658·2665·2660 (Sophos·Nutanix 포함 10MD)",
    "summary": "기획전 내 비공개·파일첨부 댓글 작성 기능 신설 및 콘솔 온오프·조회 관리",
    "periodText": "26.12 (12/22 배포 확정)",
    "monthRange": [
      0,
      0
    ],
    "totalRange": [
      0,
      1
    ],
    "subTasks": [],
    "targetDisplay": "26.12"
  },
  {
    "id": "op-21",
    "trackType": "운영개발",
    "name": "네이버 EP 전송 고도화",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "4~13MD",
    "midMd": 8.5,
    "devReviewNote": "네이버 EP 혜택 정보 연동 (2/23 목표, 지연 시 3/16)",
    "summary": "네이버 가격비교 EP 피드 내 리뷰·CJ ONE 포인트 적립·오늘출발 혜택 정보 연동",
    "periodText": "27.02 (2/23 목표, 지연 시 3/16)",
    "monthRange": [
      2,
      2
    ],
    "totalRange": [
      4,
      5
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "op-22",
    "trackType": "운영개발",
    "name": "간편 가입 기능",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "6~9MD",
    "midMd": 7.5,
    "devReviewNote": "카카오·네이버 앱 검수 기간 별도 (2/23 목표, 지연 시 3/23)",
    "summary": "카카오·네이버 아이디 연동을 통한 원클릭 간편 회원가입 기능 신설",
    "periodText": "27.02 (2/23 목표, 지연 시 3/23)",
    "monthRange": [
      2,
      2
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "op-24",
    "trackType": "운영개발",
    "name": "구글 / 다음 / 에누리 / 다나와",
    "targetQuarter": "2027 1Q",
    "scale": "중",
    "estMd": "18~29MD",
    "midMd": 23.5,
    "devReviewNote": "입점 계약 완료 채널 우선 진행, 미계약 채널은 2Q 분리 (3/9 목표, 지연 시 4/13)",
    "summary": "구글·다음·에누리·다나와 외부 가격비교 채널 상품 데이터 자동 피드 연동",
    "periodText": "27.03 (3/9 목표, 지연 시 4/13)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-25",
    "trackType": "운영개발",
    "name": "[공통] 상품 상세페이지 고도화",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "4~6MD",
    "midMd": 5.0,
    "devReviewNote": "상·하단 공지·소개 영역 분리 및 노출 순서 조정 (2/23 목표, 지연 시 3/30)",
    "summary": "상품 상세페이지 상/하단 공지·소개 영역 분리 및 노출 순서 직접 조정 고도화",
    "periodText": "27.02 (2/23 목표, 지연 시 3/30)",
    "monthRange": [
      2,
      2
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "op-26",
    "trackType": "운영개발",
    "name": "파격할인 (세일중) 페이지 신설",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "6~9MD",
    "midMd": 7.5,
    "devReviewNote": "ESD 자동발송 페이지(16번)와 공통 기반 구축 (3/16 목표, 지연 시 4/20)",
    "summary": "GNB 파격할인(즉시할인가 상품) 큐레이션 페이지 신설 및 콘솔 TOP·정렬 설정",
    "periodText": "27.03 (3/16 목표, 지연 시 4/20)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-27",
    "trackType": "운영개발",
    "name": "ESD 자동발송 페이지 신설",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "2~3MD",
    "midMd": 2.5,
    "devReviewNote": "파격할인 페이지(15번)와 병행 구축 (3/16 목표, 지연 시 4/20)",
    "summary": "GNB ESD 자동발송 상품 큐레이션 페이지 신설 및 콘솔 TOP·정렬 설정",
    "periodText": "27.03 (3/16 목표, 지연 시 4/20)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-28",
    "trackType": "운영개발",
    "name": "공급가 제안 상태 추가",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "3~5MD",
    "midMd": 4.0,
    "devReviewNote": "콘솔 확인완료(보류) 상태 및 필터 추가 (3/16 목표, 지연 시 4/27)",
    "summary": "콘솔 공급가 제안 심사 목록에 '확인완료(보류)' 상태값 및 모아보기 필터 추가",
    "periodText": "27.03 (3/16 목표, 지연 시 4/27)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-29",
    "trackType": "운영개발",
    "name": "상품 목록 갤러리형 / 리스트형 보기",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "3~5MD",
    "midMd": 4.0,
    "devReviewNote": "갤러리형 / 리스트형 보기 전환 (3/23 목표, 지연 시 4/27)",
    "summary": "프론트 상품 목록 내 갤러리형 / 정보 위주 리스트형 보기 전환 기능 추가",
    "periodText": "27.03 (3/23 목표, 지연 시 4/27)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-30",
    "trackType": "운영개발",
    "name": "검색엔진 최적화",
    "targetQuarter": "2027 2Q",
    "scale": "소",
    "estMd": "3~5MD",
    "midMd": 4.0,
    "devReviewNote": "블로그 구조화 데이터 재사용 (5/11 목표, 지연 시 7/20)",
    "summary": "주요 페이지 메타태그·사이트맵·구조화 데이터 등 검색엔진 최적화(SEO) 적용",
    "periodText": "27.05 (5/11 목표, 지연 시 7/20)",
    "monthRange": [
      4,
      5
    ],
    "totalRange": [
      8,
      11
    ],
    "subTasks": [],
    "targetDisplay": "27.05"
  },
  {
    "id": "op-31",
    "trackType": "운영개발",
    "name": "키워드 설정 기능",
    "targetQuarter": "2027 2Q",
    "scale": "중",
    "estMd": "12~18MD",
    "midMd": 15.0,
    "devReviewNote": "상품별·일괄 키워드 설정 및 필터링 (4/20 목표, 지연 시 6/8)",
    "summary": "콘솔 상품별·일괄 키워드 마스터 설정 및 상세페이지 요약·검색 필터링 연동",
    "periodText": "27.04 (4/20 목표, 지연 시 6/8)",
    "monthRange": [
      4,
      4
    ],
    "totalRange": [
      8,
      9
    ],
    "subTasks": [],
    "targetDisplay": "27.04"
  },
  {
    "id": "op-33",
    "trackType": "운영개발",
    "name": "결합상품 (콤비네이션) 기능",
    "targetQuarter": "2027 2Q",
    "scale": "대",
    "estMd": "25~40MD",
    "midMd": 32.5,
    "devReviewNote": "쿠폰 할인 배분 구조 승계 (공수 분산 위해 3Q 이동 제안)",
    "summary": "기존 A+B 상품 결합 C상품 생성, 할인가 배분 및 사업부별 CRM 분리 주문 등록",
    "periodText": "27.05 (5/11 목표, 3Q 이동 제안)",
    "monthRange": [
      4,
      5
    ],
    "totalRange": [
      8,
      11
    ],
    "subTasks": [],
    "targetDisplay": "27.05"
  },
  {
    "id": "op-34",
    "trackType": "운영개발",
    "name": "사업부 관리 계정 필요",
    "targetQuarter": "2027 2Q",
    "scale": "중",
    "estMd": "15~25MD",
    "midMd": 20.0,
    "devReviewNote": "외부망 2단계 이후 진행 (공수 분산 위해 3Q 이동 제안)",
    "summary": "사업부별 취급 상품 한정 노출 및 공급가·판매가·상세·판매상태 직접 관리 권한",
    "periodText": "27.06 (6/1 목표, 3Q 이동 제안)",
    "monthRange": [
      5,
      6
    ],
    "totalRange": [
      10,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27.06"
  },
  {
    "id": "op-35",
    "trackType": "운영개발",
    "name": "브랜드 통합 기능",
    "targetQuarter": "2027 2Q",
    "scale": "소",
    "estMd": "8~12MD",
    "midMd": 10.0,
    "devReviewNote": "중복 브랜드 병합 및 대표 지정 (4/20 목표, 지연 시 6/15)",
    "summary": "중복 등록된 브랜드 병합 및 대표 브랜드 지정 관리 기능 신설",
    "periodText": "27.04 (4/20 목표, 지연 시 6/15)",
    "monthRange": [
      4,
      4
    ],
    "totalRange": [
      8,
      9
    ],
    "subTasks": [],
    "targetDisplay": "27.04"
  },
  {
    "id": "op-36",
    "trackType": "운영개발",
    "name": "콘솔에서 라이선스 등록",
    "targetQuarter": "2027 2Q",
    "scale": "소",
    "estMd": "6~10MD",
    "midMd": 8.0,
    "devReviewNote": "셀러포털 등록 검증 로직 공용화 (5/18 목표, 지연 시 7/20)",
    "summary": "셀러포탈 전용 라이선스 등록 기능을 관리자 콘솔에서도 직접 처리하도록 확장",
    "periodText": "27.05 (5/18 목표, 지연 시 7/20)",
    "monthRange": [
      5,
      5
    ],
    "totalRange": [
      10,
      11
    ],
    "subTasks": [],
    "targetDisplay": "27.05"
  },
  {
    "id": "op-37",
    "trackType": "프로젝트",
    "name": "와이즈트래커(마케팅솔루션) 도입",
    "targetQuarter": "2027 2Q",
    "scale": "중",
    "estMd": "별도 산정",
    "midMd": 0,
    "devReviewNote": "별도 프로젝트 전환 — 공수·견적 별도 산정 예정",
    "summary": "마케팅 성과·전환 추적을 위한 와이즈트래커 솔루션 스크립트 및 이벤트 연동",
    "periodText": "27.04~06 (프로젝트)",
    "monthRange": [
      4,
      6
    ],
    "totalRange": [
      8,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27 2Q"
  },
  {
    "id": "op-coupon",
    "trackType": "운영개발",
    "name": "쿠폰 기능 개발 (1차: 상품별 쿠폰)",
    "targetQuarter": "2027 1Q",
    "scale": "중",
    "estMd": "20~30MD",
    "midMd": 25.0,
    "devReviewNote": "1차 상품쿠폰 (20~30MD, 2/23 목표, 지연 시 3/9). 기획서·1차 범위 1/22 확정 필요",
    "summary": "상품별 쿠폰 기능 개발. 이후 장바구니/배송비 쿠폰 등 고도화 예정",
    "periodText": "27.02 (2/23 목표, 지연 시 3/9)",
    "monthRange": [
      1,
      2
    ],
    "totalRange": [
      2,
      5
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "op-coupon-p2",
    "detailId": "op-coupon",
    "trackType": "운영개발",
    "name": "쿠폰 기능 개발 (2차: 장바구니·배송비 쿠폰)",
    "targetQuarter": "2027 3Q",
    "scale": "중",
    "estMd": "10~15MD",
    "midMd": 12.5,
    "devReviewNote": "2차 장바구니·배송비 쿠폰 (10~15MD, 6/8 목표, 지연 시 8/31)",
    "summary": "장바구니 및 배송비 쿠폰 고도화",
    "periodText": "27.06~08 (6/8 목표, 지연 시 8/31)",
    "monthRange": [
      6,
      6
    ],
    "totalRange": [
      12,
      13
    ],
    "subTasks": [],
    "targetDisplay": "27 3Q"
  },
  {
    "id": "op-seller-onboarding",
    "trackType": "운영개발",
    "name": "입점신청 프로세스 개선",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "3~5MD",
    "midMd": 4.0,
    "devReviewNote": "전자계약 절차 제외 및 이용약관 동의 대체 (3/23 목표, 지연 시 5/4)",
    "summary": "셀러 입점 관련 전자계약 프로세스 제외, 입점 프로세스 개선",
    "periodText": "27.03 (3/23 목표, 지연 시 5/4)",
    "monthRange": [
      2,
      3
    ],
    "totalRange": [
      4,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  },
  {
    "id": "op-autodesk",
    "trackType": "운영개발",
    "name": "오토데스크 전용관 구축",
    "targetQuarter": "2027 1Q",
    "scale": "소",
    "estMd": "5MD",
    "midMd": 5.0,
    "devReviewNote": "애플 전용관 UI·콘솔 전시관리 재사용, 시나리오 하드코딩 (5MD, 2월 오픈 필수)",
    "summary": "오토데스크 전용관 페이지 신설 (1월 개발, 2월 오픈 필수)",
    "periodText": "27.02 (2/2 목표, 지연 시 2/23)",
    "monthRange": [
      1,
      2
    ],
    "totalRange": [
      2,
      4
    ],
    "subTasks": [],
    "targetDisplay": "27.02"
  },
  {
    "id": "op-blog",
    "trackType": "운영개발",
    "name": "디지털존 블로그 페이지 신설",
    "targetQuarter": "2027 1Q",
    "scale": "중",
    "estMd": "15~20MD",
    "midMd": 17.5,
    "devReviewNote": "우선순위 하향으로 3/30 목표 (지연 시 5/18, 2Q 기준)",
    "summary": "디지털존 내 블로그 페이지 직접 운영을 통해 SEO·GEO를 최적화하여 AI 검색 유입 증대",
    "periodText": "27.03 (3/30 목표, 지연 시 5/18)",
    "monthRange": [
      3,
      3
    ],
    "totalRange": [
      6,
      7
    ],
    "subTasks": [],
    "targetDisplay": "27.03"
  }
];

// 3. 개별 과제 상세 정의서 데이터
const projectsData = {
    "imp-01": {
    meetingLogs: [
      {
        title: "2027 디지털존 개선 과제 우선순위 및 리소스 배분 회의",
        date: "2026.11.13.",
        participants: "팀장, 조효정 프로",
        summary: [
          "관리기·셀러포털 콘솔 및 고객 견적함·주문함 이원화 문제를 해결하기 위해 견적·주문 통합을 2027년 1분기 최우선 운영 개발 과제로 확정",
          "단일 통합 콘솔 구축 및 마스터 vs 입점 셀러 권한 분리, 기존 DB 마이그레이션 범위 정의 추진"
        ]
      }
    ],
    brand: "DIGITALZONE · 운영 및 서비스 고도화 과제",
    title: "[IMP-01] 견적·주문 통합 프로세스 개선",
    badges: [
      {"text": "추진구분: 프로젝트", "cls": "badge-budget"},
      {"text": "우선순위: P1 (최우선 단기 핵심)", "cls": "badge-p1"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 이원화된 메뉴 및 데이터 구조",
        items: [
          { bold: "관리자 영역 분리:", desc: "디지털존 관리기와 셀러포털 콘솔 양쪽으로 견적·주문 메뉴 및 데이터가 이원화되어 있으며, 회원 데이터 또한 관리기에만 존재하고 셀러포털 콘솔에는 부재함" },
          { bold: "사용자 영역 분리:", desc: "고객 마이페이지 내에서도 견적함과 주문함이 별도로 분리되어 있어 진행 상태 파악이 직관적이지 못함" }
        ]
      },
      {
        title: "🔄 운영 효율 저하 및 고객 이탈 우려",
        highlight: true,
        items: [
          { bold: "데이터 단절 및 수작업 발생:", desc: "견적 승인 이후 주문 전환 과정에서 데이터 단절로 인한 수작업 대조가 반복적으로 발생함" },
          { bold: "파편화된 조회 경험:", desc: "견적과 주문이 분리된 조회 환경으로 인해 고객의 진행 상태 확인이 불편하고 구매 이탈을 유발함" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "관리자 콘솔 및 고객 조회 화면을 단일 체계(콘솔)로 통합하여 운영 관리 효율성과 데이터 정합성을 높이고 고객 이탈 방지" },
      { title: "🖥️ 관리자 운영 일원화", desc: "관리기와 셀러포털로 나뉜 견적·주문·회원 데이터를 단일 콘솔 체계로 통합해 운영 관리 공수 대폭 절감" },
      { title: "📈 고객 경험 및 전환율 개선", desc: "고객 마이페이지 내 견적·주문 통합 조회와 원클릭 주문 전환을 지원하여 매끄러운 구매 경험 제공" }
    ],
    sec3: {
      visualType: "compare",
      visualTitle: "통합 구조 비교: 기존 이원화 체계 vs 단일 콘솔 통합 체계",
      compareRows: [
        {
          category: "관리자 콘솔·데이터",
          asis: "디지털존 관리기와 셀러포털 콘솔로 메뉴·데이터 분리 (회원 데이터는 관리기에만 존재)",
          tobe: "단일 통합 콘솔로 메뉴 및 회원·견적·주문 데이터 일원화 (마스터 vs 셀러 권한 분리)"
        },
        {
          category: "사용자 조회 화면",
          asis: "마이페이지 내 견적함과 주문함이 별도 화면으로 분리 운영",
          tobe: "고객 마이페이지 내 견적·주문 통합 내역 단일 화면에서 전체 진행 상태 조회"
        },
        {
          category: "상태값 및 전환 흐름",
          asis: "견적 상태와 주문 상태가 단절되어 수동 확인 및 별도 재주문 필요",
          tobe: "견적 승인 즉시 주문서 자동 발행 및 통합 상태값(견적→주문→결제→배송) 실시간 연동"
        }
      ],
      cards: [
        {
          title: "🛠️ 주요 실무 및 개발 범위 (1/2)",
          items: [
            { bold: "현황 분석 및 통합 범위 정의:", desc: "기존 관리기·셀러포털 및 고객 마이페이지의 견적·주문 메뉴 구조와 분리된 데이터 전수 조사 및 일원화 범위 설정" },
            { bold: "내부 운영 정책 및 권한 협의:", desc: "운영팀·입점 셀러 협의를 통해 견적서의 주문서 자동 전환 기준과 관리자 등급별(마스터 vs 셀러) 열람·수정 권한 분리 기준 합의" },
            { bold: "프로세스 및 상태값 매핑 정의:", desc: "고객 단품·복수 견적 신청부터 관리자 승인, 주문·결제까지 이어지는 전체 업무 흐름도 정립 및 이원화된 상태값(견적요청/접수/완료 ↔ 주문접수/결제/배송) 통합 매핑 규칙 수립" }
          ]
        },
        {
          title: "🖥️ 주요 실무 및 개발 범위 (2/2)",
          items: [
            { bold: "개발 스펙 및 DB 이관 검토:", desc: "외주 개발사(씨앤디팩토리)와 단일 콘솔 통합 개발 범위 및 기존 견적·주문 데이터의 통합 DB 이관(마이그레이션) 방안 검토" },
            {
              bold: "화면 설계 (고객 / 관리자):",
              desc: "",
              subItems: [
                "고객 영역: 마이페이지 내 견적·주문 통합 내역 조회 및 상태 확인 UI 설계",
                "관리자 영역: 단일 통합 콘솔 UI 및 견적 승인 즉시 주문서 발행·관리 기능 설계"
              ]
            },
            { bold: "통합 개발 및 검증 배포:", desc: "통합 콘솔 화면·로직 개발, 과거 데이터 이관 정합성 검증 및 견적-주문 전환 시나리오 테스트 후 정식 배포" }
          ]
        }
      ],
      callout: [
        "단일 콘솔 통합 시 마스터 관리자와 입점 셀러 간 회원 정보 및 견적·주문 데이터 열람·수정 권한 경계 확정 필요",
        "기존 관리기와 셀러포털에 흩어져 있던 과거 견적·주문 이력의 이관 범위 및 상태값 보정 기준 합의 필요"
      ]
    },
    scheduleNotice: "상반기 운영 개발(씨앤디팩토리) 최우선 과제로 배정하여 2027년 1분기 내 배포 완료를 목표로 추진합니다",
    milestones: [
      { step: "1. 현황 분석·정책 협의", id: "1-1", title: "데이터 조사 및 권한·상태값 매핑", tasks: [{ text: "관리기·셀러포털·마이페이지 분리 데이터 전수 조사", done: false }, { text: "마스터/셀러 권한 분리 및 상태값 통합 매핑 규칙 수립", done: false }], owner: "디지털존 · 운영팀 · 셀러", date: "2026.12" },
      { step: "2. 화면 설계·이관 검토", id: "2-1", title: "단일 콘솔 UI 설계 및 DB 이관 검토", tasks: [{ text: "고객(마이페이지)·관리자(단일 콘솔) 화면 설계", done: false }, { text: "과거 견적·주문 데이터 마이그레이션 방안 확정", done: false }], owner: "디지털존 · 씨앤디팩토리", date: "2027.01" },
      { step: "3. 통합 개발·이관", id: "3-1", title: "통합 콘솔 로직 개발 및 DB 이관", tasks: [{ text: "단일 콘솔 화면·견적-주문 자동 전환 로직 개발", done: false }, { text: "기존 이원화 DB 통합 이관 수행", done: false }], owner: "씨앤디팩토리", date: "2027.02" },
      { step: "4. QA·정식 배포", id: "4-1", title: "정합성 검증 및 1분기 오픈", tasks: [{ text: "데이터 이관 정합성 및 전환 시나리오 QA", done: false }, { text: "프로덕션 배포 및 초기 모니터링", done: false }], owner: "디지털존 · QA", date: "2027.03" }
    ]
  },
  "imp-02": {
    brand: "DIGITALZONE · 신규 비즈니스 모델 도입 과제",
    title: "[IMP-02] Apple B2B PC·SW 렌탈 서비스 구축",
    badges: [
      {"text": "추진구분: 프로젝트", "cls": "badge-budget"},
      {"text": "우선순위: P1 (상반기 핵심 신사업)", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 추진 배경 및 시장 니즈",
        items: [
          { bold: "기업 고객의 구독·렌탈 전환 수요:", desc: "Apple B2B(맥북 등) 및 기업용 SW 도입 시 초기 구매 비용 부담을 줄이려는 24·30·36개월 장기 렌탈 수요가 지속 증가하고 있음" },
          { bold: "오프라인 렌탈 프로세스의 온라인화:", desc: "기존 애플사업부 중심으로 운영되던 오프라인 렌탈 방식을 디지털존 온라인 플랫폼으로 확장하여 고객 접근성과 계약 편의성을 높일 필요성 대두" }
        ]
      },
      {
        title: "🔄 솔루션 채택 및 통합 추진 전략",
        highlight: true,
        items: [
          { bold: "렌탈 솔루션(제이콥소프트) 채택 확정:", desc: "제로베이스 자체 개발 대신 견적·심사·전자계약·자산·반납·연체·세금계산서까지 렌탈 전 주기에 특화된 제이콥소프트 솔루션을 연동하여 구축 기간 단축" },
          { bold: "셀러포털 퍼스트 및 화면 통일성 확보:", desc: "향후 타 입점 셀러 확장을 고려해 상품 등록은 디지털존 셀러포털로 일원화(API 전송)하고, 사용자 화면은 아이프레임(iFrame) 적용 및 상담·주문 DB 양방향 동기화 추진" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "디지털존 내 Apple B2B 하드웨어 및 소프트웨어를 24·30·36개월 약정 기반으로 구독·렌탈할 수 있는 통합 온라인 커머스 환경 구축" },
      { title: "🚀 온라인 사업 및 매출 확장", desc: "애플사업부 온라인 렌탈 론칭을 시작으로 디지털존의 온라인 비즈니스 영역과 신규 매출원을 확장하고, 타 하드웨어·소프트웨어 상품군으로 렌탈 모델 확대 기반 마련" },
      { title: "🤝 사업부 간 시너지 극대화", desc: "애플사업부의 상품·영업 역량과 디지털존의 온라인 플랫폼·트래픽을 결합하여 B2B 고객 유입 증대 및 교차 판매 시너지 창출" }
    ],
    sec3: {
      visualType: "phases",
      visualTitle: "단계별 도입 범위 및 운영 구조 비교 (1단계 조기 오픈 vs 2단계 솔루션 정식 연동)",
      phases: [
        {
          stepTag: "PHASE 01 · 2026년 12월 목표",
          title: "1단계: 기존 인프라·상담문의 기반 조기 오픈",
          highlight: false,
          rows: [
            { label: "구축 목표", value: "최소 공수 조기 오픈 및 초기 B2B 리드(정부출연연 등) 선점" },
            { label: "고객 화면", value: "렌탈 안내 페이지(주력 4종 + 91종 추천) 및 상담문의(일반/렌탈 라디오·추천 팝업)" },
            { label: "접수·DB", value: "상담문의 DB 정규화 적재 (모델코드·약정·수량·MDM 컬럼 분리)" },
            { label: "계약·결제", value: "애플사업부(윤석영 프로) 자동 알림 이관 → 오프라인 견적·계약 진행" }
          ]
        },
        {
          stepTag: "PHASE 02 · 2027년 1분기 목표",
          title: "2단계: 렌탈 솔루션 연동 온라인 정식 구축",
          highlight: true,
          rows: [
            { label: "구축 목표", value: "견적·여신심사·전자계약·정기결제·자산관리 통합 온라인 구독 커머스 완성" },
            { label: "상품·화면", value: "셀러포털 상품·요금 통합 등록 API + 상세 아이프레임(iFrame) 및 구독 대시보드" },
            { label: "계약·결제", value: "렌탈 솔루션 연동 (B2B 심사·전자계약·1회차 카드·2회차 CMS 자동이체)" },
            { label: "자산·정산", value: "시리얼·바코드 물류·반납·연체 관리 및 상담·주문·구독 DB 양방향 동기화" }
          ]
        }
      ],
      cards: [
        {
          title: "🚀 1단계 작업 내역: 상담 문의 기반 조기 오픈 (2026.12)",
          items: [
            {
              bold: "렌탈 안내 페이지:",
              desc: "주력 4종(약정별 월 납입액 선택) 및 91개 사양 기반 맞춤형 제품 추천(즉시 견적서 출력 포함) UI 구축"
            },
            {
              bold: "상담 문의 확장 (씨앤디팩토리):",
              desc: "일반/Apple 렌탈 라디오 추가, 추천 팝업 연동, 모델명 잠금 및 약정·수량·MDM 수정·예상 월납입액 자동 산출"
            },
            {
              bold: "관리자·CS 이관:",
              desc: "DB 정규화 컬럼 적재, 관리기 렌탈 필터·엑셀 다운로드 및 애플사업부(윤석영 프로) 자동 알림 발송"
            }
          ]
        },
        {
          title: "⚙️ 2단계 작업 내역: 렌탈 솔루션 연동 정식 구축 (2027.01~03)",
          items: [
            {
              bold: "정책·유관부서 협의:",
              desc: "가입·중도해지·연체 규정, 솔루션 지원 PG·CMS 정산 및 세금계산서(재무팀), B2B 여신 심사 기준(리스크관리팀) 확정"
            },
            {
              bold: "셀러포털·프론트·DB 연동:",
              desc: "셀러포털 상품·요금 등록 API 일원화, 상세 아이프레임(iFrame) 적용 및 상담·주문·구독 DB 양방향 동기화"
            },
            {
              bold: "통합 QA 및 정식 오픈:",
              desc: "카드·CMS 정기결제, 법인 심사·전자계약·시리얼 자산관리 통합 QA 및 운영·물류 교육 후 정식 오픈"
            }
          ]
        }
      ],
      callout: [
        "1단계(12월 오픈)는 최소 공수로 조기 오픈하여 2~3월 과학기술정보통신부 산하 정부출연연구기관(약 15억 원 규모) 등 초기 B2B 리드 확보",
        "2단계(1분기 정식 오픈)를 위해 12월 내 재무·리스크팀 협의를 마치고 1월 중 추경 품의 및 법무팀 계약 체결 필수"
      ]
    },
    scheduleNotice: "1단계(2026년 12월 내 상담문의형 조기 오픈)와 2단계(2027년 1월 계약 체결 후 1분기 내 렌탈 솔루션 연동 정식 오픈)로 단계별 추진합니다",
    milestones: [
      {
        step: "[1단계] 1. 기획·요건 정의",
        id: "1-1",
        title: "렌탈 안내 페이지 및 상담문의 고도화 요건 확정",
        tasks: [
          { text: "시뮬레이션(91개 사양) 기반 주력 4종 및 맞춤 추천 로직 확정", done: true },
          { text: "상담문의 페이지 확장(문의유형 라디오·추천 팝업·DB 컬럼) 요건서 전달", done: false }
        ],
        owner: "디지털존 (조효정 프로) · 애플사업부",
        date: "2026.11. 4W"
      },
      {
        step: "[1단계] 2. 개발·조기 오픈",
        id: "1-2",
        title: "프론트·DB·관리기 개발 및 1단계 오픈",
        tasks: [
          { text: "Apple B2B 렌탈 안내 페이지 퍼블리싱 및 추천 스크립트 적용", done: false },
          { text: "상담문의 폼 확장, DB 정규화 컬럼 추가 및 관리기 필터·알림 개발", done: false },
          { text: "1단계 서비스 오픈 및 인입 CS·애플사업부 이관 운영 개시", done: false }
        ],
        owner: "씨앤디팩토리 · 디지털존 · 애플사업부",
        date: "2026.12. 2W"
      },
      {
        step: "[2단계] 1. 정책·유관 협의",
        id: "2-1",
        title: "렌탈 운영 정책 및 유관부서(PG·회계·여신) 협의",
        tasks: [
          { text: "가입 대상·중도해지 위약금·반납·파손·연체 세부 운영 규정 확정", done: false },
          { text: "솔루션 지원 PG·CMS 정산 및 세금계산서 회계 처리 기준 합의 (재무팀)", done: false },
          { text: "B2B 여신 심사 생략(선결제 통과) 및 약식 심사 기준 확정 (리스크관리팀)", done: false }
        ],
        owner: "디지털존 · 애플사업부 · 재무 · 리스크",
        date: "2026.12. 3W"
      },
      {
        step: "[2단계] 2. 요건·품의·계약",
        id: "2-2",
        title: "솔루션 연동 요건(RFP) 확정, 추경 품의 및 계약 체결",
        tasks: [
          { text: "렌탈 솔루션(제이콥소프트) 적용 기능 선별 및 연동 요건 정의서(RFP) 확정", done: false },
          { text: "제이콥·씨앤디팩토리 3자 실무 기술 협의 및 구축 공수·견적 산정", done: false },
          { text: "프로젝트 추경 품의 승인 및 법무팀 검토 후 양사 최종 계약 체결", done: false }
        ],
        owner: "디지털존 · 법무팀 · 제이콥 · 씨앤디",
        date: "2027.01. 2W"
      },
      {
        step: "[2단계] 3. 설계·연동 개발",
        id: "2-3",
        title: "셀러포털·아이프레임·정기결제·DB 동기화 API 개발",
        tasks: [
          { text: "렌탈 상세(아이프레임 영역)·마이페이지 구독 관리 UI 설계 및 퍼블리싱", done: false },
          { text: "셀러포털 상품·요금 통합 등록 API 및 월 렌탈료 산출 로직 연동", done: false },
          { text: "PG·CMS 정기과금 및 상담·주문·구독 이력 디지털존 DB 적재 API 개발", done: false }
        ],
        owner: "씨앤디팩토리 · 제이콥소프트",
        date: "2027.02. 2W"
      },
      {
        step: "[2단계] 4. QA·정식 오픈",
        id: "2-4",
        title: "통합 QA 검증, 운영 교육 및 2단계 정식 오픈",
        tasks: [
          { text: "1회차 카드·2회차 CMS·B2B 심사·전자계약·중도해지/반납 통합 QA", done: false },
          { text: "렌탈 솔루션 관리자 및 물류·바코드 운영 교육 후 2단계 정식 서비스 오픈", done: false }
        ],
        owner: "전체 유관부서 · 제이콥소프트",
        date: "2027.03. 2W"
      }
    ],
    meetingLogs: [
      {
        title: "애플사업부 렌탈 내부 초도협의 (윤석영 프로)",
        date: "2026.11.18.",
        participants: "조효정 프로 (전략기획팀), 윤석영 프로 (애플사업부)",
        summary: [
          "정기결제 위주인 스텝페이 대신 렌탈·구독 전 주기에 특화된 렌탈 솔루션(제이콥소프트) 솔루션 채택 확정 (B2C 앱, AI 쇼츠 등 불필요 기능 제외)",
          "애플사업부 온라인 렌탈을 시작으로 온라인 사업 확장 및 사업부 시너지 창출을 위해 별도 추경 프로젝트로 추진 합의",
          "상품 등록은 디지털존 셀러포털로 일원화(API 연동)하고 프론트는 아이프레임 적용 및 상담·주문 DB 동기화 추진",
          "솔루션 지원 PG 사용(키움페이 CMS 미지원)에 따른 정산 방식 재무팀 협의, B2B 심사 간소화 리스크관리팀 협의, 법무팀 계약 검토 진행 도출"
        ]
      },
      {
        title: "렌탈 솔루션(제이콥소프트) 렌탈 구독 솔루션 리뷰 미팅",
        date: "2026.11.17.",
        participants: "조효정 프로 외 디지털존 팀, 제이콥소프트 대표",
        summary: [
          "견적-심사-전자계약(자체 인증)-3D창고·바코드·시리얼 재고관리-CMS/카드 수납-연체 독촉(사다리 로직)-팝빌 세금계산서까지 이어지는 렌탈 솔루션 전체 파이프라인 리뷰",
          "개인·개인사업자는 NICE 신용조회 API 자동 연동이 가능하나 법인(B2B)은 자동 조회가 불가하여 서류 업로드 후 수동 심사 처리 확인",
          "디지털존 자사몰 디자인 유지를 위한 프론트 커스터마이징 및 상담·주문 DB 동기화 API 제공 가능 여부 확인"
        ]
      },
      {
        title: "스텝페이(Steppay) 렌탈 온라인 론칭 제안 미팅",
        date: "2026.11.10.",
        participants: "디지털존 기획팀, 스텝페이 담당자",
        summary: [
          "1단계 무개발 오픈(기존 견적폼 + 포탈 결제링크) 및 2단계 API 연동(결제일 변경 API, 구독 매니저 등) 제안 검토",
          "B2B 여신 심사, 전자계약, 시리얼 기반 자산·반납 관리 및 세금계산서 발행 기능이 내장되어 있지 않아 렌탈 전문 솔루션인 제이콥소프트로 최종 선회"
        ]
      }
    ]
  },
  "imp-03": {
    meetingLogs: [
      {
        title: "2027 디지털존 개선 과제 우선순위 및 리소스 배분 회의",
        date: "2026.11.13.",
        participants: "팀장, 조효정 프로",
        summary: [
          "적립·사용·취소·소멸 원장 로직 개발 복잡도를 고려해 상반기 내 재무·영업팀과 정책 정의를 완료하고 2027년 8~9월 오픈 목표로 추진 확정"
        ]
      }
    ],
    brand: "DIGITALZONE · 고객 락인 및 리텐션 강화 과제",
    title: "[IMP-03] 디지털존 통합 마일리지 시스템 구축",
    badges: [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1 (하반기 조기 오픈)", "cls": "badge-p1"},
      {"text": "완료목표: 2027 3Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 추진 배경 및 현황",
        items: [
          { bold: "재구매 유도 인센티브 부족:", desc: "기업 고객의 반복 구매 및 프로모션 참여를 이끌어낼 수 있는 플랫폼 자체 리워드 수단 부재" },
          { bold: "정산·회계 복잡도 높은 기능:", desc: "단순 적립을 넘어 주문 취소, 부분 환불, 유효기간 만료, 셀러 정산 분담 등 정교한 원장 관리 필수" }
        ]
      },
      {
        title: "🔄 추진 전략",
        highlight: true,
        items: [
          { bold: "선 정책 확정 후 개발 착수:", desc: "상반기 내 유관부서 협의를 통해 적립·사용·회계 처리 정책을 완결한 뒤 개발 병목 최소화" },
          { bold: "경영진 목표 일정 준수:", desc: "2027년 8~9월 내 서비스 오픈을 목표로 상반기 기획 완료 및 2~3분기 집중 개발 추진" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "구매 실적 및 프로모션 기반 마일리지 적립·사용 체계를 구축하여 기업 회원의 플랫폼 재방문과 반복 구매 활성화" },
      { title: "💰 프로모션 활용성 확대", desc: "신규 가입, 특정 카테고리 구매, 대량 견적 성사 등 다양한 마케팅 이벤트와 연동 가능한 유연한 포인트 지급 구조 확보" },
      { title: "📊 투명한 정산·원장 관리", desc: "적립금 부채 관리 및 주문 취소·환불 시 자동 회수·복원 로직을 구현하여 재무·정산 오차 제로화" }
    ],
    sec3: {
      visualType: "flow",
      visualTitle: "마일리지 적립·사용 및 원장 처리 구조",
      archLeft: { title: "적립 발생 채널", pills: ["상품 구매 확정 적립", "이벤트·프로모션 지급", "관리자 수동 부여"] },
      archCenter: { title: "마일리지 원장 엔진", pills: ["회원별 잔액·유효기간 관리", "선입선출(FIFO) 차감 로직", "주문 취소·환불 자동 복원"] },
      archRight: { title: "사용 및 정산 처리", pills: ["주문 결제 시 포인트 차감", "마이페이지 이력 조회", "월별 정산·회계 리포트"] },
      cards: [
        {
          title: "🛠️ 주요 개발 범위",
          items: [
            { bold: "마일리지 원장 DB 및 API:", desc: "적립, 사용, 소멸, 취소 복원 트랜잭션을 안전하게 처리하는 독립 포인트 원장 구축" },
            { bold: "주문서·마이페이지 UI:", desc: "결제 단계 보유 마일리지 조회·적용 기능 및 회원별 적립·차감 상세 내역 화면 구현" }
          ]
        },
        {
          title: "📋 정책 확정 필요 사항",
          items: [
            { bold: "적립률 및 사용 한도:", desc: "상품군별 적립 기준, 최소 사용 금액, 주문 금액 대비 최대 사용 비율 제한 설정" },
            { bold: "유효기간 및 부채 처리:", desc: "포인트 유효기간 만료 주기 및 만료 전 자동 알림 발송 기준 확정" }
          ]
        }
      ],
      callout: [
        "적립 및 사용 로직의 개발 복잡도가 높으므로 2분기 초까지 정책 정의서를 확정해야 8~9월 오픈 일정 준수 가능"
      ]
    },
    scheduleNotice: "상반기 정책 정의 완료 후 2~3분기 집중 개발을 거쳐 2027년 8~9월 내 오픈을 목표로 합니다",
    milestones: [
      { step: "1. 정책 수립", id: "1-1", title: "마일리지 적립·차감·회계 정책 확정", tasks: [{ text: "상품군별 적립률·사용 한도·유효기간 정책 수립", done: false }, { text: "재무팀·영업팀 정산 및 부채 회계 기준 합의", done: false }], owner: "디지털존 · 재무 · 영업팀", date: "2027.02 ~ 04" },
      { step: "2. 원장·결제 개발", id: "2-1", title: "포인트 원장 DB 및 결제 연동 개발", tasks: [{ text: "적립·차감·소멸·복원 포인트 원장 엔진 구축", done: false }, { text: "주문 결제 차감 및 마이페이지·어드민 UI 개발", done: false }], owner: "씨앤디팩토리", date: "2027.05 ~ 07" },
      { step: "3. QA·오픈", id: "3-1", title: "정산 대사 QA 및 서비스 오픈", tasks: [{ text: "부분 취소·환불·소멸 예외 케이스 테스트", done: false }, { text: "마일리지 서비스 정식 오픈", done: false }], owner: "디지털존 · QA", date: "2027.08 ~ 09" }
    ]
  },
    "imp-04": {
    meetingLogs: [
      {
        title: "스텝페이 Routerkit / Agentkit 솔루션 리뷰 및 PoC 협의",
        date: "2026.11.10.",
        participants: "디지털존 기획팀, 전략기획실, 스텝페이 이광희 대표",
        summary: [
          "300~400개 LLM 모델 스마트 라우팅, 컨텍스트 압축·트래젝토리 기반 토큰 비용 절감(26~40%), 부서별 한도(Quota) 제어 및 DLP 보안 기능 리뷰",
          "12월 15일 스텝페이 정식 출시 이후 테스트 계정을 확보해 렛서(Lesser) 솔루션과 비교 검증 후 화이트라벨링 기반 디지털존 상품화 추진"
        ]
      }
    ],
    brand: "DIGITALZONE · 중장기 확장 전략 세부 과제",
    title: "[IMP-04] AI 최적화 및 통합 AI MSP 구축",
    badges: [
      {"text": "추진구분: 프로젝트", "cls": "badge-budget"},
      {"text": "우선순위: P2 (핵심 전략 과제)", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 기업 고객 페인 포인트",
        items: [
          { bold: "행정·재무 부담 (CFO/구매):", desc: "해외 AI 벤더 직접 결제 시 외화 결제 및 세금계산서 증빙 불가, 부서별 파편화된 구독 관리 및 실시간 미터링 부재로 예산 초과 발생" },
          { bold: "기술·비용 비효율 (CTO/개발):", desc: "단순 질의에도 고가 모델이 일괄 호출되어 API 토큰 비용이 폭증하며, 사내 개인정보(PII) 및 보안 데이터의 외부 유출 우려 상존" }
        ]
      },
      {
        title: "🔄 추진 전략 및 검토 방향",
        highlight: true,
        items: [
          { bold: "솔루션 도입 후 화이트라벨링:", desc: "자체 개발 대신 검증된 외부 솔루션(스텝페이 Routerkit vs 렛서)을 비교 검토 후 화이트라벨링하여 디지털존 자체 상품으로 런칭" },
          { bold: "원스톱 통합 AI MSP 지향:", desc: "단순 API 중개를 넘어 국내 기업 환경에 맞춘 원화 세금계산서 정산, 조직별 권한·한도 제어, AI 비용 최적화 인프라 일괄 제공" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "글로벌 AI 서비스 제휴 기반의 통합 AI MSP 플랫폼을 구축하여 기업 고객에게 구매부터 사용·관리, 비용 절감까지 원스톱 서비스 제공" },
      { title: "📉 토큰 비용 절감", desc: "지능형 프롬프트 라우팅(가성비 모델 자동 배정), 시맨틱 캐싱, 컨텍스트 압축 기술을 적용하여 기존 대비 API 토큰 비용 26~40% 절감" },
      { title: "💰 수익 모델 다각화", desc: "AI 사용료 판매대행 마진 및 SaaS 관리 기능 사용료 수취와 더불어 다수 기업 토큰 볼륨 공동구매(Token Pooling)를 통한 추가 마진 확보" }
    ],
    sec3: {
      visualType: "flow",
      visualTitle: "디지털존 통합 AI MSP 서비스 아키텍처",
      archLeft: { title: "글로벌·로컬 AI 모델", pills: ["OpenAI / Claude / Gemini", "DeepSeek 등 경량 모델", "사내망 온프레미스 LLM"] },
      archCenter: { title: "Digitalzone AI MSP Hub", pills: ["AI Cost Optimizer (스마트 라우팅·캐싱)", "FinOps & DLP 프록시 (미터링·마스킹)", "정산·결제 및 조직별 한도 제어 엔진"] },
      archRight: { title: "기업 고객 제공 가치", pills: ["원화 세금계산서 자동 발행", "부서·개인별 Quota 통제", "실시간 사용량 통합 대시보드"] },
      cards: [
        {
          title: "🛠️ 주요 구축 및 상품화 범위",
          items: [
            { bold: "화이트라벨링 프론트 구축:", desc: "디지털존 브랜드 아이덴티티를 적용한 전용 AI 포털 UI 및 상품 상세·구독 신청 화면 구성" },
            { bold: "구매·정산·행정 엔진 연동:", desc: "국세청 API 연동 원화 세금계산서 자동 발행, 실시간 환율 반영 크레딧 충전, SSO 및 부서별 권한·예산(Quota) 통제 기능 연동" },
            { bold: "AI 최적화 및 보안 프록시:", desc: "업무 난이도별 최적 모델 자동 배정(Auto Routing), 개인정보·카드번호 실시간 마스킹(PII/DLP), ZDR(Zero Data Retention) 보안 정책 지원" }
          ]
        },
        {
          title: "⚖️ 솔루션 검토 현황 (스텝페이 vs 렛서)",
          items: [
            { bold: "스텝페이 (Routerkit / Agentkit):", desc: "300~400개 모델 라우팅, 컨텍스트 압축·트래젝토리 기반 토큰 절감(26~40%), 부서별 한도 제어 및 원화 빌링 내장 / 12월 15일 정식 출시 후 테스트 계정 검증 예정" },
            { bold: "렛서 (Lesser):", desc: "엔터프라이즈 AI 운영 및 관리 솔루션 역량 보유 / 스텝페이 PoC 결과와 기술 성숙도, 화이트라벨링 계약 조건 비교 평가 진행" }
          ]
        }
      ],
      callout: [
        "스텝페이와의 화이트라벨링 계약 조건(수수료율, 커스터마이징 범위) 및 렛서 솔루션과의 최종 비교 우위 확정 필요",
        "디지털존 내 구매 고객의 갱신 데이터 및 사용량 대시보드 노출 범위에 대한 내부 정책 정의 후 씨앤디팩토리 연동 범위 확정 필요"
      ]
    },
    scheduleNotice: "연내 테스트 및 최종 파트너 선정을 완료하고 2027년 1분기 내 디지털존 AI MSP 상품 출시를 목표로 추진합니다",
    milestones: [
      { step: "1. 솔루션 검토·PoC", id: "1-1", title: "스텝페이 Routerkit 및 렛서 비교 검증", tasks: [{ text: "12/15 출시 후 스텝페이 테스트 계정 PoC 검증", done: false }, { text: "렛서 솔루션과 기술 성숙도·화이트라벨링 조건 비교", done: false }], owner: "디지털존 · 전략기획실", date: "2026.12" },
      { step: "2. 파트너 선정·계약", id: "2-1", title: "파트너 확정 및 연동 요건 정의", tasks: [{ text: "최종 파트너 선정 및 화이트라벨링 계약 체결", done: false }, { text: "디지털존 사용량 대시보드·정산 요건 정의", done: false }], owner: "디지털존 · 법무팀", date: "2026.12 말 ~ 2027.01 초" },
      { step: "3. 화이트라벨링·연동 개발", id: "3-1", title: "전용 포털 UI 및 원화 빌링 연동", tasks: [{ text: "디지털존 브랜드 적용 전용 AI 포털 UI 구축", done: false }, { text: "원화 세금계산서·결제·대시보드 연동 개발", done: false }], owner: "파트너사 · 씨앤디팩토리", date: "2027.01 ~ 02" },
      { step: "4. QA·상품 출시", id: "4-1", title: "보안·과금 QA 및 정식 상품 출시", tasks: [{ text: "DLP 개인정보 마스킹 및 토큰 과금 정합성 QA", done: false }, { text: "디지털존 AI MSP 정식 상품 런칭", done: false }], owner: "디지털존 · QA", date: "2027.03" }
    ]
  },
    "imp-05": {
    meetingLogs: [
      {
        title: "2027 디지털존 개선 과제 우선순위 및 리소스 배분 회의",
        date: "2026.11.13.",
        participants: "팀장, 조효정 프로",
        summary: [
          "셀러 포털 내 해외 상품 소싱관 구축 및 잉그램 추천 AI API 콜 연동을 통해 셀러 업종·탐색 이력 기반 맞춤형 상품 추천 구조 합의",
          "2027년 1월부터 잉그램 전담 CTO 팀과 씨앤디팩토리 개발사 간 실무 연동 착수 예정"
        ]
      }
    ],
    brand: "DIGITALZONE · 글로벌 소싱 및 셀러 포털 확장 과제",
    title: "[IMP-05] 잉그램 마이크로 Xvantage 연동",
    badges: [
      {"text": "추진구분: 프로젝트", "cls": "badge-budget"},
      {"text": "우선순위: P2 (핵심 전략 과제)", "cls": "badge-p2"},
      {"text": "완료목표: 2027 4Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 추진 배경 및 현황",
        items: [
          { bold: "셀러 상품 소싱 한계:", desc: "디지털존 입점 셀러가 자체 보유 상품이 없거나 해외 보안·SW 소싱 역량이 부족해 취급 품목 확장에 한계 존재" },
          { bold: "글로벌 카탈로그 연계 필요:", desc: "잉그램 마이크로(Xvantage)가 보유한 방대한 검증 SW·보안 상품을 셀러 포털 내에서 손쉽게 소싱·판매할 수 있는 구조 요구" }
        ]
      },
      {
        title: "🔄 추진 전략",
        highlight: true,
        items: [
          { bold: "셀러 포털 내 전용 소싱관 구축:", desc: "셀러가 상품 등록 시 직접 등록 외에 Xvantage 해외 상품을 검색·선택하여 내 상품으로 즉시 등록하는 루트 제공" },
          { bold: "추천 AI API 활용:", desc: "잉그램 측 추천 AI API를 연동하여 셀러의 업종(사업자 정보)과 탐색 이력 기반 맞춤형 판매 상품 추천" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "디지털존 셀러 포털에 Xvantage 상품 소싱 및 주문 연동을 구현하여 셀러의 취급 상품군과 플랫폼 거래액 대폭 확대" },
      { title: "🤖 AI 기반 상품 큐레이션", desc: "잉그램 추천 AI API 콜 연동을 통해 셀러 업종과 클릭 패턴에 최적화된 해외 보안·솔루션 상품 자동 제안" },
      { title: "🔄 주문·정산 파이프라인 일원화", desc: "단절된 외부 사이트 이동 없이 디지털존 셀러 포털 내에서 상품 등록부터 고객 주문 접수, 정산까지 단일 경험 제공" }
    ],
    sec3: {
      visualType: "flow",
      visualTitle: "셀러 포털 - Xvantage 연동 흐름",
      archLeft: { title: "잉그램 Xvantage", pills: ["글로벌 SW·보안 카탈로그", "업종·행동 기반 추천 AI 엔진", "실시간 주문·발주 수신 API"] },
      archCenter: { title: "디지털존 셀러 포털", pills: ["해외 상품 검색·소싱 화면", "원클릭 상품 등록·코드 매핑", "고객 주문 데이터 자동 전달"] },
      archRight: { title: "판매 및 정산 처리", pills: ["디지털존 프론트 상품 노출", "최종 고객 구매 및 결제", "셀러·디지털존·잉그램 정산"] },
      cards: [
        {
          title: "🛠️ 주요 개발 범위",
          items: [
            { bold: "셀러 소싱 UI 및 상품 등록 연동:", desc: "셀러 포털 내 Xvantage 상품 탐색·필터링 화면 및 장바구니/선택 상품의 디지털존 상품 자동 생성 기능" },
            { bold: "추천 AI 및 주문 웹훅 연동:", desc: "셀러 업종·클릭 데이터 전송 및 추천 결과 수신 API, 주문 발생 시 잉그램 백단 자동 발주 연동" }
          ]
        },
        {
          title: "📋 정책 확정 필요 사항",
          items: [
            { bold: "초기 연동 상품 범위:", desc: "1차 오픈 시 소프트웨어(SW) 단독 출시 여부 및 하드웨어(HW) 포함 범위 최종 결정" },
            { bold: "가격 및 정산 구조:", desc: "공급가 기반 마진 책정 방식 또는 수수료 베이스 정산 모델 확정" }
          ]
        }
      ],
      callout: [
        "계약 체결 및 사업 정책 확정 후 2027년 1월부터 잉그램 전담 CTO 팀과 씨앤디팩토리 개발사 간 실무 연동 착수 예정"
      ]
    },
    scheduleNotice: "연내 계약 및 정책 정의를 마무리하고 2027년 1월 개발 착수, 2분기 초 오픈을 목표로 추진합니다",
    milestones: [
      { step: "1. 계약·정책 확정", id: "1-1", title: "잉그램 계약 및 상품·정산 정책 확정", tasks: [{ text: "잉그램 마이크로 계약 체결", done: false }, { text: "1차 연동 범위(SW/HW) 및 공급가·정산 정책 확정", done: false }], owner: "디지털존 · 사업팀", date: "2026.12" },
      { step: "2. 요건 정의·설계", id: "2-1", title: "소싱 UI 및 추천 AI·주문 API 규격 정의", tasks: [{ text: "셀러 소싱 화면 설계 및 잉그램 CTO 팀 실무 미팅", done: false }, { text: "추천 AI API 및 주문·발주 웹훅 규격 정의", done: false }], owner: "디지털존 · 잉그램", date: "2027.01" },
      { step: "3. 연동 개발·QA", id: "3-1", title: "소싱관 프론트 및 카탈로그·주문 연동 개발", tasks: [{ text: "셀러 포털 소싱 페이지 및 상품 자동 생성 개발", done: false }, { text: "카탈로그 동기화·주문 브릿지 API 개발 및 QA", done: false }], owner: "씨앤디팩토리 · 잉그램", date: "2027.02 ~ 03" },
      { step: "4. 서비스 오픈", id: "4-1", title: "Xvantage 마켓 오픈 및 셀러 온보딩", tasks: [{ text: "셀러 포털 Xvantage 소싱관 정식 오픈", done: false }, { text: "입점 셀러 대상 소싱 기능 안내 및 온보딩", done: false }], owner: "디지털존 · 운영팀", date: "2027.04" }
    ]
  },
    "imp-06": {
    meetingLogs: [
      {
        title: "2027 디지털존 개선 과제 우선순위 및 리소스 배분 회의",
        date: "2026.11.13.",
        participants: "팀장, 조효정 프로",
        summary: [
          "업체 간 1:1 연동 대신 디지털존이 중앙 허브(CDM 데이터 변환·GDR 일정 시간 로그 보관·토큰 과금 엔진) 역할을 하는 Hub & Spoke 아키텍처 확정",
          "1차 MVP는 캐시맵(ERP)·세일즈맵(CRM)·GS 비즈플(HR) 3개사로 우선 착수하며, 상반기 요건 정의 후 하반기 개발 착수 조율"
        ]
      }
    ],
    brand: "DIGITALZONE · 중장기 확장 전략 세부 과제",
    title: "[IMP-06] Biz Solution 연동 플랫폼 구축 (F&T 프로젝트)",
    badges: [
      {"text": "추진구분: 프로젝트", "cls": "badge-budget"},
      {"text": "우선순위: P3 (후순위 조율)", "cls": "badge-p3"},
      {"text": "완료목표: 2027 4Q", "cls": "badge-status"}
    ],
    sec1: [
      {
        title: "📌 고객 페인 포인트 및 구조적 한계",
        items: [
          { bold: "데이터 단절 및 정산 번거로움:", desc: "중소·스타트업 고객이 복수 SaaS(ERP, CRM, HR 등) 도입 시 수동 데이터 입력 및 개별 과금·정산 불편 발생" },
          { bold: "디지털존 주체 솔루션화 필요:", desc: "단순 상품 다운로드 형태가 아닌, 디지털존 내 구매 솔루션들을 중앙에서 연결하는 자체 플랫폼 구축 요구" }
        ]
      },
      {
        title: "🔄 아키텍처 방향 전환",
        highlight: true,
        items: [
          { bold: "기존 (N:N 단방향):", desc: "업체 간 1:1(Point-to-Point) 연동 구조는 복잡도가 높고 벤더 추가 시 확장성 저하" },
          { bold: "변경 (Hub & Spoke):", desc: "디지털존이 중앙 허브(미들웨어)로서 벤더사 데이터를 일괄 수집·변환·재분배하는 구조로 전환" }
        ]
      }
    ],
    sec2: [
      { title: "🎯 핵심 목표", desc: "디지털존 구매 솔루션 간 별도 SI 개발 없는 즉시 데이터 자동 연동 및 API 콜수 기반 통합 빌링·대시보드 환경 제공" },
      { title: "🔗 데이터 자동 연동", desc: "CRM 계약 완료 시 ERP 세금계산서 발행 및 HR 고과 반영 등 솔루션 간 업무 트리거 자동화로 고객 업무 효율 극대화" },
      { title: "💳 통합 빌링·관리", desc: "복수 솔루션 이용료 종량제 과금 및 매월 1회 단일 청구서 발행을 통해 고객사 정산 편의성 획기적 개선" }
    ],
    sec3: {
      visualType: "flow",
      visualTitle: "Hub & Spoke 기반 중앙 연동 아키텍처",
      archLeft: { title: "SW 벤더사 (1차 MVP)", pills: ["캐시맵 (미니 ERP)", "세일즈맵 (CRM)", "GS 비즈플 (그룹웨어/HR)", "*채널톡 (중립 조율) / 그리팅(제외)"] },
      archCenter: { title: "Digitalzone 중앙 허브", pills: ["API 수집·통합 저장 서버 (CDM 매핑)", "데이터 라우팅 엔진 (GDR 임시 보관)", "토큰 과금 엔진 (API 콜수 집계)"] },
      archRight: { title: "고객사 제공 가치", pills: ["고객사 A/B 선택 솔루션 데이터 수신", "Digitalzone Dashboard (사용량 조회)", "월 1회 통합 정산서 발행"] },
      cards: [
        {
          title: "🛠️ 디지털존 플랫폼 구축 범위",
          items: [
            { bold: "CDM (공통 데이터 모델):", desc: "벤더사별로 상이한 필드명·규격을 디지털존 표준 언어로 변환·매핑하는 엔진" },
            { bold: "GDR (보안 및 로그 임시 보관):", desc: "장애 추적 및 세금계산서 취소 등 예외 처리를 위해 일정 시간(몇 시간~며칠) 로그 임시 보관 정책 적용 (ISMS 인증 범위 포함)" },
            { bold: "과금 엔진 및 대시보드:", desc: "API 콜수 집계, 종량제 정산 처리 및 고객사별 연동·사용량 조회 화면 구축" }
          ]
        },
        {
          title: "⚖️ 1차 착수(MVP) 벤더사 선정 기준",
          items: [
            { bold: "우선 연동 3개사:", desc: "데이터 연결성이 높고 UI/UX가 검증된 캐시맵(ERP), 세일즈맵(CRM), GS 비즈플(HR) 우선 착수" },
            { bold: "채널톡 / 그리팅 조율:", desc: "채널톡은 데이터 독점 우려 방지를 위해 중립 위치로 조율하며, 그리팅은 복잡도로 1차 제외" }
          ]
        }
      ],
      callout: [
        "세금계산서 발행 등 민감 업무의 완전 자동 처리 vs 사용자 확인 후 승인(버튼 클릭) 처리 여부 확정 필요",
        "개발 주체 선정 (채널톡 주도 개발 시 타 벤더사 반발 및 상도 이슈 조율, 또는 제3의 외주사 활용 결정 필요)"
      ]
    },
    scheduleNotice: "상반기 핵심 과제 리소스 집중을 위해 상반기 내 벤더사 요건 정의를 완료하고 하반기 본격 개발 착수를 목표로 일정을 조율 중입니다",
    milestones: [
      { step: "1. 요건 정의 (1차)", id: "1-1", title: "1차 3개 벤더사 I/O 데이터 매핑 정의", tasks: [{ text: "캐시맵·세일즈맵·GS비즈플 입출력(I/O) 데이터 항목 취합", done: false }, { text: "공통 데이터 모델(CDM) 표준 매핑 테이블 작성", done: false }], owner: "디지털존 · 3개 벤더사", date: "2027 상반기 내" },
      { step: "2. 주체·정책 확정", id: "2-1", title: "개발 주체 계약 및 데이터·자동화 정책 합의", tasks: [{ text: "미들웨어 개발 주체 확정 및 계약 체결", done: false }, { text: "GDR 로그 보관 주기 및 업무 자동화 승인 범위 합의", done: false }], owner: "디지털존 · 법무팀", date: "2027 상반기 내" },
      { step: "3. 설계·개발", id: "3-1", title: "Hub & Spoke 미들웨어 및 대시보드 개발", tasks: [{ text: "CDM 변환·라우팅·토큰 과금 엔진 미들웨어 개발", done: false }, { text: "디지털존 통합 대시보드 및 월 통합 정산 화면 개발", done: false }], owner: "개발 주관사 · 씨앤디팩토리", date: "2027 하반기 (예정)" },
      { step: "4. QA·인증 점검", id: "4-1", title: "통합 테스트 및 ISMS 보안 점검", tasks: [{ text: "벤더사 간 데이터 송수신 통합 테스트(TC) 수행", done: false }, { text: "개인정보 임시 보관에 따른 ISMS 보안 요건 점검", done: false }], owner: "디지털존 · 보안팀 · QA", date: "2027 하반기 (예정)" },
      { step: "5. 배포", id: "5-1", title: "1차 3개 벤더사 연동 오픈", tasks: [{ text: "1차 3개 벤더사 연동 서비스 정식 배포", done: false }, { text: "API 사용량·정산 모니터링 및 추가 벤더 확대 준비", done: false }], owner: "디지털존", date: "2027 하반기 말" }
    ]
  }
,
  "imp-07": {
  "brand": "DIGITALZONE · ISMS 대응 및 보안 아키텍처 고도화 과제",
  "title": "[IMP-07] 디지털존 어드민·셀러포털 외부망 접속 분리 및 보안 통제 구축",
  "badges": [
    {
      "text": "추진구분: 운영개발",
      "cls": "badge-budget"
    },
    {
      "text": "우선순위: P1 (2027 ISMS 심사 선행 필수)",
      "cls": "badge-p1"
    },
    {
      "text": "완료목표: 2027 1Q",
      "cls": "badge-status"
    }
  ],
  "sec1": [
    {
      "title": "📌 추진 배경 및 현황",
      "items": [
        {
          "bold": "",
          "desc": "이커머스 플랫폼 특성상 주문결제·상품·외부 랜딩·SaaS 연동·고객정보가 유기적으로 연결되어 있어 폐쇄망(VDI) 환경만으로는 일상 운영과 신규 연동 대응에 한계 발생"
        },
        {
          "bold": "",
          "desc": "기존 기간계(SAP 등)는 지정된 단일 서버 간 통신만 수행하나, 디지털존은 관리자 PC에서 다수 외부 쇼핑몰·제휴 채널 URL로 직접 연결되는 이커머스 구조이므로 폐쇄망(VDI) 일괄 통제 적용 불가"
        },
        {
          "bold": "",
          "desc": "사업자 단위 합산 규모 확대 및 2027년 정보보호 인증(ISMS) 심사에 대비해 일반 인터넷망에서도 안전하게 운영할 수 있는 별도의 보안 통제 기준 확립 필요"
        }
      ]
    },
    {
      "title": "🔄 분리 방향 및 유예 원칙",
      "highlight": true,
      "items": [
        {
          "bold": "",
          "desc": "하나의 관리자 화면을 복제해 사내 보안망(VDI)과 일반 인터넷망(외부망) 두 곳으로 분리 운영하며 기존 VDI 환경은 그대로 유지"
        },
        {
          "bold": "",
          "desc": "CISO 협의에 따라 분리 작업 기간 동안 기존 VDI 접속을 차단하지 않음"
        }
      ]
    }
  ],
  "sec2": [
    {
      "title": "🎯 핵심 목표",
      "desc": "2027년 ISMS 심사 전까지 외부망 관리자 서버 분리 및 개인정보 상시 마스킹·접근 통제 체계를 구축해 보안 인증 요건 충족"
    },
    {
      "title": "🛡️ 개인정보 유출 차단",
      "desc": "일반 인터넷망에서는 개인정보를 상시 마스킹 상태로만 노출하고 마스킹 해제·수정·삭제 기능을 원천 차단해 정보 유출 위험 제거"
    },
    {
      "title": "⚡ 일상 업무 편의성 확보",
      "desc": "개인정보를 직접 다루지 않는 일상 운영 업무까지 불필요하게 VDI에서만 처리하지 않도록 개인정보 마스킹을 적용해 일반 인터넷망에서 편리하게 업무 수행"
    }
  ],
  "sec3": {
    "visualType": "network-split",
    "visualTitle": "디지털존 어드민 · 셀러포털 접속 망 분리 구조",
    "networkSplit": {
      "bannerSub": "하나의 관리자 화면을 복제해 사내 보안망(VDI)과 일반 인터넷망(외부망) 두 곳으로 분리 운영",
      "hubTitle": "디지털존 어드민 · 셀러포털",
      "hubDesc": "접속하는 망에 따라 개인정보 마스킹 및 기능 제어 자동 적용",
      "vdi": {
        "title": "사내 보안망(VDI)",
        "badge": "원본 노출",
        "uiStatus": "원본 노출",
        "uiSample": "고객명: 홍길동   |   연락처: 010-1234-5678   |   이메일: hong@company.co.kr",
        "items": [
          {
            "label": "[허용] 1. 개인정보 조회",
            "desc": "고객 이름·연락처·주소가 마스킹 없이 원본 전체 노출"
          },
          {
            "label": "[허용] 2. 개인정보 수정·삭제",
            "desc": "마스킹 해제 및 개인정보 수정, 회원 리뷰·문의 등 데이터 삭제 가능"
          },
          {
            "label": "[허용] 3. 엑셀·PDF 다운로드",
            "desc": "개인정보가 포함된 원본 엑셀·견적서 등 다운로드 및 출력"
          },
          {
            "label": "[전용] 4. 계정 관리 및 증빙 열람",
            "desc": "관리자 계정 생성·권한 설정 및 사업자등록증·통장사본·계약서 등 첨부파일 열람"
          }
        ]
      },
      "ext": {
        "title": "일반 인터넷망(외부망)",
        "badge": "상시 마스킹",
        "uiStatus": "상시 마스킹",
        "uiSample": "고객명: 홍*동   |   연락처: 010-****-5678   |   이메일: ho**@company.co.kr",
        "items": [
          {
            "tagType": "allow",
            "label": "[허용] 1. 개인정보 조회",
            "desc": "고객 이름·연락처·이메일 등이 별표(*)로 상시 마스킹 처리되어 노출"
          },
          {
            "tagType": "block",
            "label": "[차단] 2. 개인정보 해제·수정·삭제",
            "desc": "마스킹 해제 및 마스킹 항목 수정 불가, 회원 리뷰·문의 등 삭제 기능 차단"
          },
          {
            "tagType": "allow",
            "label": "[허용] 3. 마스킹 파일 다운로드",
            "desc": "마스킹이 적용된 상태의 엑셀 다운로드 및 견적서 등 출력 허용"
          },
          {
            "tagType": "discuss",
            "label": "[협의] 4. 증빙 열람",
            "desc": "사업자등록증·통장사본·계약서 등 첨부파일 열람 허용 범위 확정 필요"
          }
        ]
      },
      "reviewNotes": [
        "개인정보를 포함한 메뉴 전수 검토 → 씨앤디팩토리",
        "해당 메뉴별 외부망 허용 범위 및 VDI 전용 제한 기준 확인 → 정보보호팀",
        "외부망 인스턴스에 대한 외부(원격) 접속 허용 방안 검토 → 정보보호팀"
      ]
    },
    "cards": [
      {
        "title": "🛠️ 개발사 작업 범위 (화면 마스킹 및 기능 통제)",
        "items": [
          {
            "bold": "",
            "desc": "접속하는 망에 따라 개인정보 항목을 상시 마스킹 처리하고, 외부망에서는 마스킹 해제와 수정 기능을 차단"
          },
          {
            "bold": "",
            "desc": "외부망에서 엑셀·PDF 다운로드 및 견적서 출력 시 마스킹이 적용된 데이터만 내려받도록 처리"
          },
          {
            "bold": "",
            "desc": "관리자 계정 생성·변경·비밀번호 초기화, 접근권한 설정 및 회원 리뷰·문의 등 삭제 기능은 외부망에서 숨기고 VDI 전용으로 제한"
          }
        ]
      },
      {
        "title": "☁️ 인프라 · 보안 선행 및 병행 과제",
        "items": [
          {
            "bold": "네오텍(CSP) 및 IT기획운영팀 주관으로 외부망용 디지털존 어드민·셀러포털 컨테이너(개발계·운영계) 선행 생성",
            "desc": ""
          },
          {
            "bold": "",
            "desc": "외부망 전용 접속 주소(도메인), 보안 인증서 설정 및 망 구분용 설정값 발급"
          },
          {
            "bold": "",
            "desc": "정보보호팀과 메뉴·기능별 VDI 전용 제한 범위 확정 및 기존 VDI 전용 전제 보안점검 판정 기준 재수립"
          },
          {
            "bold": "",
            "desc": "외부망 인스턴스에 대한 외부(원격) 접속 방안 함께 수립 (기존 VDI는 전략기획팀 한정 VPN 접속 기협의 완료, 신규 외부망 환경에 맞는 외부 접속 기준 추가 검토)"
          }
        ]
      }
    ],
    "callout": [
      "외부망 컨테이너 생성 및 인프라 세팅이 전체 일정의 핵심 선행 조건이므로 선행 착수 필수",
      "신규 분리되는 외부망 인스턴스의 외부(원격) 접속 방안을 정보보호팀과 함께 논의하여 접속 정책 동시 확정",
      "개인정보 포함 메뉴 검토(씨앤디팩토리) 및 메뉴별 허용 범위·증빙 열람 기준 확정(정보보호팀) 완료 필요"
    ]
  },
  "scheduleNotice": "2027년 ISMS 심사 전 완료를 목표로 추진하며, 작업 기간 동안 기존 VDI는 차단하지 않고 인프라 세팅과 개발을 병행",
  "milestones": [
    {
      "step": "1. 기준 확정 · 공수 산정",
      "id": "1-1",
      "title": "망분리 방식 검토 및 메뉴·마스킹 기준·공수 확정",
      "tasks": [
        {
          "text": "분리 방안 검토",
          "done": false,
          "owner": "씨앤디팩토리",
          "assignee": "",
          "date": "2026.12. 1W"
        },
        {
          "text": "시스템별 개인정보 포함 메뉴 검토",
          "done": false,
          "owner": "씨앤디팩토리",
          "assignee": "",
          "date": "2026.12. 1W"
        },
        {
          "text": "개발 공수 산정",
          "done": false,
          "owner": "씨앤디팩토리",
          "assignee": "",
          "date": "2026.12. 1W"
        },
        {
          "text": "외부망 허용 메뉴 vs VDI 전용 메뉴 확정",
          "done": false,
          "owner": "정보보호팀",
          "assignee": "",
          "date": "2026.12. 2W"
        },
        {
          "text": "개인정보 마스킹 규칙 및 마스킹 적용 기준 확정",
          "done": false,
          "owner": "정보보호팀",
          "assignee": "",
          "date": "2026.12. 2W"
        }
      ],
      "owner": "씨앤디팩토리, 정보보호팀",
      "date": "2026.12. 2W"
    },
    {
      "step": "2. 인프라 · 접속정책 세팅",
      "id": "2-1",
      "title": "외부망 컨테이너 생성 및 보안·외부 접속 기준 수립",
      "tasks": [
        {
          "text": "외부망 컨테이너(개발계·운영계) 생성",
          "done": false,
          "owner": "IT기획운영팀, CSP",
          "assignee": "",
          "date": ""
        },
        {
          "text": "외부망 전용 접속 주소(도메인)·보안 인증서 설정 및 망 구분 설정값 발급",
          "done": false,
          "owner": "IT기획운영팀",
          "assignee": "",
          "date": ""
        },
        {
          "text": "기존 VDI 전용 전제 보안점검 판정 기준 재검토 및 외부망 외부 접속 방안 수립",
          "done": false,
          "owner": "정보보호팀",
          "assignee": "",
          "date": ""
        }
      ],
      "owner": "IT기획운영팀, CSP, 정보보호팀",
      "date": ""
    },
    {
      "step": "3. 외부망 분리 개발",
      "id": "3-1",
      "title": "외부망 마스킹 및 접근 통제 개발",
      "tasks": [
        {
          "text": "외부망 개인정보 마스킹 및 메뉴·다운로드 접근 통제 개발 전반",
          "done": false,
          "owner": "씨앤디팩토리",
          "assignee": "",
          "date": ""
        }
      ],
      "owner": "씨앤디팩토리",
      "date": ""
    },
    {
      "step": "4. 점검 · 오픈",
      "id": "4-1",
      "title": "보안 기준 점검 및 외부망 관리자 오픈",
      "tasks": [
        {
          "text": "외부망·VDI 망별 동작 및 차단 기준 검증(QA)",
          "done": false,
          "owner": "씨앤디팩토리, 전략기획팀",
          "assignee": "",
          "date": ""
        },
        {
          "text": "보안 통제 기준 충족 여부 최종 확인",
          "done": false,
          "owner": "정보보호팀",
          "assignee": "",
          "date": ""
        },
        {
          "text": "외부망 관리자·셀러포털 운영 반영 및 오픈",
          "done": false,
          "owner": "IT기획운영팀, 전략기획팀",
          "assignee": "",
          "date": ""
        }
      ],
      "owner": "씨앤디팩토리, 전략기획팀, 정보보호팀, IT기획운영팀",
      "date": ""
    }
  ],
  "meetingLogs": [
    {
      "title": "디지털존 외부망 접속 보안통제 및 컨테이너 분리 협의",
      "date": "2026.11.30.",
      "participants": "CISO, 성한규 팀장, 조효정 프로",
      "summary": [
        "- 기존 VDI 환경은 유지하되 동일 이미지로 외부망(인터넷망)용 관리자·셀러포털 서버(인스턴스)를 복제 분리하기로 합의",
        "- 외부망 인스턴스는 개인정보 상시 마스킹(해제·수정·삭제 불가), 마스킹 적용 엑셀·PDF 다운로드 허용, 계정 관리 및 증빙 열람은 VDI 망 전용으로 제한",
        "- 2027년 2월 ISMS 본심사 인터뷰 전 완료를 목표로 추진하되, 심사 시 추가 보완 지적이 나오더라도 45일(장기 최대 90일) 보완 기간 내 후속 조치 가능 확인",
        "- CISO 협의에 따라 분리 작업 기간 동안 기존 VDI는 차단하지 않기로 유예 확정",
        "- 기존 VDI의 경우 전략기획팀 한정 VPN을 통한 외부 접속이 기협의 되었으며, 신규 외부망 인스턴스의 외부 접속 방안도 정보보호팀과 함께 검토하기로 함"
      ]
    }
  ]
},
  "op-10": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "[프론트] 매출전표/거래명세서 고객 출력 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2026 4Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2026 4Q",
    "status": "대기"
  },
  "bgLines": [
    "고객이 마이페이지에서 직접 증빙서류를 출력할 수 있게 하여 CS 문의 감소"
  ],
  "reqLines": [
    "마이페이지에서 매출전표 및 거래명세서 출력 기능 개발",
    "- 매출전표: 키움페이가 제공하는 파일 그대로 출력",
    "- 거래명세서: 별도 양식 만들어서 주문 데이터 자동 입력"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2026 4Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2026 4Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "[프론트] 매출전표/거래명세서 고객 출력 기능",
      "tasks": [
        {
          "text": "마이페이지에서 매출전표 및 거래명세서 출력 기능 개발",
          "done": false
        },
        {
          "text": "매출전표: 키움페이가 제공하는 파일 그대로 출력",
          "done": false
        },
        {
          "text": "거래명세서: 별도 양식 만들어서 주문 데이터 자동 입력",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2026 4Q"
    }
  ],
  "meetingLogs": []
},
  "op-11": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "[프론트] 주문서 현금영수증 / 세금계산서 영역 고도화",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2026 4Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2026 4Q",
    "status": "대기"
  },
  "bgLines": [
    "일반 회원도 세금계산서 발급을 원하는 경우가 많고, 주문 단계에서 고객이 직접 증빙 종류를 고르게 하려고 함"
  ],
  "reqLines": [
    "1) 세금계산서 발급 대상 전체로 확대",
    "2) 주문 시 증빙 서류(현금영수증/세금계산서) 선택 기능 제공",
    "3) 각 서류별 발급 정보 입력란 제공(주문자 정보 불러오기 포함)"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2026 4Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2026 4Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "[프론트] 주문서 현금영수증 / 세금계산서 영역 고도화",
      "tasks": [
        {
          "text": "1) 세금계산서 발급 대상 전체로 확대",
          "done": false
        },
        {
          "text": "2) 주문 시 증빙 서류(현금영수증/세금계산서) 선택 기능 제공",
          "done": false
        },
        {
          "text": "3) 각 서류별 발급 정보 입력란 제공(주문자 정보 불러오기 포함)",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2026 4Q"
    }
  ],
  "meetingLogs": []
},
  "op-12": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "[프론트/콘솔] 기획전 댓글 작성 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2026 4Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2026 4Q",
    "status": "대기"
  },
  "bgLines": [
    "- 기획전 페이지 내에서 이벤트 참여, 제세공과금 서류 제출 등을 댓글 기능을 통해 처리할 수 있도록 기능 제공",
    "- 현재 네이버 폼이나 이메일을 통해 처리하고 있어, 트래킹과 데이터 수집이 번거로움"
  ],
  "reqLines": [
    "1. 프론트 댓글 기능 제공 (비공개, 파일첨부 가능)",
    "2. 콘솔 기획전 설정 시, 댓글 기능 온오프 가능",
    "3. 작성된 댓글은 후기처럼 콘솔에서 확인 가능"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2026 4Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2026 4Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "[프론트/콘솔] 기획전 댓글 작성 기능",
      "tasks": [
        {
          "text": "1. 프론트 댓글 기능 제공 (비공개, 파일첨부 가능)",
          "done": false
        },
        {
          "text": "2. 콘솔 기획전 설정 시, 댓글 기능 온오프 가능",
          "done": false
        },
        {
          "text": "3. 작성된 댓글은 후기처럼 콘솔에서 확인 가능",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2026 4Q"
    }
  ],
  "meetingLogs": []
},
  "op-21": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "네이버 EP 전송 고도화",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "대",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "네이버 가격비교 리스트에서 타 스토어 대비 우리 상품의 혜택 정보가 부족해 보임"
  ],
  "reqLines": [
    "네이버 EP에 리뷰, CJ ONE 포인트 적립, 오늘출발 등 혜택 정보가 노출되도록 연동"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "네이버 EP 전송 고도화",
      "tasks": [
        {
          "text": "네이버 EP에 리뷰, CJ ONE 포인트 적립, 오늘출발 등 혜택 정보가 노출되도록 연동",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-22": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "간편 가입 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "회원가입 허들을 낮춰 신규 유입을 늘리려고 함"
  ],
  "reqLines": [
    "카카오, 네이버 아이디 연동 간편 가입 기능 개발"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "간편 가입 기능",
      "tasks": [
        {
          "text": "카카오, 네이버 아이디 연동 간편 가입 기능 개발",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-23": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "주문서/견적 방식 개선",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "콘솔 내 주문서 '생성' 기능 필요",
    "- UI는 현재 견적서 생성과 달리, 뷰포인트 안에서 회원정보 / 사용자 정보 / 상품 정보 한번에 설정 가능하도록 구성 필요",
    "- 이전 주문 정보를 불러올 수 있는 기능도 필요",
    "- 주문 생성 시, 결제 대기 상태로 생성되며 고객에게 전송",
    "- 고객에게 전송 시 결제수단을 직접 선택하여 결제"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "주문서/견적 방식 개선",
      "tasks": [
        {
          "text": "콘솔 내 주문서 '생성' 기능 필요",
          "done": false
        },
        {
          "text": "UI는 현재 견적서 생성과 달리, 뷰포인트 안에서 회원정보 / 사용자 정보 / 상품 정보 한번에 설정 가능하도록 구성 필요",
          "done": false
        },
        {
          "text": "이전 주문 정보를 불러올 수 있는 기능도 필요",
          "done": false
        },
        {
          "text": "주문 생성 시, 결제 대기 상태로 생성되며 고객에게 전송",
          "done": false
        },
        {
          "text": "고객에게 전송 시 결제수단을 직접 선택하여 결제",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-24": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "구글 / 다음 / 에누리 / 다나와",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "현재 구글 등은 수동으로 상품을 세팅하고 있어서 운영 공수가 많이 듦"
  ],
  "reqLines": [
    "네이버 EP처럼 구글 등 다른 외부 서비스에도 상품 데이터가 자동 노출되도록 연동"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "구글 / 다음 / 에누리 / 다나와",
      "tasks": [
        {
          "text": "네이버 EP처럼 구글 등 다른 외부 서비스에도 상품 데이터가 자동 노출되도록 연동",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-25": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "[공통] 상품 상세페이지 고도화",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "대",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "- 현재 상단 공지만 가능하며, 등록된 공지가 여러 개일 경우 과거에 등록한 것부터 아래로 나열됨.",
    "- 디지털존 소개, 인증점 등 참고용 정보들은 상단이 아닌 상세페이지 하단으로 넣고 싶음.",
    "- 나열 순서도 직접 조정이 필요함."
  ],
  "reqLines": [],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "[공통] 상품 상세페이지 고도화",
      "tasks": [
        {
          "text": "[공통] 상품 상세페이지 고도화",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-26": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "파격할인 (세일중) 페이지 신설",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "1) 세일 상품 큐레이션 페이지 신설 (GNB 노출)",
    "2) 즉시할인가가 있는 상품 노출",
    "3) 콘솔에서 TOP 4-5개 설정, 정렬 설정 가능"
  ],
  "refLines": [
    "- https://www.compuzone.co.kr/hotsale/hotsale.htm?bannerid=GNBBannerHotsale",
    "- https://shinsegaemall.ssg.com/page/pc/happybuy.ssg",
    "- https://department.ssg.com/page/pc/specialSale.ssg",
    "- https://www.oliveyoung.co.kr/store/main/getSaleList.do?dispCatNo=900000100090001&fltDispCatNo=&prdSort=&pageIdx=1&rowsPerPage=24&searchTypeSort=&t_page=%EC%84%B8%EC%9D%BC&t_click=%ED%95%AB%EC%9D%B8%EA%B8%B0%EC%84%B8%EC%9D%BC&t_1st_category_type="
  ],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "파격할인 (세일중) 페이지 신설",
      "tasks": [
        {
          "text": "1) 세일 상품 큐레이션 페이지 신설 (GNB 노출)",
          "done": false
        },
        {
          "text": "2) 즉시할인가가 있는 상품 노출",
          "done": false
        },
        {
          "text": "3) 콘솔에서 TOP 4-5개 설정, 정렬 설정 가능",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-27": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "ESD 자동발송 페이지 신설",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "1) ESD 상품 큐레이션 페이지 신설 (GNB 노출)",
    "2) ESD 자동발송 지정 상품 노출",
    "3) 콘솔에서 TOP 4-5개 설정, 정렬 설정 가능"
  ],
  "refLines": [
    "- https://www.oliveyoung.co.kr/store/planshop/getPlanShopDetail.do?dispCatNo=500000105230001&type=theme"
  ],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "ESD 자동발송 페이지 신설",
      "tasks": [
        {
          "text": "1) ESD 상품 큐레이션 페이지 신설 (GNB 노출)",
          "done": false
        },
        {
          "text": "2) ESD 자동발송 지정 상품 노출",
          "done": false
        },
        {
          "text": "3) 콘솔에서 TOP 4-5개 설정, 정렬 설정 가능",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-28": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "공급가 제안 상태 추가",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "- 공급가 심사 요청이 들어오면 확인은 하되, 처리(승인 or 반려)를 하지 않고 유지하는 경우가 있음.",
    "- 추후에 '확인만 완료'한 내역에서 공급가 요청 내역을 확인하고 나중에 승인하기 위해 모아보기가 필요."
  ],
  "reqLines": [
    "**셀러포탈은 변경사항 없음**",
    "- 상태 추가: 확인완료(보류)",
    "- 최종 심사상태는 아래와 같음.",
    "• 심사대기: 아직 확인 안함 → 셀러 = 대기",
    "• 확인완료(보류): 공급가 봤는데 일단 보류 → 셀러 = 대기 (아무 변화 없음)",
    "• 심사완료(승인): 공급가 + 대표셀러 변경 → 셀러 = 적용",
    "• 심사완료(반려) : 현재 유지 → 셀러 = 미적용"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "공급가 제안 상태 추가",
      "tasks": [
        {
          "text": "*셀러포탈은 변경사항 없음**",
          "done": false
        },
        {
          "text": "상태 추가: 확인완료(보류)",
          "done": false
        },
        {
          "text": "최종 심사상태는 아래와 같음.",
          "done": false
        },
        {
          "text": "심사대기: 아직 확인 안함 → 셀러 = 대기",
          "done": false
        },
        {
          "text": "확인완료(보류): 공급가 봤는데 일단 보류 → 셀러 = 대기 (아무 변화 없음)",
          "done": false
        },
        {
          "text": "심사완료(승인): 공급가 + 대표셀러 변경 → 셀러 = 적용",
          "done": false
        },
        {
          "text": "심사완료(반려) : 현재 유지 → 셀러 = 미적용",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-29": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "상품 목록 갤러리형 / 리스트형 보기",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "1. 상품 목록에 보기 선택 기능 추가",
    "2. 갤러리형 / 리스트형 선택 가능",
    "- 갤러리형 = 현재 상품 리스트",
    "- 리스트형 = 정보 위주"
  ],
  "refLines": [
    "https://www.compuzone.co.kr/product/productB_new_list.htm?actype=getList&SelectProductNo=&orderlayerx=&orderlayery=&BigDivNo=9&PageCount=60&StartNum=0&PageNum=1&PreOrder=recommand&lvm=L&ps_po=P&DetailBack=&CompareProductNoList=&CompareProductDivNo=&IsProductGroupView=&ScrollPage=3&ProductType=biglist&setPricechk=&OAuthCertChk=0&PageType=ProductListB&SchMinPrice=0&SchMaxPrice=0&sel_mediumdiv=%C1%DF%BA%D0%B7%F9&sel_div=%BC%D2%BA%D0%B7%F9&select_page_cnt=60"
  ],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "상품 목록 갤러리형 / 리스트형 보기",
      "tasks": [
        {
          "text": "1. 상품 목록에 보기 선택 기능 추가",
          "done": false
        },
        {
          "text": "2. 갤러리형 / 리스트형 선택 가능",
          "done": false
        },
        {
          "text": "갤러리형 = 현재 상품 리스트",
          "done": false
        },
        {
          "text": "리스트형 = 정보 위주",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
},
  "op-30": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "검색엔진 최적화",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "검색 엔진 최적화"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "검색엔진 최적화",
      "tasks": [
        {
          "text": "검색 엔진 최적화",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-31": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "키워드 설정 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [
    "키워드 설정 기능 신규 추가",
    "1. 콘솔에서 상품마다 키워드 설정",
    "- 항목 설정해 두고 체크체크 해서 사용 여부 설정 (상품별, 일괄)",
    "- 항목도 우리가 직접 추가/수정/삭제 가능해야 함.",
    "2. 설정한 키워드 활용",
    "- 상세페이지에 요약 정보로 노출",
    "- 상품 리스트(or 검색 결과)에서 키워드 기준으로 필터링 가능"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "키워드 설정 기능",
      "tasks": [
        {
          "text": "키워드 설정 기능 신규 추가",
          "done": false
        },
        {
          "text": "1. 콘솔에서 상품마다 키워드 설정",
          "done": false
        },
        {
          "text": "항목 설정해 두고 체크체크 해서 사용 여부 설정 (상품별, 일괄)",
          "done": false
        },
        {
          "text": "항목도 우리가 직접 추가/수정/삭제 가능해야 함.",
          "done": false
        },
        {
          "text": "2. 설정한 키워드 활용",
          "done": false
        },
        {
          "text": "상세페이지에 요약 정보로 노출",
          "done": false
        },
        {
          "text": "상품 리스트(or 검색 결과)에서 키워드 기준으로 필터링 가능",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-32": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "주문 내역 생성 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [
    "스마트스토어 주문을 별도로 관리하고 있어 콘솔에서 한 번에 관리하고 셀러에게도 공유하려고 함"
  ],
  "reqLines": [
    "스마트스토어 주문내역을 콘솔에 업데이트(업로드)하여 조회·공유하는 기능 개발"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "주문 내역 생성 기능",
      "tasks": [
        {
          "text": "스마트스토어 주문내역을 콘솔에 업데이트(업로드)하여 조회·공유하는 기능 개발",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-33": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "결합상품 (콤비네이션) 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [
    "기존 상품들을 묶어서 세트/프로모션 상품으로 판매 목적"
  ],
  "reqLines": [
    "기존 상품을 결합하여 새로운 상품을 만들 수 있는 기능 필요",
    "- 등록되어 있는 A상품과 B상품을 결합하여 C상품 등록",
    "- C상품의 공급가 / 판매가 / 할인가 세팅 가능해야 함. (할인가는 비율로 나눌지 각각 지정할지 선택 필요)",
    "- C상품 주문 시, A상품과 B상품이 각각 CRM에 별도 주문으로 등록되어야 함. (사업부가 다를 경우)"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "결합상품 (콤비네이션) 기능",
      "tasks": [
        {
          "text": "기존 상품을 결합하여 새로운 상품을 만들 수 있는 기능 필요",
          "done": false
        },
        {
          "text": "등록되어 있는 A상품과 B상품을 결합하여 C상품 등록",
          "done": false
        },
        {
          "text": "C상품의 공급가 / 판매가 / 할인가 세팅 가능해야 함. (할인가는 비율로 나눌지 각각 지정할지 선택 필요)",
          "done": false
        },
        {
          "text": "C상품 주문 시, A상품과 B상품이 각각 CRM에 별도 주문으로 등록되어야 함. (사업부가 다를 경우)",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-34": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "사업부 관리 계정 필요",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [
    "각 사업부가 본인들 취급 상품만 보고 직접 가격이나 상태를 관리할 수 있게 하려고 함"
  ],
  "reqLines": [
    "해당 사업부 취급 상품만 노출되도록 제한하고, 공급가·판매가·상세페이지·판매상태를 직접 세팅할 수 있도록 개발"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "사업부 관리 계정 필요",
      "tasks": [
        {
          "text": "해당 사업부 취급 상품만 노출되도록 제한하고, 공급가·판매가·상세페이지·판매상태를 직접 세팅할 수 있도록 개발",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-35": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "브랜드 통합 기능",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "대",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [
    "휴먼에러로 같은 브랜드가 여러 개 등록됐을 때 하나로 정리할 방법이 필요함 **우선순위 낮음.**"
  ],
  "reqLines": [
    "중복 등록된 브랜드 통합 및 대표 브랜드 지정 기능 개발"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "브랜드 통합 기능",
      "tasks": [
        {
          "text": "중복 등록된 브랜드 통합 및 대표 브랜드 지정 기능 개발",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-36": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "콘솔에서 라이선스 등록",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P2", "cls": "badge-p2"},
      {"text": "완료목표: 2027 2Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2027 2Q",
    "status": "대기"
  },
  "bgLines": [
    "현재 셀러포탈에서만 라이선스 등록이 가능한데 콘솔에서도 처리할 수 있게 하려고 함 **셀러포탈에서 등록은 가능하므로 우선순위는 낮음.**"
  ],
  "reqLines": [
    "콘솔에서도 라이선스 정보 등록 가능하도록 개발 (버튼 위치, 셀러 건 대리 등록 여부, 심사 스킵 여부는 정책 확인 필요)"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 2Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 2Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "콘솔에서 라이선스 등록",
      "tasks": [
        {
          "text": "콘솔에서도 라이선스 정보 등록 가능하도록 개발 (버튼 위치, 셀러 건 대리 등록 여부, 심사 스킵 여부는 정책 확인 필요)",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 2Q"
    }
  ],
  "meetingLogs": []
},
  "op-37": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "와이즈트래커(마케팅솔루션) 도입",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [],
  "reqLines": [],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "세부 화면·기능 요건 재정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2027 1Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "와이즈트래커(마케팅솔루션) 도입",
      "tasks": [
        {
          "text": "와이즈트래커(마케팅솔루션) 도입",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
}
,
  "op-coupon": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "쿠폰 기능 개발",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2026 4Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2026 4Q",
    "status": "대기"
  },
  "bgLines": [
    "프로모션 및 고객 구매 전환 촉진을 위한 할인 쿠폰 체계 도입 필요"
  ],
  "reqLines": [
    "1) 상품별 쿠폰 기능 개발 (1차)",
    "2) 이후 장바구니/배송비 쿠폰 등 단계적 고도화 예정"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2026 4Q (개발사 공수·일정 회신 및 추후 요건 재정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 재정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 및 운영개발/프로젝트 구분 확정",
          "done": false
        },
        {
          "text": "상품별 쿠폰 발급·적용·정산 기준 세부 요건 정의",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2026 4Q"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "쿠폰 기능 개발",
      "tasks": [
        {
          "text": "상품별 쿠폰 기능 개발 (이후 장바구니/배송비 쿠폰 고도화 예정)",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2026 4Q"
    }
  ],
  "meetingLogs": []
}
,
  "op-seller-onboarding": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (요건 재정의 예정)",
  "title": "입점신청 프로세스 개선",
  "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ],
  "excelMeta": {
    "category": "기능 고도화",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "기존: 셀러 입점 시 싸인오케이(SignOK) 전자계약 프로세스 진행 필요",
    "배경: 법무팀으로부터 계약 프로세스 필수 아닌 것으로 검토받음. 전자계약 절차를 제외하고 입점신청 시 이용약관에 동의하는 것으로 진행 가능한 것으로 검토 완료"
  ],
  "reqLines": [
    "1) 셀러 입점 프로세스 내 싸인오케이 전자계약 절차 제외",
    "2) 입점신청 시 이용약관 동의 절차로 대체 및 입점 프로세스 전반 편의성 개선"
  ],
  "refLines": [],
  "scheduleNotice": "착수 27.01 / 희망 완료목표: 2027 1Q (개발사 공수·일정 회신 및 세부 요건 정의 후 확정)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "세부 요건 정의 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "입점신청 약관 동의 UI 및 싸인오케이 연동 제거 범위 정의",
          "done": false
        },
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 확정",
          "done": false
        }
      ],
      "owner": "디지털존 · 법무팀 · 씨앤디팩토리",
      "date": "2027.01"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "입점신청 프로세스 개선",
      "tasks": [
        {
          "text": "전자계약 프로세스 제외 및 이용약관 동의 기반 입점 프로세스 편의성 개선 개발·배포",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027 1Q"
    }
  ],
  "meetingLogs": []
}
,
  "op-blog": {
  "isSimpleExcel": true,
  "brand": "DIGITALZONE · 운영개발 개선 목록 (신규 추가)",
  "title": "디지털존 블로그 페이지 신설",
  "badges": [
    {
      "text": "추진구분: 운영개발",
      "cls": "badge-budget"
    },
    {
      "text": "우선순위: P1",
      "cls": "badge-p1"
    },
    {
      "text": "완료목표: 2027 1Q",
      "cls": "badge-status"
    }
  ],
  "excelMeta": {
    "category": "신규",
    "scale": "중",
    "targetQuarter": "2027 1Q",
    "status": "대기"
  },
  "bgLines": [
    "외부 채널 의존도를 낮추고 디지털존 내 자체 블로그 페이지를 직접 운영하여 검색엔진 최적화(SEO) 및 생성형 AI 검색 최적화(GEO) 기반 오가닉·AI 유입 증대 필요"
  ],
  "reqLines": [
    "1) 디지털존 프론트 내 자체 블로그 목록 및 상세 페이지 신설",
    "2) SEO·GEO 최적화를 위한 메타태그·구조화 데이터·콘텐츠 에디터 관리 기능 구축",
    "3) 2027년 1월 개발 완료 및 오픈 목표"
  ],
  "refLines": [],
  "scheduleNotice": "희망 완료목표: 2027 1Q (2027년 1월 개발 완료 목표)",
  "milestones": [
    {
      "step": "1. 요건 정의·공수 산정",
      "id": "1",
      "title": "블로그 페이지 화면 기획 및 개발사 일정 회신",
      "tasks": [
        {
          "text": "블로그 목록·상세·관리기 에디터 및 SEO/GEO 메타 요건 정의",
          "done": false
        },
        {
          "text": "개발사(씨앤디팩토리) 공수·일정 회신 확정",
          "done": false
        }
      ],
      "owner": "디지털존 · 씨앤디팩토리",
      "date": "2026.12"
    },
    {
      "step": "2. 개발·QA·배포",
      "id": "2",
      "title": "디지털존 블로그 페이지 신설",
      "tasks": [
        {
          "text": "프론트 블로그 페이지 및 콘솔 콘텐츠 관리 개발·배포 (27.01 오픈)",
          "done": false
        }
      ],
      "owner": "씨앤디팩토리 · 디지털존",
      "date": "2027.01"
    }
  ],
  "meetingLogs": []
}
,
  "op-autodesk": {
    "isExternalHtml": true,
    "htmlFile": "autodesk_brandzone_report.html",
    "brand": "DIGITALZONE · 오토데스크 전용 브랜드관 구축 및 운영 계획안",
    "title": "오토데스크 전용관 구축",
    "badges": [
      {"text": "추진구분: 운영개발", "cls": "badge-budget"},
      {"text": "우선순위: P1 (2월 오픈 필수)", "cls": "badge-p1"},
      {"text": "완료목표: 2027 1Q", "cls": "badge-status"}
    ]
  }
};
