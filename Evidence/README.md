# Evidence – Dummy Application & Automation Execution

Since the actual React application and backend were not provided as part of the assignment,
a dummy React application was created to simulate the authentication flow.

## Dummy Application Details
- Frontend: React (basic UI)
- Pages implemented:
  - Login
  - Register
  - Dashboard (protected route)
- Authentication was simulated using a fake JWT token stored in localStorage.

## Automation Execution
- Playwright was used to automate authentication scenarios against the dummy application.
- The following scenarios were executed successfully:
  1. Successful user registration
  2. Registration with duplicate email
  3. Successful login with valid credentials
  4. Login with invalid password
  5. Accessing dashboard without login (redirect behavior)

## Purpose
The dummy application was created only to validate and demonstrate the automation approach,
test flow, and QA understanding of authentication and authorization concepts.