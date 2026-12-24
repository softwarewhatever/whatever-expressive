import type { ShapeName } from '@/components/expressiveness/shape'

export const STATUS = {
  confirmed: { label: 'Confirmada', icon: 'check_circle', color: 'text-primary' },
  pending: { label: 'Pendente', icon: 'schedule', color: 'text-tertiary' },
  completed: { label: 'Concluída', icon: 'done_all', color: 'text-secondary' },
} as const

export type Status = keyof typeof STATUS
type Line = { name: string; price: number }

/** The day the lab is set on */
export const TODAY = '2026-12-24'

type Visit = { date: string; service: string; staff: string; price: number }

/** Each face is drawn with its own Material shape; `sides` and `volume` are what suits it */
export const FACES = {
  oval: { label: 'Oval', shape: 'oval', sides: 3, volume: 10, tip: 'Quase tudo funciona. Mantém os lados médios.' },
  round: { label: 'Redondo', shape: 'circle', sides: 1, volume: 40, tip: 'Lados curtos e altura em cima alongam o rosto.' },
  square: { label: 'Quadrado', shape: 'square', sides: 2, volume: 20, tip: 'Lados limpos deixam o maxilar mandar.' },
  heart: { label: 'Coração', shape: 'heart', sides: 5, volume: -10, tip: 'Lados mais cheios equilibram a testa.' },
  diamond: { label: 'Diamante', shape: 'diamond', sides: 6, volume: -20, tip: 'Pouca altura e mais corpo dos lados.' },
  triangle: { label: 'Triangular', shape: 'triangle', sides: 2, volume: 50, tip: 'Volume em cima compensa o maxilar largo.' },
} as const satisfies Record<string, { label: string; shape: ShapeName; sides: number; volume: number; tip: string }>
export type Face = keyof typeof FACES

export const BEARDS = ['Sem barba', 'Curta', 'Cheia', 'Bigode'] as const
export const CHANNELS = ['WhatsApp', 'SMS', 'Telefone'] as const

export const BADGES = [
  { value: 'sunny', label: 'Sol' },
  { value: '9-sided-cookie', label: 'Bolacha' },
  { value: 'flower', label: 'Flor' },
  { value: '4-leaf-clover', label: 'Trevo' },
  { value: 'soft-burst', label: 'Faísca' },
  { value: 'gem', label: 'Gema' },
  { value: 'puffy', label: 'Nuvem' },
  { value: 'ghost-ish', label: 'Fantasma' },
] as const satisfies { value: ShapeName; label: string }[]

export type Style = {
  face?: Face
  beard: (typeof BEARDS)[number]
  /** Clipper guard, 0 to 8 */
  sides: number
  /** -50 flat, 50 tall */
  volume: number
}

/** What the client form asks for */
export type ClientFields = {
  name: string
  phone: string
  staff: string
  notes: string
  badge: (typeof BADGES)[number]['value']
  birthday?: { day: number; month: number }
  style: Style
  services: string[]
  channel: (typeof CHANNELS)[number]
  consent: boolean
}

export type Client = ClientFields & {
  id: string
  since: string
  /** Totals before today; `visits` holds only the latest ones */
  count: number
  spent: number
  visits: Visit[]
}

export type Booking = {
  id: string
  time: string
  minutes: number
  clientId: string
  service: string
  tags: ('Barba' | 'Corte')[]
  lines: Line[]
  deposit: number
  staff: string
  status: Status
  arrived?: boolean
  reminder: boolean
  requireDeposit: boolean
}

export type Appointment = Booking & { client: Client }

export const STAFF = ['Rui Faustino', 'Inês Prates', 'Catarina Lobo', 'Edson Tavares']

export const SERVICES = [
  { name: 'Corte', price: 16, minutes: 30, tags: ['Corte'] },
  { name: 'Barba', price: 12, minutes: 20, tags: ['Barba'] },
  { name: 'Corte + barba', price: 28, minutes: 45, tags: ['Corte', 'Barba'] },
  { name: 'Coloração', price: 52, minutes: 90, tags: [] },
  { name: 'Brushing', price: 18.5, minutes: 40, tags: [] },
] satisfies { name: string; price: number; minutes: number; tags: Booking['tags'] }[]

export const FILTERS: { label: string; match: (a: Appointment) => boolean }[] = [
  { label: 'Todos', match: () => true },
  { label: 'Confirmadas', match: (a) => a.status === 'confirmed' },
  { label: 'Pendentes', match: (a) => a.status === 'pending' },
  { label: 'Concluídas', match: (a) => a.status === 'completed' },
  { label: 'Barba', match: (a) => a.tags.includes('Barba') },
  { label: 'Corte', match: (a) => a.tags.includes('Corte') },
]

export const BOOKINGS: Booking[] = [
  {
    id: 'a1',
    time: '09:00',
    minutes: 45,
    clientId: 'c1',
    service: 'Corte + barba',
    tags: ['Corte', 'Barba'],
    lines: [
      { name: 'Corte à tesoura', price: 16 },
      { name: 'Barba aparada', price: 12 },
    ],
    deposit: 0,
    staff: 'Rui Faustino',
    status: 'completed',
    reminder: true,
    requireDeposit: false,
  },
  {
    id: 'a2',
    time: '09:45',
    minutes: 110,
    clientId: 'c2',
    service: 'Coloração completa com matização e brushing',
    tags: [],
    lines: [
      { name: 'Coloração e matização', price: 56 },
      { name: 'Brushing', price: 18.5 },
    ],
    deposit: 20,
    staff: 'Inês Prates',
    status: 'completed',
    reminder: true,
    requireDeposit: true,
  },
  {
    id: 'a3',
    time: '10:30',
    minutes: 50,
    clientId: 'c3',
    service: 'Barba clássica com toalha quente',
    tags: ['Barba'],
    lines: [
      { name: 'Barba clássica com toalha quente', price: 15 },
      { name: 'Óleo de barba (30 ml)', price: 9.9 },
    ],
    deposit: 5,
    staff: 'Rui Faustino',
    status: 'confirmed',
    reminder: true,
    requireDeposit: false,
  },
  {
    id: 'a4',
    time: '11:30',
    minutes: 60,
    clientId: 'c4',
    service: 'Corte + brushing',
    tags: ['Corte'],
    lines: [
      { name: 'Corte comprido', price: 21 },
      { name: 'Brushing', price: 18.5 },
    ],
    deposit: 0,
    staff: 'Catarina Lobo',
    status: 'confirmed',
    reminder: true,
    requireDeposit: false,
  },
  {
    id: 'a5',
    time: '14:00',
    minutes: 25,
    clientId: 'c5',
    service: 'Corte à máquina',
    tags: ['Corte'],
    lines: [
      { name: 'Corte à máquina', price: 12.5 },
      { name: 'Desconto estudante', price: -2 },
    ],
    deposit: 0,
    staff: 'Edson Tavares',
    status: 'pending',
    reminder: false,
    requireDeposit: false,
  },
  {
    id: 'a6',
    time: '14:30',
    minutes: 65,
    clientId: 'c6',
    service: 'Corte, barba e sobrancelha',
    tags: ['Corte', 'Barba'],
    lines: [
      { name: 'Corte + barba', price: 28 },
      { name: 'Sobrancelha', price: 6 },
    ],
    deposit: 10,
    staff: 'Rui Faustino',
    status: 'confirmed',
    reminder: true,
    requireDeposit: true,
  },
  {
    id: 'a7',
    time: '15:45',
    minutes: 40,
    clientId: 'c7',
    service: 'Corte de criança (talvez 2, confirmar)',
    tags: ['Corte'],
    lines: [
      { name: 'Corte de criança', price: 11 },
      { name: 'Corte de criança (irmão, por confirmar)', price: 11 },
    ],
    deposit: 0,
    staff: 'Catarina Lobo',
    status: 'pending',
    reminder: true,
    requireDeposit: false,
  },
  {
    id: 'a8',
    time: '17:00',
    minutes: 30,
    clientId: 'c8',
    service: 'Barba e contorno',
    tags: ['Barba'],
    lines: [
      { name: 'Barba', price: 12 },
      { name: 'Contorno', price: 5 },
    ],
    deposit: 0,
    staff: 'Edson Tavares',
    status: 'confirmed',
    reminder: false,
    requireDeposit: false,
  },
]

export const CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Tiago Vasconcelos',
    phone: '912 000 118',
    since: '2021-03-09',
    staff: 'Rui Faustino',
    notes: 'Pagou em dinheiro, ficou com 2 € a haver.',
    badge: '9-sided-cookie',
    birthday: { day: 14, month: 3 },
    style: { face: 'square', beard: 'Curta', sides: 2, volume: 15 },
    services: ['Corte + barba'],
    channel: 'WhatsApp',
    consent: true,
    count: 41,
    spent: 1118,
    visits: [
      { date: '2026-11-26', service: 'Corte + barba', staff: 'Rui Faustino', price: 28 },
      { date: '2026-10-29', service: 'Corte + barba', staff: 'Rui Faustino', price: 28 },
      { date: '2026-10-01', service: 'Corte', staff: 'Rui Faustino', price: 16 },
    ],
  },
  {
    id: 'c2',
    name: 'Maria da Conceição Albuquerque e Sousa',
    phone: '966 000 402',
    since: '2019-05-21',
    staff: 'Inês Prates',
    notes: 'Fórmula 7.1 + 8.0, 30 min.\nCouro cabeludo sensível: testar sempre atrás da orelha.',
    badge: 'flower',
    birthday: { day: 2, month: 7 },
    style: { face: 'oval', beard: 'Sem barba', sides: 6, volume: -10 },
    services: ['Coloração', 'Brushing'],
    channel: 'Telefone',
    consent: true,
    count: 33,
    spent: 2204.5,
    visits: [
      { date: '2026-11-12', service: 'Coloração e matização', staff: 'Inês Prates', price: 56 },
      { date: '2026-10-01', service: 'Coloração completa com matização e brushing', staff: 'Inês Prates', price: 74.5 },
      { date: '2026-08-20', service: 'Brushing', staff: 'Inês Prates', price: 18.5 },
    ],
  },
  {
    id: 'c3',
    name: 'João Nóbrega',
    phone: '934 000 276',
    since: '2023-09-14',
    staff: 'Rui Faustino',
    notes: 'Prefere a cadeira junto à janela. Alergia a produtos com mentol.\nDa última vez chegou 10 min atrasado, avisar o Rui.',
    badge: 'sunny',
    style: { face: 'diamond', beard: 'Cheia', sides: 3, volume: 20 },
    services: ['Barba'],
    channel: 'WhatsApp',
    consent: true,
    count: 22,
    spent: 338,
    visits: [
      { date: '2026-12-03', service: 'Barba clássica com toalha quente', staff: 'Rui Faustino', price: 15 },
      { date: '2026-11-12', service: 'Barba clássica com toalha quente', staff: 'Rui Faustino', price: 15 },
      { date: '2026-10-22', service: 'Corte + barba', staff: 'Rui Faustino', price: 28 },
    ],
  },
  {
    id: 'c4',
    name: 'Beatriz Antunes',
    phone: '917 000 853',
    since: '2024-02-02',
    staff: 'Catarina Lobo',
    notes: 'Jantar de Natal às 19h, não pode atrasar.',
    badge: '4-leaf-clover',
    birthday: { day: 30, month: 1 },
    style: { face: 'heart', beard: 'Sem barba', sides: 5, volume: -10 },
    services: ['Corte', 'Brushing'],
    channel: 'WhatsApp',
    consent: true,
    count: 9,
    spent: 331.5,
    visits: [
      { date: '2026-10-30', service: 'Corte + brushing', staff: 'Catarina Lobo', price: 39.5 },
      { date: '2026-09-04', service: 'Corte comprido', staff: 'Catarina Lobo', price: 21 },
    ],
  },
  {
    id: 'c5',
    name: 'Duarte Sá',
    phone: '925 000 031',
    since: '2026-12-10',
    staff: 'Edson Tavares',
    notes: '',
    badge: 'ghost-ish',
    style: { beard: 'Sem barba', sides: 3, volume: 0 },
    services: [],
    channel: 'SMS',
    consent: false,
    count: 1,
    spent: 10.5,
    visits: [
      { date: '2026-12-10', service: 'Corte à máquina', staff: 'Edson Tavares', price: 10.5 },
    ],
  },
  {
    id: 'c6',
    name: 'Guilherme Figueiredo-Pinto',
    phone: '961 000 744',
    since: '2022-06-17',
    staff: 'Rui Faustino',
    notes: 'Degradê baixo, número 2 nos lados. Tem foto de referência no WhatsApp.',
    badge: 'soft-burst',
    birthday: { day: 8, month: 11 },
    style: { face: 'round', beard: 'Curta', sides: 2, volume: 35 },
    services: ['Corte + barba'],
    channel: 'WhatsApp',
    consent: true,
    count: 38,
    spent: 1186,
    visits: [
      { date: '2026-12-04', service: 'Corte, barba e sobrancelha', staff: 'Rui Faustino', price: 34 },
      { date: '2026-11-13', service: 'Corte + barba', staff: 'Rui Faustino', price: 28 },
      { date: '2026-10-23', service: 'Corte, barba e sobrancelha', staff: 'Rui Faustino', price: 34 },
    ],
  },
  {
    id: 'c7',
    name: 'Leonor Quintela',
    phone: '938 000 590',
    since: '2025-04-11',
    staff: 'Catarina Lobo',
    notes: 'A mãe liga até às 13h a dizer se o irmão também vem.',
    badge: 'puffy',
    birthday: { day: 19, month: 5 },
    style: { beard: 'Sem barba', sides: 4, volume: 0 },
    services: ['Corte'],
    channel: 'Telefone',
    consent: true,
    count: 6,
    spent: 77,
    visits: [
      { date: '2026-10-16', service: 'Corte de criança (2)', staff: 'Catarina Lobo', price: 22 },
      { date: '2026-07-24', service: 'Corte de criança', staff: 'Catarina Lobo', price: 11 },
    ],
  },
  {
    id: 'c8',
    name: 'Zé Manel Rocha',
    phone: '919 000 667',
    since: '2014-10-03',
    staff: 'Edson Tavares',
    notes: 'Cliente desde 2014. Último do dia, fechamos às 18h.',
    badge: 'gem',
    birthday: { day: 25, month: 4 },
    style: { face: 'triangle', beard: 'Bigode', sides: 4, volume: 5 },
    services: ['Barba'],
    channel: 'Telefone',
    consent: true,
    count: 187,
    spent: 2943,
    visits: [
      { date: '2026-12-10', service: 'Barba e contorno', staff: 'Edson Tavares', price: 17 },
      { date: '2026-11-26', service: 'Barba e contorno', staff: 'Edson Tavares', price: 17 },
      { date: '2026-11-12', service: 'Corte + barba', staff: 'Edson Tavares', price: 28 },
    ],
  },
  {
    id: 'c9',
    name: 'Ana Rita Magalhães',
    phone: '913 000 925',
    since: '2022-01-28',
    staff: 'Inês Prates',
    notes: 'Só sábados de manhã.',
    badge: 'flower',
    birthday: { day: 6, month: 9 },
    style: { face: 'oval', beard: 'Sem barba', sides: 7, volume: -20 },
    services: ['Coloração'],
    channel: 'WhatsApp',
    consent: true,
    count: 17,
    spent: 884,
    visits: [
      { date: '2026-05-16', service: 'Coloração', staff: 'Inês Prates', price: 52 },
      { date: '2026-03-07', service: 'Brushing', staff: 'Inês Prates', price: 18.5 },
    ],
  },
  {
    id: 'c10',
    name: 'Bruno Carriço',
    phone: '927 000 360',
    since: '2020-11-06',
    staff: 'Edson Tavares',
    notes: 'Fala pouco, gosta de sossego.',
    badge: 'puffy',
    style: { face: 'square', beard: 'Sem barba', sides: 1, volume: 0 },
    services: ['Corte'],
    channel: 'SMS',
    consent: true,
    count: 58,
    spent: 928,
    visits: [
      { date: '2026-12-17', service: 'Corte', staff: 'Edson Tavares', price: 16 },
      { date: '2026-11-19', service: 'Corte', staff: 'Edson Tavares', price: 16 },
      { date: '2026-10-22', service: 'Corte', staff: 'Edson Tavares', price: 16 },
    ],
  },
  {
    id: 'c11',
    name: 'Fátima Oliveira Reis',
    phone: '965 000 187',
    since: '2026-12-05',
    staff: 'Inês Prates',
    notes: 'Veio por recomendação da Maria da Conceição.',
    badge: 'sunny',
    style: { beard: 'Sem barba', sides: 3, volume: 0 },
    services: ['Coloração'],
    channel: 'WhatsApp',
    consent: true,
    count: 1,
    spent: 52,
    visits: [
      { date: '2026-12-05', service: 'Coloração', staff: 'Inês Prates', price: 52 },
    ],
  },
  {
    id: 'c12',
    name: 'Henrique Bastos',
    phone: '932 000 814',
    since: '2023-03-31',
    staff: 'Rui Faustino',
    notes: 'Mudou-se para Setúbal.',
    badge: '9-sided-cookie',
    birthday: { day: 21, month: 12 },
    style: { face: 'round', beard: 'Cheia', sides: 2, volume: 30 },
    services: ['Corte + barba'],
    channel: 'WhatsApp',
    consent: false,
    count: 12,
    spent: 264,
    visits: [
      { date: '2026-08-06', service: 'Corte + barba', staff: 'Rui Faustino', price: 28 },
      { date: '2026-06-11', service: 'Barba', staff: 'Rui Faustino', price: 12 },
    ],
  },
  {
    id: 'c13',
    name: 'Simão Teles',
    phone: '914 000 549',
    since: '2024-08-23',
    staff: 'Catarina Lobo',
    notes: '',
    badge: 'soft-burst',
    birthday: { day: 17, month: 6 },
    style: { face: 'oval', beard: 'Curta', sides: 3, volume: 10 },
    services: ['Corte'],
    channel: 'WhatsApp',
    consent: true,
    count: 14,
    spent: 224,
    visits: [
      { date: '2026-11-27', service: 'Corte', staff: 'Catarina Lobo', price: 16 },
      { date: '2026-10-30', service: 'Corte', staff: 'Catarina Lobo', price: 16 },
    ],
  },
]

const money = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })
export const euro = (value: number) => money.format(value)

export const total = (a: Booking) => a.lines.reduce((sum, line) => sum + line.price, 0)

export const initials = (name: string) => {
  const words = name.split(' ')
  return (words[0][0] + (words.length > 1 ? words.at(-1)![0] : '')).toUpperCase()
}

/** Lower case, without accents: "joao" finds "João" */
export const fold = (text: string) => text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

const dates = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' })
export const shortDate = (iso: string) =>
  iso === TODAY ? 'Hoje' : dates.format(new Date(`${iso}T00:00`)).replaceAll(' de ', ' ').replace('.', '')

const daysSince = (iso: string) => (Date.parse(TODAY) - Date.parse(iso)) / 86_400_000

export const SEGMENT = {
  new: { label: 'Novo', icon: 'person_add', color: 'text-tertiary' },
  loyal: { label: 'Fiel', icon: 'favorite', color: 'text-primary' },
  inactive: { label: 'Inativo', icon: 'history', color: 'text-secondary' },
} as const

/** A client with today's bookings counted in: finished ones are visits already */
export function clientRecord(client: Client, bookings: Booking[]) {
  const today = bookings.filter((b) => b.clientId === client.id)
  const done = today.filter((b) => b.status === 'completed')
  const visits = [
    ...done.map((b) => ({ date: TODAY, service: b.service, staff: b.staff, price: total(b) })),
    ...client.visits,
  ]
  const count = client.count + done.length
  const last = visits.at(0)?.date
  const segment: keyof typeof SEGMENT | undefined =
    client.since.slice(0, 7) === TODAY.slice(0, 7)
      ? 'new'
      : !today.length && last && daysSince(last) > 90
        ? 'inactive'
        : count >= 20
          ? 'loyal'
          : undefined
  return { client, today, visits, count, last, segment, spent: done.reduce((sum, b) => sum + total(b), client.spent) }
}

export const REWARD = 10
/** Stamps on the current card: a full card stays full until the next visit */
export const stamps = (count: number) => (count ? ((count - 1) % REWARD) + 1 : 0)

/** What the file still lacks, and the form step that asks for it */
export const missing = (c: Client) =>
  [
    { label: 'Telemóvel', step: 0, done: !!c.phone },
    { label: 'Aniversário', step: 0, done: !!c.birthday },
    { label: 'Rosto', step: 1, done: !!c.style.face },
    { label: 'Serviços favoritos', step: 2, done: c.services.length > 0 },
    { label: 'Consentimento', step: 3, done: c.consent },
  ].filter((item) => !item.done)
export const FILE_ITEMS = 5

const dayMonth = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long' })
export const birthdayLabel = ({ day, month }: { day: number; month: number }) =>
  dayMonth.format(new Date(2024, month - 1, day))

export type ClientRecord = ReturnType<typeof clientRecord>

export const CLIENT_FILTERS: { label: string; match: (r: ClientRecord) => boolean }[] = [
  { label: 'Todos', match: () => true },
  { label: 'Hoje', match: (r) => r.today.length > 0 },
  { label: 'Fiéis', match: (r) => r.segment === 'loyal' },
  { label: 'Novos', match: (r) => r.segment === 'new' },
  { label: 'Inativos', match: (r) => r.segment === 'inactive' },
]

export const BLANK: ClientFields = {
  name: '',
  phone: '',
  staff: STAFF[0],
  notes: '',
  badge: 'sunny',
  style: { beard: 'Sem barba', sides: 3, volume: 0 },
  services: [],
  channel: 'WhatsApp',
  consent: false,
}
