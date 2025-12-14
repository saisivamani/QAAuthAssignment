# Assumptions – User Authentication & Authorization (JWT)

- The application is available in a test environment with the frontend and backend properly connected and accessible.

- JWT token is generated on successful login and must be included in requests to access protected routes like the Dashboard.

- JWT token has a defined expiration time, and once expired, the user is required to log in again.

- Backend validation is mandatory for all inputs, even if the frontend blocks invalid data.

- Validation rules for fields (name, email, password) strictly follow the requirements mentioned in the assignment.