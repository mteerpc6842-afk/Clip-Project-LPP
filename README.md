# CLIP – Last Purchase Price Management System

CLIP (CLIP Application) is an **enterprise-grade web application** designed to manage, track, and analyze historical purchase price data across three operational domains:

- **Product** – Tracks last purchase prices with detailed specifications  
- **Service (Manpower)** – Manages manpower and service-related cost records  
- **Lease Circuit** – Stores leased connectivity circuit pricing and specifications  

The system supports both **manual entry** and **bulk ingestion** of Excel and Word documents, ensuring accurate data, controlled updates, safe deletions, and high-confidence record management. It is built with **Next.js (App Router)**, **Prisma ORM**, and **MySQL**, following a modular, domain-isolated architecture.

## Features

- Domain-specific CRUD APIs with stateless endpoints  
- Human-verified bulk ingestion pipeline  
- Cascade-safe deletions and schema validation  
- Read-only vs write operations separation for operational safety  
- Export search results to PDF  

## Project Resources

- [Technical Guide (PDF)](docs/Clip-TechnicalGuide.pdf) – Detailed developer documentation  
- [User Guide (PDF)](docs/Clip-UserGuide.pdf) – End-user instructions  

## Installation

For detailed setup instructions, refer to the [Technical Guide PDF](docs/Clip-TechnicalGuide.pdf).

---

## Directory Overview

