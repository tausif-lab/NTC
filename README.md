# 📚 Question Bank Management & Approval System

A **client-based question bank and workflow management system** built for coaching institutes to streamline **question creation, approval, and paper generation** with **AI-powered suggestions and optimized search**.

The system supports **admins, faculty, and reviewers**, reducing manual coordination and improving workflow efficiency through structured approval pipelines and automation.

---

## 🏗️ System Architecture & Design

### 🔹 High-Level Architecture
```mermaid
flowchart TD

A[Client Layer - Next.js Frontend] --> B[API Layer - Express.js Backend]

B --> C[Authentication Service - JWT]
B --> D[Question Service - Creation & Approval Workflow]
B --> E[AI Suggestion Engine - Embeddings]

C --> F[MongoDB Database]
D --> F
E --> F

F --> G[Indexing Layer - Optimized Search]

G --> B

B --> H[Paper Preview Engine]

H --> A
```

### 🔹 User Flow
```mermaid
flowchart TD

A[User Login / Signup] --> B[JWT Authentication]

B --> C{User Role}


C -->|Faculty| E[Create Questions]
C -->|Admin| F[Approve / Reject Questions]

E --> G[Store Questions in MongoDB]

G --> H["AI Suggestion Engine (Embeddings)"]
H --> E

F --> I[Approval Workflow System]

I --> J[Approved Questions Stored]

J --> K[Search with Indexing]

K --> L[Generate Question Paper]

L --> M[Real-Time Preview]

M --> N[Final Output to User]
```

## 🚀 Key Features

### 👨‍🏫 Faculty
- Create and manage questions
- Get AI-based suggestions while typing
- Preview final question paper in real-time

### 🧑‍⚖️ Reviewers
- Approve or reject questions
- Ensure quality and validation of content
- Monitor workflow and approvals
- Maintain centralized question bank


---

## 🔐 Security Features

- JWT-based authentication
- Role-Based Access Control (RBAC)
- Secure API validation and access handling

---

## 🛠️ Tech Stack

| Layer      | Technologies                          |
|------------|--------------------------------------|
| Frontend   | Next.js, Tailwind CSS               |
| Backend    | Next.js                 |
| Database   | MongoDB (with Indexing)             |
| AI         | Embeddings for similarity-based suggestions |

---

## 🧩 Core Modules

| Module                  | Description                                      |
|-------------------------|--------------------------------------------------|
| User Management         | Role-based access (Admin, Faculty, Reviewer)     |
| Question Engine         | Question creation and storage                    |
| Approval Workflow       | Multi-stage validation system                    |
| AI Suggestion Engine    | Smart recommendations using embeddings           |
| Search System           | Fast retrieval using MongoDB indexing            |
| Paper Generator         | Real-time question paper preview                 |

---

## 💼 Client Use Case

Developed for a **coaching institute** to replace manual question handling with a structured digital workflow.

The system improved internal efficiency by:
- Faster approval cycles
- Better question organization
- Intelligent search capabilities

---

## 📈 Future Improvements

- Semantic search using advanced vector databases
- Role-based analytics dashboards
- Cloud deployment with scalability (AWS/GCP)
- Real-time collaboration for question editing


