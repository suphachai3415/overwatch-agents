# overwatch-agents

Overwatch Agent Ecosystem - Agent Hub & Dispatch Server.

## Components
- **Agent Hub**: API Gateway for receiving webhooks.
- **Dispatch Server**: Coordinator for high-priority alerts and autonomous agents.

## Agents
- **NTFY**: Mobile push notifications.
- **PDF**: Incident reporting.
- **Discord**: Discord alerts (Webhook).
- **Email**: Mock SMTP alerts via Ethereal.
- **Watchdog**: System health monitor.

## Setup
```bash
npm install
npm run dev
```
