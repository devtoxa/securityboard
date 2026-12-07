# github
- https://github.com/devtoxa/SecurityBoard

## SecurityBlog
Spring Boot + Next.js로 만든 JWT 인증 게시판입니다. 회원가입·로그인, 게시글 CRUD,
페이지네이션을 구현했습니다.

#### overview
- 프론트엔드 Next.js 16.5.0 / React 19.3.1 / Zustand 5 (NEXT/)
- 백엔드	Spring Boot 4.2.0 / Java 25 / Spring Security + JWT / MySQL (API_SERVER/)

#### 주요 기능
- JWT 기반 회원가입 / 로그인 (Stateless)
- 게시글 목록·상세·작성·수정·삭제
- 본인 글만 수정·삭제 가능
- 페이지당 5개씩 페이지네이션
- Zustand로 인증·게시글 상태 관리

#### API
| Method | Endpoint | 인증 | 설명 |
|:---:|---|:---:|---|
| `POST` | `/api/public/signup` | - | 회원가입 |
| `POST` | `/api/public/login` | - | 로그인 후 JWT 반환 |
| `GET` | `/api/public/posts?page=0&size=5` | - | 게시글 목록 (페이지당 5개) |
| `GET` | `/api/public/posts/{id}` | - | 게시글 상세 |
| `GET` | `/api/user/me` | JWT | 내 정보 |
| `POST` | `/api/user/posts` | JWT | 게시글 작성 |
| `POST` | `/api/user/logout` |  | 로그아웃 |
| `PUT` | `/api/user/posts/{id}` | JWT | 게시글 수정 (본인 글만) |
| `DELETE` | `/api/user/posts/{id}` | JWT | 게시글 삭제 (본인 글만) |

- 인증 `-`: 누구나 호출 가능
- 인증 `JWT`: `Authorization: Bearer <token>` 헤더 필요


<hr>
- 2026-12-07 14:40 | 프로젝트 시작: Spring Boot와 Next.js로 최소 코드 블로그 만들기 설계 <br>
- 2026-12-07 14:48 | 로그인 기능 만들기: 회원가입, 로그인, JWT 토큰 인증 구현 <br>
- 2026-12-07 14:55 | 백엔드 코드 정리: 역할별 파일 분리(Controller-Service-Repository) 및 내 글만 수정·삭제 권한 체크 <br>
- 2026-12-07 15:02 | 글쓰기·조회·수정·삭제 API: 데이터베이스 연동 및 기본 게시판 기능 완성 <br>
- 2026-12-07 15:10 | 글 수정 오류 고치기: JPA 자동 변경 감지 원리 이해 및 수정 기능(update) 완성 <br>
- 2026-12-07 15:18 | 새 글 만들기 vs 기존 글 고치기: @Builder(새로 만들 때)와 일반 메서드(고칠 때) 차이 이해 <br>
- 2026-12-07 15:25 | 화면(Next.js) 만들기: Zustand로 데이터 관리하고 로그인·글쓰기 화면 연결 <br>
- 2026-12-07 15:40 | 입력창 2개 뜨는 문제 해결: 글쓰기창과 수정창을 하나로 합쳐 깔끔하게 전환 <br>
- 2026-12-07 15:46 | 안내 메시지 나누기: "작성됨", "수정됨", "삭제됨" 알림창을 상황에 맞게 구분 <br>
- 2026-12-07 15:54 | 원본 보면서 글 수정하기: 수정 중일 때 기존 글 화면을 반투명하게 남겨두는 기능 추가 <br>
- 2026-12-07 16:02 | CSS 없이 화면 꾸미기: HTML 기본 테두리 태그(fieldset)만으로 화면 깔끔하게 정리 <br>
- 2026-12-07 16:15 | 백엔드 페이지 나누기: 글 목록을 한 번에 5개씩 끊어서 불러오는 Pageable 기능 구현 <br>
- 2026-12-07 16:28 | 화면 페이지 버튼 완성: 이전, 다음, 1·2·3 페이지 이동 버튼 연결 완료 <br>
- 2026-12-07 17:15 | 로그아웃 테스트 완료 <br>