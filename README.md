## Cara Menjalankan Sistem

### 1. Masuk ke Folder Project

```bash
cd TugasPertemuan12SE
```

---

### 2. Jalankan Docker Compose

```bash
docker compose up --build
```

terkadang user-service tidak connect database maka dapat di restart user-service di docker

```bash
docker compose restart user-service
```

---

### 3. Membuat Table Users

Buka terminal baru lalu masuk ke MySQL container:

```bash
docker exec -it mysql-container mysql -u root -p
```

Password:
root


Pilih database:

```sql
USE microservice_db;
```

Buat table users:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255)
);
```

---

## Base URL

```plaintext
http://localhost:3000
```

---

# Endpoint API

## 1. Get All Users

### Endpoint

```http
GET /users
```

### Example

```plaintext
http://localhost:3000/users
```

---

## 2. Create User

### Endpoint

```http
POST /users
```

### Example

```plaintext
http://localhost:3000/users
```

### Body JSON

```json
{
  "name": "Fachri"
}
```

---

## 3. Update User

### Endpoint

```http
PUT /users/:id
```

### Example

```plaintext
http://localhost:3000/users/1
```

### Body JSON

```json
{
  "name": "Updated User"
}
```

---

## 4. Delete User

### Endpoint

```http
DELETE /users/:id
```

### Example

```plaintext
http://localhost:3000/users/1
```

---

## Menghentikan Sistem

```bash
docker compose down
```