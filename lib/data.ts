import {
  Clapperboard,
  Music2,
  Gamepad2,
  Gift,
  type LucideIcon,
} from "lucide-react"

/* ----------------------------- Types ----------------------------- */

export type CategoryId = "streaming" | "musique" | "gaming" | "cartes"

export type Category = {
  id: CategoryId
  label: string
  icon: LucideIcon
  description: string
}

export type OperatorId = "orange" | "mtn" | "moov" | "wave"

export type Operator = {
  id: OperatorId
  name: string
  short: string
  /** tailwind classes for the colored badge */
  badgeClass: string
}

export type Service = {
  id: string
  name: string
  category: CategoryId
  /** brand color used for the logo tile */
  color: string
  initials: string
}

export type Partner = {
  id: string
  name: string
  initials: string
  status: "active" | "pending" | "suspended"
  commission: number
  rating: number
  joinedAt: string
}

export type Offer = {
  id: string
  serviceId: string
  partnerId: string
  title: string
  duration: string
  price: number
  operators: OperatorId[]
  stock: number
  sold: number
  description: string
}

export type Credential = {
  label: string
  value: string
}

export type Subscription = {
  id: string
  offerId: string
  purchasedAt: string
  expiresAt: string
  daysLeft: number
  status: "active" | "expired"
  credentials: Credential[]
}

export type PaymentStatus = "success" | "failed" | "pending"

export type Payment = {
  id: string
  offerId: string
  amount: number
  operator: OperatorId
  status: PaymentStatus
  date: string
}

export type Sale = {
  id: string
  offerId: string
  customer: string
  amount: number
  commission: number
  operator: OperatorId
  status: PaymentStatus
  date: string
}

/* ----------------------------- Static data ----------------------------- */

export const categories: Category[] = [
  {
    id: "streaming",
    label: "Streaming",
    icon: Clapperboard,
    description: "Films & séries",
  },
  { id: "musique", label: "Musique", icon: Music2, description: "Audio en illimité" },
  { id: "gaming", label: "Gaming", icon: Gamepad2, description: "Jeux & abonnements" },
  {
    id: "cartes",
    label: "Cartes Cadeaux",
    icon: Gift,
    description: "Recharges & codes",
  },
]

export const operators: Operator[] = [
  {
    id: "orange",
    name: "Orange Money",
    short: "Orange",
    badgeClass: "bg-[#ff7900] text-white",
  },
  {
    id: "mtn",
    name: "MTN MoMo",
    short: "MTN",
    badgeClass: "bg-[#ffcc00] text-black",
  },
  {
    id: "moov",
    name: "Moov Money",
    short: "Moov",
    badgeClass: "bg-[#0066b3] text-white",
  },
  {
    id: "wave",
    name: "Wave",
    short: "Wave",
    badgeClass: "bg-[#1dc8ff] text-black",
  },
]

export const services: Service[] = [
  { id: "netflix", name: "Netflix", category: "streaming", color: "#e50914", initials: "N" },
  { id: "disney", name: "Disney+", category: "streaming", color: "#113ccf", initials: "D+" },
  { id: "prime", name: "Prime Video", category: "streaming", color: "#1f9fe0", initials: "PV" },
  { id: "canal", name: "Canal+", category: "streaming", color: "#1d1d1b", initials: "C+" },
  { id: "spotify", name: "Spotify", category: "musique", color: "#1db954", initials: "S" },
  { id: "deezer", name: "Deezer", category: "musique", color: "#a238ff", initials: "Dz" },
  { id: "applemusic", name: "Apple Music", category: "musique", color: "#fa2d48", initials: "AM" },
  { id: "ytmusic", name: "YouTube Premium", category: "musique", color: "#ff0000", initials: "YT" },
  { id: "gamepass", name: "Xbox Game Pass", category: "gaming", color: "#107c10", initials: "GP" },
  { id: "psplus", name: "PlayStation Plus", category: "gaming", color: "#0070d1", initials: "PS" },
  { id: "steam", name: "Steam", category: "gaming", color: "#1b2838", initials: "St" },
  { id: "crunchyroll", name: "Crunchyroll", category: "gaming", color: "#f47521", initials: "CR" },
  { id: "amazongift", name: "Amazon Gift Card", category: "cartes", color: "#ff9900", initials: "AZ" },
  { id: "playgift", name: "Google Play", category: "cartes", color: "#34a853", initials: "GP" },
  { id: "appgift", name: "App Store", category: "cartes", color: "#0d96f6", initials: "AS" },
  { id: "canva", name: "Canva Pro", category: "cartes", color: "#00c4cc", initials: "Cv" },
]

export const partners: Partner[] = [
  { id: "p1", name: "DigiStore CI", initials: "DS", status: "active", commission: 10, rating: 4.8, joinedAt: "2024-03-12" },
  { id: "p2", name: "AboMax", initials: "AM", status: "active", commission: 12, rating: 4.6, joinedAt: "2024-05-02" },
  { id: "p3", name: "StreamHub Afrique", initials: "SH", status: "active", commission: 8, rating: 4.9, joinedAt: "2024-01-20" },
  { id: "p4", name: "PixelPlug", initials: "PP", status: "pending", commission: 10, rating: 0, joinedAt: "2025-06-10" },
  { id: "p5", name: "TontonMedia", initials: "TM", status: "suspended", commission: 15, rating: 3.2, joinedAt: "2023-11-05" },
]

export const offers: Offer[] = [
  { id: "o1", serviceId: "netflix", partnerId: "p1", title: "Netflix Premium 4K", duration: "1 mois", price: 4500, operators: ["orange", "mtn", "wave"], stock: 24, sold: 312, description: "Écran solo en Ultra HD, accès complet au catalogue." },
  { id: "o2", serviceId: "netflix", partnerId: "p3", title: "Netflix Écran Solo", duration: "1 mois", price: 3000, operators: ["orange", "wave", "moov"], stock: 4, sold: 540, description: "Profil dédié, qualité HD, idéal petit budget." },
  { id: "o3", serviceId: "spotify", partnerId: "p2", title: "Spotify Premium Individuel", duration: "1 mois", price: 2500, operators: ["mtn", "wave"], stock: 56, sold: 421, description: "Musique sans pub, écoute hors-ligne." },
  { id: "o4", serviceId: "gamepass", partnerId: "p1", title: "Game Pass Ultimate", duration: "1 mois", price: 7000, operators: ["orange", "mtn", "moov", "wave"], stock: 12, sold: 188, description: "Plus de 100 jeux + EA Play + Cloud Gaming." },
  { id: "o5", serviceId: "disney", partnerId: "p3", title: "Disney+ Standard", duration: "1 mois", price: 3500, operators: ["orange", "wave"], stock: 31, sold: 142, description: "Marvel, Star Wars, Pixar et plus encore." },
  { id: "o6", serviceId: "amazongift", partnerId: "p2", title: "Carte Amazon 25$", duration: "Code unique", price: 16000, operators: ["wave", "orange"], stock: 8, sold: 76, description: "Code livré instantanément par e-mail." },
  { id: "o7", serviceId: "psplus", partnerId: "p1", title: "PS Plus Essential", duration: "3 mois", price: 12000, operators: ["orange", "mtn"], stock: 2, sold: 64, description: "Jeux mensuels + multijoueur en ligne." },
  { id: "o8", serviceId: "crunchyroll", partnerId: "p3", title: "Crunchyroll Mega Fan", duration: "1 mois", price: 3200, operators: ["wave", "moov"], stock: 19, sold: 97, description: "Animes en simulcast sans publicité." },
  { id: "o9", serviceId: "deezer", partnerId: "p2", title: "Deezer Premium", duration: "1 mois", price: 2400, operators: ["mtn", "moov", "wave"], stock: 44, sold: 133, description: "HiFi, podcasts et lyrics synchronisés." },
  { id: "o10", serviceId: "canva", partnerId: "p1", title: "Canva Pro", duration: "1 an", price: 9000, operators: ["orange", "wave"], stock: 15, sold: 58, description: "Design illimité, fonds transparents, équipes." },
  { id: "o11", serviceId: "prime", partnerId: "p3", title: "Prime Video", duration: "1 mois", price: 2800, operators: ["orange", "wave", "mtn"], stock: 27, sold: 110, description: "Séries originales et films récents." },
  { id: "o12", serviceId: "ytmusic", partnerId: "p2", title: "YouTube Premium", duration: "1 mois", price: 2600, operators: ["mtn", "wave"], stock: 38, sold: 201, description: "Vidéos sans pub + YouTube Music." },
]

export const mySubscriptions: Subscription[] = [
  {
    id: "s1",
    offerId: "o1",
    purchasedAt: "2026-06-09",
    expiresAt: "2026-07-09",
    daysLeft: 16,
    status: "active",
    credentials: [
      { label: "E-mail", value: "client.share01@netflix-abone.com" },
      { label: "Mot de passe", value: "Nflx#2026Plus" },
      { label: "Profil", value: "Profil 3" },
    ],
  },
  {
    id: "s2",
    offerId: "o3",
    purchasedAt: "2026-06-20",
    expiresAt: "2026-07-20",
    daysLeft: 27,
    status: "active",
    credentials: [
      { label: "E-mail", value: "spotify.user77@abone.com" },
      { label: "Mot de passe", value: "Spot!fyAbo77" },
    ],
  },
  {
    id: "s3",
    offerId: "o4",
    purchasedAt: "2026-06-22",
    expiresAt: "2026-07-22",
    daysLeft: 29,
    status: "active",
    credentials: [{ label: "Code Game Pass", value: "GPXC-7HT2-9K4M-LPQ8" }],
  },
  {
    id: "s4",
    offerId: "o6",
    purchasedAt: "2026-04-01",
    expiresAt: "2026-05-01",
    daysLeft: 0,
    status: "expired",
    credentials: [{ label: "Code Amazon", value: "AMZ-2516-8842-0099" }],
  },
]

export const myPayments: Payment[] = [
  { id: "pay1", offerId: "o1", amount: 4500, operator: "wave", status: "success", date: "2026-06-09" },
  { id: "pay2", offerId: "o3", amount: 2500, operator: "mtn", status: "success", date: "2026-06-20" },
  { id: "pay3", offerId: "o4", amount: 7000, operator: "orange", status: "success", date: "2026-06-22" },
  { id: "pay4", offerId: "o6", amount: 16000, operator: "wave", status: "failed", date: "2026-06-23" },
  { id: "pay5", offerId: "o6", amount: 16000, operator: "wave", status: "success", date: "2026-04-01" },
]

export const partnerSales: Sale[] = [
  { id: "v1", offerId: "o1", customer: "Awa K.", amount: 4500, commission: 450, operator: "wave", status: "success", date: "2026-06-22" },
  { id: "v2", offerId: "o4", customer: "Yao B.", amount: 7000, commission: 700, operator: "orange", status: "success", date: "2026-06-22" },
  { id: "v3", offerId: "o7", customer: "Fatou D.", amount: 12000, commission: 1200, operator: "mtn", status: "success", date: "2026-06-21" },
  { id: "v4", offerId: "o10", customer: "Kone S.", amount: 9000, commission: 900, operator: "wave", status: "pending", date: "2026-06-21" },
  { id: "v5", offerId: "o1", customer: "Marie T.", amount: 4500, commission: 450, operator: "mtn", status: "success", date: "2026-06-20" },
  { id: "v6", offerId: "o4", customer: "Ibrahim N.", amount: 7000, commission: 700, operator: "orange", status: "failed", date: "2026-06-19" },
  { id: "v7", offerId: "o7", customer: "Aminata C.", amount: 12000, commission: 1200, operator: "wave", status: "success", date: "2026-06-18" },
]

export const monthlySales = [
  { month: "Jan", ventes: 420000 },
  { month: "Fév", ventes: 510000 },
  { month: "Mar", ventes: 480000 },
  { month: "Avr", ventes: 620000 },
  { month: "Mai", ventes: 710000 },
  { month: "Juin", ventes: 845000 },
]

export const operatorVolume = [
  { operator: "Wave", value: 38 },
  { operator: "Orange", value: 31 },
  { operator: "MTN", value: 22 },
  { operator: "Moov", value: 9 },
]

export const transactionLogs = [
  { id: "TXN-90231", offerId: "o4", operator: "orange" as OperatorId, amount: 7000, status: "success" as PaymentStatus, time: "10:42:18", partnerId: "p1" },
  { id: "TXN-90230", offerId: "o6", operator: "wave" as OperatorId, amount: 16000, status: "failed" as PaymentStatus, time: "10:39:55", partnerId: "p2" },
  { id: "TXN-90229", offerId: "o3", operator: "mtn" as OperatorId, amount: 2500, status: "success" as PaymentStatus, time: "10:37:02", partnerId: "p2" },
  { id: "TXN-90228", offerId: "o1", operator: "wave" as OperatorId, amount: 4500, status: "success" as PaymentStatus, time: "10:35:41", partnerId: "p1" },
  { id: "TXN-90227", offerId: "o7", operator: "moov" as OperatorId, amount: 12000, status: "pending" as PaymentStatus, time: "10:31:09", partnerId: "p1" },
  { id: "TXN-90226", offerId: "o9", operator: "mtn" as OperatorId, amount: 2400, status: "success" as PaymentStatus, time: "10:28:33", partnerId: "p2" },
]

/* ----------------------------- Helpers ----------------------------- */

export function getService(id: string): Service {
  return services.find((s) => s.id === id) ?? services[0]
}

export function getPartner(id: string): Partner {
  return partners.find((p) => p.id === id) ?? partners[0]
}

export function getOffer(id: string): Offer {
  return offers.find((o) => o.id === id) ?? offers[0]
}

export function getOperator(id: OperatorId): Operator {
  return operators.find((o) => o.id === id) ?? operators[0]
}

export function formatFCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA"
}
