Feature: Todo API
  Todo 항목을 관리하는 REST API

  Scenario: 새로운 Todo 생성
    Given Todo API 서버가 실행 중이다
    When "우유 사기" 제목으로 Todo를 생성한다
    Then 응답 상태 코드는 201이다
    And 응답 본문에 "우유 사기" 제목이 포함되어 있다
    And 응답 본문의 completed 값은 false이다

  Scenario: 빈 제목으로 Todo 생성 실패
    Given Todo API 서버가 실행 중이다
    When 빈 제목으로 Todo를 생성한다
    Then 응답 상태 코드는 400이다

  Scenario: 모든 Todo 목록 조회
    Given Todo API 서버가 실행 중이다
    And "첫 번째 할 일" 제목의 Todo가 존재한다
    And "두 번째 할 일" 제목의 Todo가 존재한다
    When 모든 Todo를 조회한다
    Then 응답 상태 코드는 200이다
    And 응답 본문에 2개의 Todo가 포함되어 있다

  Scenario: 특정 Todo 조회
    Given Todo API 서버가 실행 중이다
    And "테스트 할 일" 제목의 Todo가 존재한다
    When 해당 Todo를 ID로 조회한다
    Then 응답 상태 코드는 200이다
    And 응답 본문에 "테스트 할 일" 제목이 포함되어 있다

  Scenario: 존재하지 않는 Todo 조회
    Given Todo API 서버가 실행 중이다
    When 존재하지 않는 ID로 Todo를 조회한다
    Then 응답 상태 코드는 404이다

  Scenario: Todo 완료 상태로 변경
    Given Todo API 서버가 실행 중이다
    And "완료할 할 일" 제목의 Todo가 존재한다
    When 해당 Todo를 완료 상태로 변경한다
    Then 응답 상태 코드는 200이다
    And 응답 본문의 completed 값은 true이다

  Scenario: Todo 제목 수정
    Given Todo API 서버가 실행 중이다
    And "원래 제목" 제목의 Todo가 존재한다
    When 해당 Todo의 제목을 "수정된 제목"으로 변경한다
    Then 응답 상태 코드는 200이다
    And 응답 본문에 "수정된 제목" 제목이 포함되어 있다

  Scenario: Todo 삭제
    Given Todo API 서버가 실행 중이다
    And "삭제할 할 일" 제목의 Todo가 존재한다
    When 해당 Todo를 삭제한다
    Then 응답 상태 코드는 204이다
    And 모든 Todo를 조회하면 0개의 Todo가 반환된다

  Scenario: 존재하지 않는 Todo 삭제
    Given Todo API 서버가 실행 중이다
    When 존재하지 않는 ID로 Todo를 삭제한다
    Then 응답 상태 코드는 404이다
