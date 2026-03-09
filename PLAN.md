# Emporia Web — Next.js Migration Plan

## Source
- **Sample**: `/Users/ashifma/StudioProjects/emporia/sample-dashboard/src/App.jsx` (1296 lines, Vite + React, inline styles)
- **Target**: `/Users/ashifma/StudioProjects/emporia/emporia-web` (Next.js 16, React 19, TypeScript, Tailwind CSS v4)

## Stack
| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | lucide-react |
| State | React Context (AppContext) |
| Routing | Next.js App Router (file-based) |

---

## Project Structure (Target)

```
emporia-web/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx          # Login page
│   ├── (dashboard)/
│   │   ├── layout.tsx            # Sidebar + Topbar layout
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard (KPIs, charts)
│   │   ├── customers/
│   │   │   ├── page.tsx          # Customer list
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Customer detail (tabs)
│   │   ├── sessions/
│   │   │   ├── page.tsx          # Session list
│   │   │   └── [id]/
│   │   │       ├── page.tsx      # Session detail (6 tabs)
│   │   │       └── shop-order/
│   │   │           └── page.tsx  # Shop Order View (SOV)
│   │   ├── containers/
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Container detail
│   │   ├── products/
│   │   │   └── page.tsx          # Products (grid/list)
│   │   ├── shops/
│   │   │   ├── page.tsx          # Shops list
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Shop detail
│   │   ├── accounting/
│   │   │   └── page.tsx          # Accounting (3 tabs)
│   │   ├── exports/
│   │   │   └── page.tsx          # Export jobs
│   │   └── settings/
│   │       └── page.tsx          # Users / Settings
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Tailwind + custom vars
├── src/
│   ├── components/
│   │   ├── ui/                    # Primitives (Button, Card, Badge, Input, Select, Modal, ProgressBar)
│   │   ├── layout/                # Sidebar, Topbar
│   │   ├── shared/                # ProdImg, StatusBadge, Toast, InlineEdit
│   │   ├── dashboard/             # KpiCard, RevenueChart, SessionPieChart
│   │   ├── customers/             # CustomerRow, AgingChart
│   │   ├── sessions/              # SessionRow, SessionTabs
│   │   ├── master-table/          # MasterTable, ShopGroup, GrandTotal
│   │   ├── shop-order/            # ShopOrderView, EditableHeader, FooterNotes
│   │   ├── containers/            # ContainerCard, ContainerCreate, AssignProducts
│   │   ├── payment-list/          # PaymentTable
│   │   ├── documents/             # DocumentsTab, DocPreview, GenDocForm
│   │   ├── products/              # ProductGrid, ProductList, ProductDetail
│   │   ├── accounting/            # ExpensesTab, ReceivablesTab, PayablesTab
│   │   └── modals/                # All 18 modal components
│   ├── lib/
│   │   ├── constants/
│   │   │   ├── data.ts            # C, S, P, CT, BX, AB, SN, RV, EX, PR seed data
│   │   │   ├── status.ts          # SC, SL, PC, NC maps
│   │   │   └── routes.ts          # Route path constants
│   │   ├── utils/
│   │   │   ├── formatters.ts      # f, fc, fu, fd
│   │   │   ├── calculations.ts    # recalc, payment recalc
│   │   │   └── cn.ts              # clsx/tailwind-merge
│   │   ├── hooks/
│   │   │   ├── use-toast.ts       # Toast hook
│   │   │   └── use-inline-edit.ts # Inline edit hook
│   │   └── types/
│   │       └── index.ts           # Customer, Session, Product, Container, etc.
│   └── providers/
│       └── app-provider.tsx       # AppContext (mtRows, docHdr, genDocTy, er, toast, modal)
├── middleware.ts                   # Auth redirect (login guard)
└── package.json
```

---

## Pages → Components Mapping

| Route | Source Component | Description |
|-------|-----------------|-------------|
| `/login` | inline `pg === "login"` | Login form |
| `/dashboard` | `DB` | KPIs, charts, pending payments |
| `/customers` | `CL` | Customer list with search/filter |
| `/customers/[id]` | `CDt` | Customer detail: sessions/payments/expenses/documents tabs |
| `/sessions` | `SsL` | Session list with filters |
| `/sessions/[id]` | `SDt` | Session detail: 6-tab view |
| `/sessions/[id]/shop-order` | `SOV` | Full-page shop order |
| `/containers/[id]` | `CtDt` | Container detail |
| `/shops` | `ShL` | Shops list |
| `/shops/[id]` | `ShDt` | Shop detail |
| `/products` | `PrL` | Products: grid/list + detail panel |
| `/accounting` | `AcP` | Expenses / Receivables / Payables |
| `/exports` | `EjP` | Export jobs |
| `/settings` | `StP` | Users + settings |

---

## Modals (18 total)

| Modal Key | Component | Route |
|-----------|-----------|-------|
| `add-customer` | `AddCustomerModal` | Global |
| `add-product` | `AddProductModal` | Global |
| `create-session` | `CreateSessionModal` | Global |
| `create-container` | `CreateContainerModal` | Session detail |
| `edit-container` | `EditContainerModal` | Container detail |
| `close-session` | `CloseSessionModal` | Session detail |
| `gen-doc` | `GenDocModal` | Documents tab |
| `doc-so` | `ShopOrderPreviewModal` | Documents tab |
| `doc-pl` | `PackingListModal` | Documents tab |
| `doc-ci` | `CommercialInvoiceModal` | Documents tab |
| `record-payment` | `RecordPaymentModal` | Accounting/Receivables |
| `add-expense` | `AddExpenseModal` | Accounting |
| `edit-header` | `EditHeaderModal` | Shop Order |
| `edit-notes` | `EditNotesModal` | Shop Order |
| `assign-products` | `AssignProductsModal` | Containers tab |
| `edit-label` | `EditLabelModal` | Shop Order |
| `add-shop` | `AddShopModal` | Global |
| `add-user` | `AddUserModal` | Settings |
| `record-shop-payment` | `RecordShopPaymentModal` | Payment List |

---

## Key State (AppContext)

| State | Type | Purpose |
|-------|------|---------|
| `mtRows` | `Product[]` | Master table rows (lifted, shared across all views) |
| `docHdr` | `DocHeader \| null` | Pre-filled doc header for PL/CI |
| `genDocTy` | `"pl" \| "ci"` | Which doc type to generate |
| `er` | `number \| null` | CNY→USD exchange rate |
| `activeModal` | `string \| null` | Currently open modal key |
| `toast` | `Toast \| null` | Current toast notification |

---

## Build Phases

### Phase 1 — Foundation
- [x] PLAN.md
- [ ] Install deps (recharts, lucide-react)
- [ ] Folder structure
- [ ] globals.css, lib/utils/cn.ts
- [ ] TypeScript types
- [ ] Seed data constants
- [ ] Formatters + calculations
- [ ] AppContext provider
- [ ] Root layout update

### Phase 2 — Shell
- [ ] Sidebar component
- [ ] Topbar component
- [ ] Dashboard layout
- [ ] Login page
- [ ] UI primitives (Button, Card, Badge, Input, Select, Modal, ProgressBar)

### Phase 3 — Pages (Core)
- [ ] Dashboard page
- [ ] Customers list + detail
- [ ] Sessions list + detail (all 6 tabs)
- [ ] Master Table (most complex)
- [ ] Shop Order View
- [ ] Payment List

### Phase 4 — Pages (Secondary)
- [ ] Documents tab + GenDocForm + DcPv
- [ ] Container Detail + CtCreate
- [ ] Products page
- [ ] Accounting page
- [ ] Shops list + detail
- [ ] Exports + Settings

### Phase 5 — Modals + Polish
- [ ] All 18 modals
- [ ] ProdImg component
- [ ] Shipping Docs tab
- [ ] Toast system
- [ ] Middleware (auth guard)
- [ ] Test all routes

---

## Conventions
- All components: `kebab-case` filenames, `PascalCase` exports
- `'use client'` only on interactive components
- Types in `src/lib/types/index.ts`
- Data/constants in `src/lib/constants/`
- No inline styles — all Tailwind classes
- Formatters imported from `src/lib/utils/formatters.ts`
