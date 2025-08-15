# ADR: Edge vs Node Runtime Mapping

Date: 2025-08-15

## Context
OAuth, PDF, and AI libraries require Node. Lightweight read endpoints benefit from Edge.

## Decision
- Node: `/api/v1/auth/**`, `/api/v1/reports/**`, `/api/v1/ai/**`, heavy compute
- Edge: default `/api/**` including health, questions, SSE progress

## Consequences
- Lower latency for read routes
- Compatibility for heavy features
- Clear limits and fallbacks per provider quotas