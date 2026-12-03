# Technical Decisions

- Keep Lovable AI Gateway calls inside Edge Functions and use the typed `@lovable.dev/ai-gateway` SDK so credentials remain server-side and request contracts stay model-specific.
- Keep signed-in navigation in one sectioned menu; use route/query state for direct links into existing tabbed workflows so mobile paths stay consistent without duplicating features.
- Keep user-linked community, review, endorsement, and analytics rows owner-scoped; expose only narrow public summaries so shared screens do not reveal account identifiers.