# Afyanalytics External Platform Integration

## Overview
This project implements a secure two-step handshake authentication flow with the Afyanalytics Health Platform API.

## Base URL
https://staging.collabmed.net/api/external

---

## 🔐 Authentication Flow

### Step 1: Initiate Handshake
- Sends platform credentials
- Receives handshake token (valid for 15 minutes)

### Step 2: Complete Handshake
- Uses handshake token
- Returns access token + refresh token

---

## ⚙️ Setup Instructions

### 1. Install dependencies