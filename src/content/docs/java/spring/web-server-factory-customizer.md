---
title: WebServerFactoryCustomizer
description: Spring Boot 내장 웹 서버(Tomcat 등)의 설정을 자바 코드로 바꾸는 인터페이스
tags: [Spring Boot, Tomcat, 내장 서버]
created: 2025-09-25
lastUpdated: 2026-11-30
---
### 요약
- Spring Boot에서 제공하는 인터페이스로, 내장 웹 서버(Tomcat)의 속성을 커스터마이즈 할 수 있도록 함

### 주요 특징 및 역할

- **인터페이스 정의**
  - 패키지: `org.springframework.boot.web.server.WebServerFactoryCustomizer`
  - 제네릭 타입 파라미터로 `ConfigurableWebServerFactory`(또는 그 하위 타입)을 받음 (ex. TomcatServletWebServerFactory)
- **내장 서버 설정**
  - 포트, 컨텍스트 경로, SSL 설정, 오류 페이지, 세션 타임아웃 등 내장 서버의 속성 커스터마이징 가능
  - 보통 `@Component`, `@Configuration`로 등록하며, 설정 파일(yaml/properties) 대신 자바 코드로 서버 설정을 바꿀 수 있게 함
  - Spring Boot가 내장 웹 서버를 생성할 때, `WebServerFactoryCustomizer`로 등록된 빈(Bean)들의 `customize()` 메서드를 자동으로 호출함
  
### 예시

```java
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.boot.web.server.ConfigurableWebServerFactory;
import org.springframework.stereotype.Component;

@Component
public class CustomContainer implements WebServerFactoryCustomizer<ConfigurableWebServerFactory> {
    @Override
    public void customize(ConfigurableWebServerFactory factory) {
        factory.setPort(8082); // 포트 변경
        factory.setContextPath("/api"); // 컨텍스트 경로 변경
    }
}
```

### 핵심 질문

답을 먼저 말해 본 뒤 펼쳐서 확인한다.

<details>
<summary>Spring Boot에서 내장 서버 설정을 바꾸는 방법에는 무엇이 있나요?</summary>

`application.yml`의 `server.*` 속성으로 바꾸는 방법과, `WebServerFactoryCustomizer` 빈을 등록해 자바 코드로 바꾸는 방법이 있다. 일반적인 설정(포트, 컨텍스트 경로, 타임아웃 등)은 속성 파일로 충분하다. 속성으로 지원하지 않는 설정(커넥터 추가 등)이나 조건에 따라 값을 계산해야 할 때 Customizer를 쓴다.
</details>

<details>
<summary>속성 파일 설정과 Customizer 설정이 겹치면 어느 쪽이 적용되나요?</summary>

`server.*` 속성도 Spring Boot 내부의 Customizer(`ServletWebServerFactoryCustomizer` 등)가 적용한다. 직접 만든 Customizer에 순서(`@Order`)를 따로 지정하지 않으면 내부 Customizer보다 나중에 실행되므로, 직접 만든 Customizer의 값이 최종 적용된다.
</details>

<details>
<summary>외부 WAS에 배포하는 방식과 비교해 내장 서버의 장점은 무엇인가요?</summary>

애플리케이션과 서버가 하나의 실행 가능한 jar에 들어 있어 `java -jar`로 바로 실행할 수 있다. 서버 버전과 설정을 코드와 함께 관리하므로 환경마다 WAS를 따로 설치·설정할 필요가 없고, 컨테이너 이미지로 만들기도 쉽다.
</details>
