# QA Portfolio 공개 근거 노트

이 문서는 외부 검수자가 사이트의 사례 설명과 공개 자료를 연결할 수 있도록 작성한 텍스트 노트입니다. PASS 사용 가이드 PDF 원본은 아래 링크에서 별도로 열람할 수 있습니다.

## Game QA

- 게임 QA 프로세스 문서(PPTX): [Production](https://qa-portfolio-web.vercel.app/work-samples/game-qa-process.pptx) · [GitHub](https://github.com/taerimmmm456-cell/qa-portfolio-web/blob/main/public/work-samples/game-qa-process.pptx). 요구사항 리뷰, BAT, 공유 Skill Module의 영향 범위 확인 및 수정 후 재검증 사례.
- 소프트웨어 QA 협업 프로세스(PDF): [Production](https://qa-portfolio-web.vercel.app/work-samples/software-qa-collaboration-process.pdf) · [GitHub](https://github.com/taerimmmm456-cell/qa-portfolio-web/blob/main/public/work-samples/software-qa-collaboration-process.pdf). 기획·개발·QA 역할과 결함 처리, 재검증 협업 흐름.
- 스쿼드 TC 공개용 사본(XLSX): [Production](https://qa-portfolio-web.vercel.app/work-samples/squad-test-cases-public.xlsx) · [GitHub](https://github.com/taerimmmm456-cell/qa-portfolio-web/blob/main/public/work-samples/squad-test-cases-public.xlsx). `스쿼드 TC` 시트 30행의 미저장 변경, 83행의 빈 편성, 90행의 저장 편성·전투 대기 연동을 사이트에 소개했습니다. 원본의 결과 요약 수식 오류를 복구하고 빌드 식별값을 제외한 사본입니다. 원본 파일은 수정하지 않았습니다.

## PASS TEST Portal · 현재 기능

- [실행 흐름과 확인 기준](https://qa-portfolio-web.vercel.app/work-samples/#source-pass-portal): 결합인증·단독인증·QR 검증, 실행과 결과 확인, QA Monitor 연동을 공개 범위에서 정리했습니다. 내부 화면이나 테스트 기록은 싣지 않았습니다.
- [기존 도구 측정 결과](https://qa-portfolio-web.vercel.app/projects/pass-automation-tool/#result): 80.2%는 포털 전환 전 Selenium 도구 7개 메뉴의 최초·반복 실행 통합 절감률입니다. 메뉴·조건별 10회 평균이며 실제 단말 조작은 제외했습니다. 현재 포털의 절감률로 사용하지 않습니다.

## PASS Automation Tool · 전환 전

근거 자료: [「PASS Automation Tool 사용 가이드」 PDF](https://qa-portfolio-web.vercel.app/work-samples/pass-automation-tool-guide.pdf) ([GitHub](https://github.com/taerimmmm456-cell/qa-portfolio-web/blob/main/public/work-samples/pass-automation-tool-guide.pdf)) 1~2쪽의 반복 입력·환경 선택·실행 흐름. 공개 가이드는 FAQ까지의 5쪽이며, 뒤에 포함됐던 하위 기술 보고서는 제거했습니다. 아래 False Positive 판단과 시간 비교는 기존 Case Study에 정리된 기록으로, 현재 공개 가이드에 해당 상세 기록이 포함된 것은 아닙니다.

1. 메뉴 선택 후 필요한 입력과 환경을 설정하고 실행·결과 확인까지 진행합니다.
2. 이전 테스트의 transaction ID가 메모리에 남으면 새 요청이 실패해도 이전 결과로 성공을 잘못 판정할 위험이 있었습니다.
3. 새 실행 시 관련 상태를 초기화하고, 앞 단계의 통신과 결과 해석이 정상 완료된 경우에만 다음 검증을 허용하도록 변경했습니다.
4. 기존 Case Study의 시간 비교는 Test Page 입력·환경 전환·발송 단계 기준입니다. 수기 입력·환경 전환 약 1분 30초와 원클릭 자동 주입·발송 5초 이내를 비교합니다.

상세 판단 흐름: [PASS Automation Case Study](https://qa-portfolio-web.vercel.app/projects/pass-automation-tool/#validation).

## PASS AI Bot

근거 자료: [「PASS AI Bot 사용 가이드」 PDF](https://qa-portfolio-web.vercel.app/work-samples/pass-ai-bot-guide.pdf) ([GitHub](https://github.com/taerimmmm456-cell/qa-portfolio-web/blob/main/public/work-samples/pass-ai-bot-guide.pdf)) 1~3쪽의 도입 배경, TC 초안 엑셀 출력, 대화 맥락 관리 기능.

1. 기능명, 요구사항 또는 변경 내용을 입력합니다.
2. 사전조건과 단계별 테스트 경로를 포함한 TC 초안을 XLSX로 출력합니다.
3. 새 작업 전 이전 대화의 맥락을 초기화해 작업 간 지침 간섭을 줄입니다.
4. QA는 생성된 TC의 기대 결과와 예외 조건을 실제 요구사항에 대조해 검토합니다.

공개 PDF는 당시 TC 초안·엑셀 출력·작업 맥락 관리 흐름을 보여주는 자료입니다. [PASS AI Bot 상세](https://qa-portfolio-web.vercel.app/projects/pass-ai-bot/#flow)에서 이 기능을 확인할 수 있습니다.

현재 [QA Helper 탐색 흐름](https://qa-portfolio-web.vercel.app/work-samples/#source-qa-helper)은 별도로 정리했습니다. 검색어를 몰라도 단계별 메뉴로 시작할 수 있고, 주제를 아는 경우에는 백과사전 또는 직접 질문으로 찾을 수 있습니다. 로컬 내용만으로 부족할 때 사용자가 AI 추가 답변을 선택합니다. 이 요약은 기능을 설명하는 자료이며, 사용 성과를 측정한 보고서는 아닙니다. 사내용 최신 가이드 원본은 게시하지 않았습니다.
