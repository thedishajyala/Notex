---
title: "DBMS Fundamentals"
description: "Core concepts of Database Management Systems"
tags: ["Core", "DBMS", "SQL"]
subcategory: "CS Fundamentals"
lastUpdated: "2026-03-24"
---

# DBMS Fundamentals

A Database Management System (DBMS) is software designed to store, retrieve, and manage data in a structured way.

## Why DBMS?
- **Data Redundancy:** Avoids duplicate data.
- **Data Integrity:** Ensures accuracy and consistency.
- **Security:** Controls access to data.
- **Concurrent Access:** Multiple users can access data at the same time.

## Key Concepts
1. **ACID Properties:** Atomicity, Consistency, Isolation, Durability.
2. **ER Model:** Entities, Attributes, Relationships.
3. **Normalization:** Eliminating data redundancy (1NF, 2NF, 3NF, BCNF).
4. **SQL vs NoSQL:** Relational vs Document/Key-Value stores.

## SQL Example
```sql
SELECT name, grade
FROM students
WHERE department = 'CS'
ORDER BY grade DESC;
```
