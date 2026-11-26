# DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING
## <NAME OF INSTITUTE / UNIVERSITY, CITY>

# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
### Project Title: Retail Inventory Management System (P_022)
**Standard Academic Compliance: IEEE Std 830-1998**

---

| SUBMITTED BY: | UNDER THE GUIDANCE OF: |
| :--- | :--- |
| **1. Tarun Kumar Gangwar (Roll No: 2400320101177)** | **Prof. / Dr. <Supervisor Name>** |
| Degree: Bachelor of Technology (B.Tech) | <Designation / Title> |
| Department of Computer Science & Engineering | Department of Computer Science & Engg. |
| Academic Year: 2026 - 2027 | Status: 3rd Year Project Specification |
| | Date of Submission: 30-Sep-2026 |

---

### Document Revision & Approval History

| Version | Date | Description / Major Changes | Prepared By | Reviewed By |
| :--- | :--- | :--- | :--- | :--- |
| 0.1 | 15-Sep-2026 | Initial Draft & Scope Definition | Tarun Kumar Gangwar | Project Guide |
| 1.0 | 30-Sep-2026 | Final 3rd Year Mid-Term SRS Baseline | Tarun Kumar Gangwar | HOD / Committee |

> **Guidance Note:** This Software Requirements Specification document conforms to the IEEE 830-1998 standard recommended practice. All sections are strictly designed for 3rd-year university lab evaluation, project reviews, and system design baselines.

---

## 1. Introduction

### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) document is to provide a complete, clear, and unambiguous definition of the functionality, external interfaces, performance targets, and constraints of the proposed system: **'Retail Inventory Management System'**. This specification serves as a binding reference agreement between student developers, project evaluators, academic supervisors, and prospective end users during the 3rd-year engineering curriculum.

### 1.2 Scope of the System
The proposed application is designed to solve **manual stock discrepancies, unmonitored multi-warehouse inventory levels, stockouts, delayed inter-branch transfers, and lack of real-time auditability in retail chains** by delivering an end-to-end automated platform. Key boundary guidelines include:
* **In-Scope Capabilities:** Centralized multi-warehouse stock tracking, user authentication and Role-Based Access Control (RBAC: Admin, Manager, Staff), product SKU and dynamic category cataloging, automated stock-in/stock-out transactions, atomic multi-warehouse inventory transfers with ACID rollback guarantees, automated low-stock detection, and an analytical KPI & Chart.js visual dashboard.
* **Out-of-Scope Boundaries:** Hardware barcode scanner device fabrication (standard camera/keyboard-wedge software scanning supported), direct ERP integrations with legacy SAP/Oracle systems, and commercial credit card payment gateways (mock internal billing sandbox mode utilized).
* **Expected Benefits:** Reduction of operational turnaround time by 60%, improved audit accuracy, elimination of redundant manual logging, prevention of dead stock/stockouts, and immediate accessibility across devices via web-based responsive architecture.

### 1.3 Definitions, Acronyms, and Abbreviations

| Category | Term / Acronym | Definition / Standard Context |
| :--- | :--- | :--- |
| Standard | SRS | Software Requirements Specification (IEEE Std 830-1998 format). |
| Architecture | API | Application Programming Interface for data interchange via JSON/HTTPS. |
| Security | JWT / RBAC | JSON Web Token for stateless authorization; Role-Based Access Control (Admin, Manager, Staff). |
| Database | CRUD | Create, Read, Update, Delete basic data manipulation operations via JPA/Hibernate. |
| Network | REST | Representational State Transfer stateless software architectural style. |
| Project Specific | SKU | Stock Keeping Unit — unique alphanumeric product identification code. |
| Project Specific | Stock In / Out | Inward procurement receiving vs. outward sales dispatch operations. |
| Project Specific | Inter-Warehouse Transfer | Atomic transaction shifting inventory quantity from Source to Destination warehouse. |
| Project Specific | Threshold Limit | Minimum safety stock count triggering automated low-stock warnings. |

### 1.4 References
1. **IEEE Std 830-1998:** IEEE Recommended Practice for Software Requirements Specifications.
2. **Software Engineering (10th Edition):** Ian Sommerville, Pearson Education.
3. **Spring Boot 3.x Official Documentation:** VMware Tanzu / Pivotal Software.
4. **React 18 & Vite Documentation:** Meta Open Source & Vite Community.
5. **MySQL 8.0 Reference Manual:** Oracle Corporation.
6. **RFC 7519:** JSON Web Token (JWT) Standard, Internet Engineering Task Force (IETF).

### 1.5 Document Overview
The remainder of this SRS is partitioned into structural sections: Section 2 outlines the product perspective, target user personas, operational context, and design constraints. Section 3 itemizes detailed functional requirements organized into logical software modules. Section 4 specifies external interfaces (UI, Hardware, Software, Network). Section 5 defines non-functional attributes (Performance, Reliability, Security). Finally, Section 6 provides standard academic modeling diagrams.

---

## 2. Overall Description

### 2.1 Product Perspective
The project is structured as a self-contained multi-tier system (comprising a presentation layer built with React 18 and Bootstrap/Lucide icons, a business logic layer powered by Spring Boot 3 REST APIs, and a persistent MySQL relational database backend). It interfaces with external services and clients strictly through secure, authenticated RESTful endpoints.

```
+-----------------------------------------------------------------------------------+
|                            SYSTEM CONTEXT DIAGRAM (DFD LEVEL 0)                  |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|    +------------------+         HTTP/REST (JSON)        +--------------------+    |
|    |   Admin User     | <=============================> |                    |    |
|    +------------------+                                 |                    |    |
|                                                         |  RETAIL INVENTORY  |    |
|    +------------------+         JWT Authenticated       |     MANAGEMENT     |    |
|    | Warehouse Manager| <=============================> |       SYSTEM       |    |
|    +------------------+             Requests            |      (P_022)       |    |
|                                                         |                    |    |
|    +------------------+                                 |                    |    |
|    | Inventory Staff  | <=============================> |                    |    |
|    +------------------+                                 +---------+----------+    |
|                                                                   |               |
|                                                       JPA/HikariCP| JDBC (3306)   |
|                                                                   v               |
|                                                         +--------------------+    |
|                                                         |  MySQL 8.0 Database|    |
|                                                         | retail_inventory_db|    |
|                                                         +--------------------+    |
+-----------------------------------------------------------------------------------+
```

### 2.2 User Classes and Characteristics
The target software accommodates distinct user personas with varying access hierarchies:

| User Role / Persona | Technical Proficiency | Core Responsibilities & Rights |
| :--- | :--- | :--- |
| System Administrator | High (System & Security Admin) | Complete access: user and role management, warehouse creation/editing/deletion, master category setup, product catalog CRUD, global audit trail inspection, and system metrics oversight. |
| Warehouse Manager | Intermediate (Operations Supervisor) | Product catalog modifications, stock replenishment approval, inter-warehouse transfer authoring, low-stock threshold monitoring, and analytical report viewing. |
| Inventory Staff | Basic (Clerical / Floor Operator) | Routine stock-in entry, stock-out dispatches, reading product catalog and warehouse inventories, executing guided stock transfers. |

### 2.3 Operating Environment
The application operates within the following software and hardware environments:
* **Client Requirements:** Modern web browser (Google Chrome >= v110, Mozilla Firefox >= v108, Edge, Safari); minimum display resolution 1366x768 for desktop, responsive view down to 360x640 for tablet and mobile viewports.
* **Server Runtime Environment:** Operating System: Windows 10/11 or Linux (Ubuntu 22.04 LTS / Debian 12); Java Development Kit (JDK 17 LTS / JDK 21 LTS); Spring Boot 3.2.5 runtime with embedded Apache Tomcat 10.1.
* **Database Storage Tier:** MySQL 8.0 Community / Enterprise Server with HikariCP connection pooling, UTF-8 collation, and InnoDB storage engine for ACID compliance.

### 2.4 Design and Implementation Constraints
* **Academic Budget Constraint:** Developed using 100% open-source software, free developer-tier runtime stacks, and local or containerized deployment without proprietary licensing costs.
* **Security Compliance:** Passwords stored exclusively as salted hashes using Spring Security `BCryptPasswordEncoder`; stateless session verification using signed HMAC-SHA256 JWT tokens; token expiration enforcement.
* **Modularity Standards:** Strict layered architectural pattern (Controller → Service Interface → Service Implementation → Spring Data JPA Repository → Relational Entity) to ensure complete separation of concerns and testability.
* **Transactional Integrity:** All multi-step inventory adjustments (Stock In, Stock Out, Transfer) enforced under Spring `@Transactional` to guarantee complete commit or automatic rollback upon failure.

### 2.5 Assumptions and Dependencies
* **Assumptions:** Users have continuous LAN or Internet connectivity with minimal bandwidth of 2 Mbps; client system clocks are synchronized via NTP; warehouse staff possess basic browser navigation literacy.
* **Dependencies:** Continuous availability of local/cloud MySQL service instance; browser execution support for ECMAScript 6+ and HTML5 local storage.

---

## 3. System Features and Functional Requirements

Requirements are categorized by functional subsystem modules with unique requirement identifiers (FR-x.x):

### 3.1 Module 1: Authentication and Access Governance

| Req ID | Feature Description | Input / Validation Rule | Priority |
| :--- | :--- | :--- | :--- |
| FR-1.1 | User Registration & Role Seeding | Username, email, raw password (>=6 chars), role assignment (ADMIN, MANAGER, STAFF). | High |
| FR-1.2 | Secure Credential Login | Username/Email + plain password; verified against stored BCrypt hash via Spring Security. | High |
| FR-1.3 | Stateless JWT Token Generation | Generates HMAC-SHA256 signed bearer token with user claims; validated on all protected endpoints. | High |
| FR-1.4 | Role-Based Access Control (RBAC) | Intercepts HTTP requests; allows public static/auth routes, restricts admin actions (warehouse editing, product deletions) to ADMIN/MANAGER. | High |

### 3.2 Module 2: Core Processing & Business Operations

| Req ID | Feature Description | Input / Validation Rule | Priority |
| :--- | :--- | :--- | :--- |
| FR-2.1 | Product & Category Catalog Management | Create, edit, list, and delete products (Name, SKU, Price, Description, Category ID) with unique SKU validation and dynamic category bindings. | High |
| FR-2.2 | Multi-Warehouse Management | Add, update, view, and delete warehouse nodes (Name, Code, City, State, Manager, Status); includes modal-based in-place editing. | High |
| FR-2.3 | Stock Inward Movement (Stock In) | Product ID, Warehouse ID, Quantity (>0), Remarks; increments warehouse inventory count and logs transaction record. | High |
| FR-2.4 | Stock Outward Dispatch (Stock Out) | Product ID, Warehouse ID, Quantity (>0), Remarks; checks availability, prevents negative inventory, decrements count, and logs audit record. | High |
| FR-2.5 | Atomic Inter-Warehouse Stock Transfer | Source Warehouse, Destination Warehouse, Product ID, Transfer Quantity (>0); executed atomically in single transaction. | High |
| FR-2.6 | Low-Stock Threshold Notification | Queries inventories where quantity <= threshold; raises visible warning flags on dashboard and low-stock reports. | Medium |

### 3.3 Module 3: Reporting, Visualization & Administrative Control

| Req ID | Feature Description | Input / Validation Rule | Priority |
| :--- | :--- | :--- | :--- |
| FR-3.1 | Real-Time KPI Analytical Dashboard | Aggregates Total Products, Total Warehouses, Total Inventory Units, and Critical Low-Stock counts in KPI gradient cards. | High |
| FR-3.2 | Graphical Stock Distribution Charts | Renders Chart.js visual charts: Bar chart (warehouse-wise volume distribution) and Pie chart (healthy vs. low-stock ratio). | Medium |
| FR-3.3 | Immutable Stock Movement Audit Trail | Chronological audit logs recording Transaction ID, SKU, Warehouse, Type (STOCK_IN, STOCK_OUT, TRANSFER), Qty delta, user, and timestamp. | High |
| FR-3.4 | Search, Filtering, and Reset | Real-time text search across product names and SKUs; inventory filter toggle for critical stock items. | Medium |

---

## 4. External Interface Requirements

### 4.1 User Interfaces (UI)
The interface follows modern UX usability best practices utilizing a responsive React 18 single-page application styled with customized Bootstrap components, dark slate sidebar navigation, and Lucide vector iconography:
* **(1) Authentication & User Session Modal:** Clean modal login interface capturing credentials with instant validation feedback and role badges.
* **(2) Master Dashboard:** Top-level KPI cards with vibrant gradients, Chart.js graphical visualizations, and a recent audit trail table.
* **(3) Warehouse & Product Management Workspaces:** Grid-based cards with in-place Edit and Delete triggers; modal forms with dynamic drop-downs and validation alerts.
* **(4) Stock Operations Panel:** Tabbed card interface for executing Stock In, Stock Out, and Inter-Warehouse Transfers with atomic feedback banners.

### 4.2 Hardware Interfaces
* **Standard Deployment:** Standard user workstation input/output peripherals (Keyboard, Mouse, standard High-Definition display resolution >= 720p).
* **Optional Barcode / Scanner Devices:** Standard USB/Bluetooth HID keyboard-wedge barcode and QR code scanners providing direct ASCII character stream inputs into SKU search fields.

### 4.3 Software Interfaces
* **Operating System:** Windows 10/11, Ubuntu Linux 20.04/22.04 LTS, or macOS.
* **Backend Framework:** Spring Boot 3.2.5 (Java 17/21), Spring Data JPA, Hibernate ORM, Spring Security 6.
* **Database Management System:** MySQL 8.0 Community Server communicating over TCP/IP via port 3306 using HikariCP connection pool.
* **Frontend Runtime & Bundler:** React 18, Vite 5/8, Axios HTTP client, Chart.js, react-chartjs-2, Bootstrap 5.3, Lucide-React.
* **API Documentation Interface:** Springdoc OpenAPI 2.5.0 providing interactive Swagger UI at `/swagger-ui.html`.

### 4.4 Communication Interfaces
* **Web Traffic Protocol:** HTTP/1.1 and HTTPS (TLS 1.2/1.3) over TCP port 8080 (or 443 in production).
* **Data Serialization:** Standard application/json with UTF-8 character encoding across all RESTful controller endpoints.
* **Cross-Origin Resource Sharing (CORS):** Pre-flight OPTIONS handling and parameterized origin validation configured within `SecurityConfig.java`.

---

## 5. Non-Functional Requirements (NFRs)

| Attribute | Target Metric / Standard | Verification & Testing Method |
| :--- | :--- | :--- |
| **5.1 Performance** | Page initial bundle load latency < 1.5s; API response time < 250ms for inventory queries under concurrency of 50 users. | Automated performance testing via Apache JMeter and Chrome Lighthouse audits. |
| **5.2 Security** | Passwords hashed using BCrypt (cost factor 10); JWT token-based authentication; SQL injection immunity via Spring Data JPA prepared statements; CORS governance. | OWASP Top 10 compliance checks, unit tests (`AuthServiceTest`), and security role integration tests. |
| **5.3 Reliability & ACID Integrity** | Zero data inconsistency during simultaneous stock transactions; automatic rollback on failed stock transfers; 99% uptime during academic evaluation. | Mockito-based concurrency unit tests (`InventoryServiceTest`) and transactional rollback tests. |
| **5.4 Portability & Usability** | Flawless rendering across Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari; clean navigation hierarchy requiring <= 3 clicks to execute any warehouse operation. | Cross-browser testing and heuristic usability evaluation. |

---

## 6. System Design and Analysis Models

University evaluation rubrics require standard graphical analysis models illustrating the dynamic and static behavior of the application:

| Diagram Type | Objective & Scope | Deliverable Format |
| :--- | :--- | :--- |
| **Use Case Diagram** | Maps user actors (Admin, Warehouse Manager, Inventory Staff) to discrete functional interactions (Login, Add Product, Edit Warehouse, Stock In/Out, View Reports). | Standard UML Use Case diagram with actor-association boundary tables. |
| **Data Flow Diagram (DFD)** | Illustrates information flow: Level 0 (Context Diagram) and Level 1 (Modular decomposition for Authentication, Inventory Processing, and Audit Logging). | Gane-Sarson / Yourdon & Coad notation flow charts. |
| **Entity-Relationship Diagram (ERD)** | Details all 7 database entities (`users`, `roles`, `categories`, `products`, `warehouses`, `inventories`, `stock_transactions`), relational keys, cardinalities, and normalization (3NF). | Crow's Foot notation schema with referential foreign-key mappings. |
| **Sequence Diagram** | Chronological sequence of messages between React UI, Spring Boot Controller, Inventory Service, and MySQL DB during Stock Transfer and Stock-In operations. | UML Sequence diagram detailing message exchange, validation, and commit/rollback. |

---

## 7. Academic Review & Sign-Off

This Software Requirements Specification document has been submitted and reviewed by the academic supervisory panel:

| Project Coordinator / Guide | Internal Examiner | Head of Department (HOD) |
| :--- | :--- | :--- |
| Signature: __________________ | Signature: __________________ | Signature: __________________ |
| Date: __________________ | Date: __________________ | Date: __________________ |
