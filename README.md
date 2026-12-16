# Lunar Shell

Unified terminal environment for Windows and Android.

Part of the Lunar ecosystem.

## Platforms

| Platform | Runtime | Status |
|---|---|---|
| Windows | PowerShell 7.6+ | Foundation alpha |
| Android | Termux / Python / Fish | Legacy imported |

## Architecture

- platforms/windows: Windows implementation
- platforms/android: Android implementation
- shared/design: Lunar design tokens and mascot
- shared/contracts: common contracts
- shared/locales: Russian and English localization
- docs: architecture, roadmap and audit reports

Original implementations are preserved in platform legacy folders.
They must not be automatically executed or packaged.

## Principles

Minimal interface. Explicit actions. Offline-first startup.
No automatic elevation, telemetry or mandatory AI downloads.

## Status

Development preview. Installation and public release are not ready.
License decision and historical dump privacy review remain pending.

---

## Русский

Lunar Shell — единая терминальная среда для Windows и Android.
Проект входит в экосистему Lunar.

Приоритеты: простая установка, удобство, стабильность,
функциональность и сохранность пользовательских данных.

История обеих платформ сохранена.
Публичный релиз пока не готов.