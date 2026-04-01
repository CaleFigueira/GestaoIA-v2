---
name: ui-ux
description: "Analyze and suggest UI/UX improvements. Accessibility, responsiveness, and user experience patterns. Usage: /ui-ux [component or page]"
context: fork
agent: general-purpose
---

# UI/UX Analysis

**Target:** $ARGUMENTS

## Steps:
1. Read the target component/page code
2. Analyze current UI patterns and structure
3. Evaluate against UX best practices

## Checklist:

### Accessibility (WCAG 2.1)
- [ ] Semantic HTML (correct heading levels, landmarks)
- [ ] Color contrast ratio (4.5:1 minimum for text)
- [ ] Keyboard navigation (all interactive elements focusable)
- [ ] Screen reader support (aria-labels, alt text)
- [ ] Touch targets (minimum 44x44px)

### User Experience
- [ ] Loading states (skeleton, spinner, progress)
- [ ] Error states (clear message, recovery action)
- [ ] Empty states (helpful message, CTA)
- [ ] Success feedback (confirmation, toast)
- [ ] Form validation (inline, real-time)

### Responsiveness
- [ ] Mobile-first approach
- [ ] Breakpoints consistent with design system
- [ ] Touch-friendly on mobile
- [ ] No horizontal scroll on small screens

### Layout Suggestion (ASCII mockup)
```
┌─────────────────────────────┐
│ Header / Navigation          │
├──────────┬──────────────────┤
│ Sidebar  │ Main Content     │
│          │                  │
│          │                  │
├──────────┴──────────────────┤
│ Footer                       │
└─────────────────────────────┘
```

## Output:
- Issues found with severity (Critical/Warning/Suggestion)
- Specific code changes recommended
- ASCII mockup of improved layout if applicable
