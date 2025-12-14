# Manual Test Cases – User Authentication & Authorization (JWT)

---

## REGISTRATION TEST CASES

### TC_REG_01
**Title:** Successful user registration with valid details  
**Preconditions:** User is not registered  
**Steps:**  
1. Open Registration page  
2. Enter valid Name, Email, Password, Confirm Password  
3. Click Register  
**Test Data:**  
Name: Sai Kumar  
Email: sai.kumar@test.com  
Password: StrongPass123  
Confirm Password: StrongPass123  
**Expected Result:**  
User is registered successfully, API returns 201 Created  
**Priority:** High  

---

### TC_REG_02
**Title:** Registration with empty Name field  
**Preconditions:** User is not registered  
**Steps:**  
1. Leave Name field empty  
2. Enter valid Email and Password  
3. Click Register  
**Test Data:**  
Name: (empty)  
Email: test@test.com  
Password: StrongPass123  
**Expected Result:**  
Validation error shown, 400 Bad Request  
**Priority:** High  

---

### TC_REG_03
**Title:** Registration with Name less than 5 characters  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter Name with 4 characters  
2. Fill other valid fields  
3. Click Register  
**Test Data:**  
Name: Abcd  
**Expected Result:**  
Validation error displayed  
**Priority:** Medium  

---

### TC_REG_04
**Title:** Registration with Name more than 24 characters  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter Name with 25 characters  
2. Submit form  
**Test Data:**  
Name: AAAAAAAAAAAAAAAAAAAAAAAAA  
**Expected Result:**  
Validation error shown  
**Priority:** Medium  

---

### TC_REG_05
**Title:** Registration with invalid email format  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter invalid email  
2. Submit form  
**Test Data:**  
Email: testmail.com  
**Expected Result:**  
Email validation error  
**Priority:** High  

---

### TC_REG_06
**Title:** Registration with uppercase email  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter email in uppercase  
2. Submit form  
**Test Data:**  
Email: TEST@MAIL.COM  
**Expected Result:**  
Email converted to lowercase and registration succeeds  
**Priority:** Medium  

---

### TC_REG_07
**Title:** Registration with password less than 12 characters  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter password with 11 characters  
2. Submit form  
**Test Data:**  
Password: Pass1234567  
**Expected Result:**  
Password validation error  
**Priority:** High  

---

### TC_REG_08
**Title:** Registration with password missing numbers  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter password with only letters  
2. Submit form  
**Test Data:**  
Password: OnlyLetters  
**Expected Result:**  
Password complexity error  
**Priority:** High  

---

### TC_REG_09
**Title:** Registration with mismatched Confirm Password  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter different values in Password and Confirm Password  
2. Submit form  
**Test Data:**  
Password: StrongPass123  
Confirm Password: StrongPass321  
**Expected Result:**  
Error message displayed  
**Priority:** High  

---

### TC_REG_10
**Title:** Registration with duplicate email  
**Preconditions:** Email already exists in system  
**Steps:**  
1. Register using existing email  
2. Submit form  
**Test Data:**  
Email: existing@test.com  
**Expected Result:**  
409 Conflict error returned  
**Priority:** High  

---

### TC_REG_11
**Title:** Registration with special characters in Name  
**Preconditions:** User is not registered  
**Steps:**  
1. Enter Name with special characters  
2. Submit form  
**Test Data:**  
Name: Sai@123  
**Expected Result:**  
Validation error or sanitization applied  
**Priority:** Medium  

---

### TC_REG_12
**Title:** Rate limiting on registration attempts  
**Preconditions:** Same IP used  
**Steps:**  
1. Attempt registration more than 10 times in an hour  
**Test Data:**  
Attempts: 11  
**Expected Result:**  
429 Too Many Requests  
**Priority:** High  

---

## LOGIN TEST CASES

### TC_LOGIN_01
**Title:** Successful login with valid credentials  
**Preconditions:** User is registered  
**Steps:**  
1. Enter valid Email and Password  
2. Click Login  
**Test Data:**  
Email: sai.kumar@test.com  
Password: StrongPass123  
**Expected Result:**  
JWT token generated and user redirected to Dashboard  
**Priority:** High  

---

### TC_LOGIN_02
**Title:** Login with incorrect password  
**Preconditions:** User is registered  
**Steps:**  
1. Enter valid Email and invalid Password  
2. Click Login  
**Test Data:**  
Password: WrongPass123  
**Expected Result:**  
401 Unauthorized  
**Priority:** High  

---

### TC_LOGIN_03
**Title:** Login with unregistered email  
**Preconditions:** Email not registered  
**Steps:**  
1. Enter unregistered email  
2. Submit login form  
**Test Data:**  
Email: unknown@test.com  
**Expected Result:**  
401 Unauthorized  
**Priority:** High  

---

### TC_LOGIN_04
**Title:** Login with empty fields  
**Preconditions:** None  
**Steps:**  
1. Leave Email and Password empty  
2. Click Login  
**Test Data:**  
Empty values  
**Expected Result:**  
Validation error shown  
**Priority:** Medium  

---

## JWT & DASHBOARD TEST CASES

### TC_AUTH_01
**Title:** Access dashboard with valid JWT token  
**Preconditions:** User logged in  
**Steps:**  
1. Navigate to Dashboard  
**Test Data:**  
Valid JWT  
**Expected Result:**  
Dashboard loads successfully  
**Priority:** High  

---

### TC_AUTH_02
**Title:** Access dashboard without JWT token  
**Preconditions:** User not logged in  
**Steps:**  
1. Directly access Dashboard URL  
**Test Data:**  
No token  
**Expected Result:**  
Redirected to Login page  
**Priority:** High  

---

### TC_AUTH_03
**Title:** Access dashboard with expired JWT  
**Preconditions:** Token expired  
**Steps:**  
1. Open Dashboard using expired token  
**Test Data:**  
Expired JWT  
**Expected Result:**  
Redirect to Login page  
**Priority:** High  

---

### TC_AUTH_04
**Title:** Tampered JWT token usage  
**Preconditions:** User logged in  
**Steps:**  
1. Modify JWT token manually  
2. Access Dashboard  
**Test Data:**  
Invalid JWT  
**Expected Result:**  
Access denied  
**Priority:** High  

---

## CONCURRENCY TEST CASE

### TC_CON_01
**Title:** Two users registering with same email simultaneously  
**Preconditions:** Email not registered  
**Steps:**  
1. Two users submit registration at same time with same email  
**Test Data:**  
Email: concurrent@test.com  
**Expected Result:**  
One registration succeeds, other fails with 409 Conflict  
**Priority:** High  
