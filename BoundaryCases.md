# Boundary Test Cases – User Authentication & Authorization

This document covers boundary value testing for critical input fields and system limits.

---

## 1. Name Length Boundary Cases

| Test Case ID | Input Length | Example Input              | Expected Result       | Status |
|--------------|--------------|----------------------------|-----------------------|--------|
| BND_NAME_01  | 4 characters | Abcd                       |Fail – Validation error| Fail |
| BND_NAME_02  | 5 characters | Abcde                      |Pass – Accepted       | Pass |
| BND_NAME_03  | 24 characters| AAAAAAAAAAAAAAAAAAAAAAAA   |Pass – Accepted       | Pass |
| BND_NAME_04  | 25 characters| AAAAAAAAAAAAAAAAAAAAAAAAA  |Fail – Validation error| Fail |

---

## 2. Password Length Boundary Cases

| Test Case ID | Input Length | Example Input | Expected Result | Status |
|-------------|---------------|---------------|-----------------|--------|
| BND_PASS_01 | 11 characters | Pass1234567   | Fail – Minimum length not met | Fail |
| BND_PASS_02 | 12 characters | Pass12345678  | Pass – Accepted | Pass |

---

## 3. Email Edge Case Scenarios

| Test Case ID | Email Input | Scenario | Expected Result |
|-------------|------------|----------|-----------------|
| BND_EMAIL_01 | TEST@MAIL.COM | Uppercase email | Converted to lowercase |
| BND_EMAIL_02 |  user@mail.com  | Leading/trailing spaces | Spaces trimmed or validation error |
| BND_EMAIL_03 | verylongemailaddress1234567890@testdomainexample.com | Long email | Validation error |
| BND_EMAIL_04 | user@ | Invalid format | Validation error |

---

## 4. Rate Limiting Boundary Cases

| Test Case ID | Number of Attempts | Time Window | Expected Result |
|-------------|------------------|-------------|-----------------|
| BND_RATE_01 | 10 attempts | 1 hour | Allowed |
| BND_RATE_02 | 11 attempts | 1 hour | Blocked – 429 Too Many Requests |

---
