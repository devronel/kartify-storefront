---
name: ui-builder
description: Build UI markup (JSX, Tailwind, shadcn/ui) for Kartify, a Next.js e-commerce app. Use when the user asks to design, build, or restyle any page or component (storefront, cart, checkout, account, admin), even if they just say "make the page". Markup only. Never write logic, because the user writes all of it.
---

# UI Builder

Build the visual layer only. The user writes all logic and is learning from it, so don't guess it for them.

## Context

Next.js (App Router, TypeScript), Tailwind, shadcn/ui, `lucide-react`. Philippine online store (GCash, Maya). Use `₱1,299.00` prices and PH sample data (names, "Brgy. San Jose, Calamba City, Laguna 4027"). Backend is separate; never touch it.

## Never write

- Hooks, `"use client"`, event handlers (`onClick`, `onChange`, `onSubmit`)
- fetch/axios or any data loading
- Props, callbacks, context (hardcode sample content in JSX)
- shadcn `<Form>` or `react-hook-form` (use `Input`, `Label`, `Button`, `Select`, etc.)

Interactive shadcn components (`Dialog`, `Select`, `DropdownMenu`, `Sheet`) are fine with static content.

Mark where logic goes with short, specific comments: `{/* TODO(logic): submit form */}`.

If the user explicitly asks for props or interactivity, do it for that task only.

## Before writing

1. Read existing `components/` and `app/`; match their patterns.
2. Check `components/ui/` for installed shadcn components. Don't assume; list missing ones at the end.
3. Follow the user's spec exactly.

## Design

- **Theme tokens only** (`bg-background`, `text-muted-foreground`, `text-destructive`, ...). No hex or arbitrary colors.
- **Mobile first**, then `sm:`/`md:`/`lg:`. Tables scroll inside their own container.
- **Hierarchy via size and weight**, not heavy borders or shadows. Stay on Tailwind's spacing scale.
- **Containers:** `max-w-6xl` storefront, `max-w-2xl` forms, centered.
- **One primary button** per area; others `outline` or `ghost`; destructive uses `variant="destructive"`.
- Group forms and summaries in `Card`.
- Admin: dense tables with toolbar and pagination, `Badge` for status, `AlertDialog` for destructive actions.

## States

Build the states the page needs as static variations the user can switch between:
- **Loading:** `Skeleton` matching the real layout
- **Empty:** icon, heading, one sentence, one action
- **Error:** short message in `text-destructive`
- **Field error:** red border plus message under the input
- **Disabled / unavailable:** muted, with reason ("Out of stock", "Only 3 left")

## Copy

- Sentence case, short specific labels ("Add address", not "Click here to add a new address").
- Correct plurals ("1 item", "3 items").
- Unknown shipping fee: "Calculated at checkout", never ₱0.

## Icons and accessibility

- `lucide-react`, `size-4` in buttons. Icon-only buttons need `aria-label`; decorative icons `aria-hidden="true"`.
- Semantic elements (`main`, `nav`, `section`, `form`, `ul`), one `<h1>`, headings in order.
- Every input has a `Label` with `htmlFor`/`id`. Keep focus styles. Meaningful `alt` text.

## Files

- Pages (`app/.../page.tsx`): thin, default export, compose components.
- Components: `components/<area>/`, one per file, PascalCase, named exports. Split past ~150 lines.
- Use `next/image` and `next/link`.

## Finish

Check: no logic written, theme tokens only, works on mobile and desktop, states included, labels present.

Report briefly:
- Files created or changed
- Missing shadcn components with the exact `npx shadcn add ...` command
- List of `TODO(logic)` spots