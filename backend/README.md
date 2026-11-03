# Global Honeypot Network — Backend Service

Folder ini disiapkan untuk service backend Honeypot yang akan datang.

## Rencana Arsitektur Backend:

- **Telemetry Ingestion:** Menerima raw telemetry logs dari NATS broker / Leafnodes honeypot (SSH Cowrie, Web Decoy, Dionaea, RDP).
- **Log Processing & Enrichment:** Parser IP Geolocation (MaxMind GeoIP2), ASN lookup, dan CTI Threat Intelligence classifier.
- **Data Persistence:** Database penyimpanan riwayat serangan (PostgreSQL / ClickHouse / MongoDB).
- **API Server:** REST API & WebSocket server untuk streaming log serangan real-time ke frontend dashboard.
