export type OrderStatus = "PENDING" | "PAID" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"

export type PaymentStatus = "CREATING" | "PENDING" | "SUCCEEDED" | "FAILED" | "SETUP_FAILED" | "CREATION_UNKNOWN" | "EXPIRED" | "REFUNDED"

export type PaymentMethod = "GCASH" | "MAYA" | "QRPh"

export type PaymentAction = "NONE" | "PAY" | "RETRY"

export const orderStatusBadgeClasses: Record<OrderStatus, string> = {
  PENDING: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  PAID: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  PROCESSING: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
  SHIPPED: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/10 dark:text-indigo-300",
  DELIVERED: "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300",
  CANCELLED: "border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-300",
} as const;


export const orderStatusLabel: Record<OrderStatus, string> = {
  PENDING: "Order Placed",
  PAID: "Payment Received",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled"
} as const


export const paymentStatusBadgeClasses: Record<PaymentStatus, string> = {
  CREATING: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
  PENDING: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  SUCCEEDED: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  FAILED: "border-red-500/25 bg-red-500/10 text-red-700 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-300",
  SETUP_FAILED: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-300",
  CREATION_UNKNOWN: "border-orange-500/25 bg-orange-500/10 text-orange-700 dark:border-orange-400/30 dark:bg-orange-400/10 dark:text-orange-300",
  EXPIRED: "border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-300",
  REFUNDED: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300",
} as const;

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  CREATING: "Creating",
  PENDING: "Awaiting payment",
  SUCCEEDED: "Paid",
  FAILED: "Failed",
  SETUP_FAILED: "Setup failed",
  CREATION_UNKNOWN: "Unconfirmed",
  EXPIRED: "Expired",
  REFUNDED: "Refunded",
} as const;

export type OrderResponse = {
  orderNumber: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  total: number
  itemCount: number
  paymentAction: PaymentAction
  isPayable: boolean
  expiresAt: string
  createdAt: string
  orderItems: OrderItem[]
}

export type OrderItem = {
  id: number
  productName: string
  variantLabel: string
  productImage: string
  price: number
  quantity: number
  lineTotal: number
}

export type PaymentSummaryResponse = {
  status: PaymentStatus,
  paymentMethod: PaymentMethod,
  checkoutUrl: string,
  paidAt: string
}

export type OrderStatusHistoryResponse = {
  status: OrderStatus
  createdAt: string
}

export type OrderDetailsResponse = {
  orderNumber: string
  status: OrderStatus
  subtotal: number
  shippingFee: number
  discountAmount: number
  total: number
  shippingRecipientName: string
  shippingPhone: string
  shippingAddressLine1: string
  shippingAddressLine2: string
  shippingBarangay: string
  shippingCity: string
  shippingProvince: string
  shippingRegion: string
  shippingPostalCode: string
  shippingCountry: string
  notes: string
  paymentAction: PaymentAction
  isPayable: boolean
  expiresAt: string
  createdAt: string,
  isCancellable: boolean,
  orderItems: OrderItem[]
  payment: PaymentSummaryResponse
  timeline: OrderStatusHistoryResponse[]
}