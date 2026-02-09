# Agent Templates - Solution Workflow

## Template Creation Workflow

### For Each Template:

```
1. AUDIT
   └── Review reference customer implementations
   └── Extract common patterns and workflows
   └── Identify integration requirements

2. DOCUMENT
   └── Write beachhead positioning (WHO + VOLUME + ALTERNATIVE + OUTCOME)
   └── Create setup guide with screenshots
   └── Document integration requirements
   └── Define success metrics

3. VALIDATE
   └── Cross-check against customer implementation
   └── Test setup guide completeness
   └── Review with Solutions team

4. PUBLISH
   └── Add to template library
   └── Create demo workspace (if applicable)
   └── Link from Notion templates database
```

---

## Beachhead Positioning Format

Each template must follow Jonas's format:

```
[USE CASE] for [TARGET PROFILE] [VOLUME/SCALE] who currently [CURRENT ALTERNATIVE]

Example:
"CV screening for mid-market staffing firms (50-500 employees) processing 10K+ applications/month who currently use manual processes or Tier-2 BPOs"
```

Components:
1. **USE CASE**: Specific task being automated
2. **TARGET PROFILE**: Company type + size indicators
3. **VOLUME/SCALE**: Quantifiable threshold
4. **CURRENT ALTERNATIVE**: What they do today

---

## Integration Documentation Standard

For each integration:

```markdown
## [Integration Name]

**Required**: Yes/No
**Complexity**: Low/Medium/High

### Prerequisites
- API access / credentials needed
- Permissions required
- Account type requirements

### Configuration Steps
1. Step 1
2. Step 2
3. ...

### Common Issues
- Issue 1: Solution
- Issue 2: Solution
```

---

## Quality Checklist

Before publishing any template:

- [ ] Beachhead positioning is specific (not generic)
- [ ] At least 1 reference customer cited
- [ ] Setup guide tested end-to-end
- [ ] Integration requirements complete
- [ ] Success metrics are measurable
- [ ] FAQ covers common questions
