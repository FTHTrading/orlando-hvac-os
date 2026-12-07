name: Bug Report
description: Report an issue in the Homeowner Portal, Field Tech Tablet, Dispatch Desk, or Deploy Pipeline
title: "[Bug]: "
labels: ["bug"]
body:
  - type: dropdown
    id: module
    attributes:
      label: Affected Area
      options:
        - Homeowner Portal (Triage / Quote / Tracker)
        - Field Tech Mode (Diagnostics / Offline Queue)
        - Back-Office Dispatch Desk & API Vault
        - NFC Tap-and-Go & QR Stickers
        - Telnyx Webhook / Autonomous Agents
        - One-Click Deploy / Docker
    validations:
      required: true
  - type: textarea
    id: steps
    attributes:
      label: Steps to Reproduce
      placeholder: Describe what happened and expected behavior.
    validations:
      required: true
