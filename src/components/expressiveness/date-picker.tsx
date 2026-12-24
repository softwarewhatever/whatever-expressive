"use client"

import * as React from "react"
import type { DateRange, Matcher, Modifiers } from "react-day-picker"

import { M3Button as Button } from "./button"
import { Calendar } from "./calendar"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
import { Icon } from "whatever-expressive-core"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover"
import { ScrollArea } from "./scroll-area"
import { TextField } from "./text-field"
import { cn } from "whatever-expressive-core"

/*
 * whatever-expressive, (c) 2026 thawancomt, MIT.
 * Derived from shadcn M3E, (c) 2026 Crysta1221, MIT
 * (https://github.com/Crysta1221/shadcn-m3e), with work from matraic/m3e,
 * lnkiai/m3e-canvas, Aler1x/m3-loading-indicator, shadcn/ui, Compose
 * Material 3 and Material Web. Licenses and full credits: NOTICE.txt
 */

/*
 * M3 date pickers (Compose DatePickerModalTokens):
 *   modal   360dp wide, surface-container-high, extra-large corners, level 3.
 *           A 120dp header (128dp for a range) with the title (label large)
 *           and the chosen date (headline large; title large for a range), a
 *           divider, the month row, the calendar, then Cancel / OK.
 *   docked  the calendar in a popup under a text field.
 * Days are 40dp circles; the month row opens a list of years (72×36dp
 * chips). The pencil in the header switches to typing the date.
 */

/* ---------- dates ---------- */

const pad = (n: number) => String(n).padStart(2, "0")

type DateField = "day" | "month" | "year"

const isDateField = (type: string): type is DateField =>
  type === "day" || type === "month" || type === "year"

/** The order and separator of a typed date in `locale`; mm/dd/yyyy without one */
function dateLayout(locale = "en-US") {
  const parts = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    calendar: "gregory",
  }).formatToParts(new Date(2026, 0, 1))
  const literals = parts.filter((p) => p.type === "literal")
  return {
    order: parts.map((p) => p.type).filter(isDateField),
    separator: /[./-]/.exec(literals.map((p) => p.value).join(""))?.[0] ?? "/",
  }
}

const DATE_HINT = { day: "dd", month: "mm", year: "yyyy" } as const

const dateHint = (locale?: string) => {
  const { order, separator } = dateLayout(locale)
  return order.map((field) => DATE_HINT[field]).join(separator)
}

/** the way `locale` writes it, e.g. dd/mm/yyyy; mm/dd/yyyy without one */
export function formatDateInput(date: Date | undefined, locale?: string) {
  if (!date) return ""
  const { order, separator } = dateLayout(locale)
  const fields = {
    day: pad(date.getDate()),
    month: pad(date.getMonth() + 1),
    year: String(date.getFullYear()),
  }
  return order.map((field) => fields[field]).join(separator)
}

/** reads what `formatDateInput` writes; null when it is not a real date */
export function parseDateInput(text: string, locale?: string): Date | null {
  const typed = text.trim().split(/[./-]/)
  const { order } = dateLayout(locale)
  const valid = order.every((field, i) =>
    (field === "year" ? /^\d{4}$/ : /^\d{1,2}$/).test(typed[i] ?? "")
  )
  if (!valid || typed.length !== order.length) return null
  const read = (field: DateField) => Number(typed[order.indexOf(field)])
  const [day, month, year] = [read("day"), read("month"), read("year")]
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : null
}

const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
const addMonths = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth() + n, 1)

function short(date: Date, locale?: string, weekday = false) {
  return new Intl.DateTimeFormat(locale, {
    weekday: weekday ? "short" : undefined,
    month: "short",
    day: "numeric",
  }).format(date)
}

/* ---------- words ---------- */

/** Every word of the pickers, except `title` and the docked field's `label` */
const DATE_PICKER_LABELS = {
  cancel: "Cancel",
  confirm: "OK",
  date: "Date",
  startDate: "Start date",
  endDate: "End date",
  enterDate: "Enter date",
  selectDate: "Select date",
  selectDates: "Select dates",
  chooseDate: "Choose date",
  switchToInput: "Switch to text input",
  switchToCalendar: "Switch to calendar",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  year: "Year",
  today: "Today",
  selected: "selected",
  invalidDate: "Invalid date format.",
  endBeforeStart: "End date is before the start.",
}
export type DatePickerLabels = typeof DATE_PICKER_LABELS

/** The calendar's own words, which `locale` and `labels` decide together */
function calendarWords(locale: string | undefined, words: DatePickerLabels) {
  const month = (date: Date) =>
    date.toLocaleDateString(locale, { month: "long", year: "numeric" })
  return {
    formatters: {
      formatCaption: month,
      formatWeekdayName: (date: Date) =>
        date.toLocaleDateString(locale, { weekday: "narrow" }),
    },
    labels: {
      labelDayButton: (date: Date, modifiers: Modifiers) =>
        [
          modifiers.today && words.today,
          date.toLocaleDateString(locale, { dateStyle: "full" }),
          modifiers.selected && words.selected,
        ]
          .filter(Boolean)
          .join(", "),
      labelGrid: month,
      labelWeekday: (date: Date) =>
        date.toLocaleDateString(locale, { weekday: "long" }),
      labelPrevious: () => words.previousMonth,
      labelNext: () => words.nextMonth,
    },
  }
}

/* ---------- pieces ---------- */

function YearList({
  label,
  selected,
  start,
  end,
  onSelect,
  onCancel,
}: {
  label: string
  selected: number
  start: number
  end: number
  onSelect: (year: number) => void
  onCancel: () => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const selectedYear = ref.current?.querySelector<HTMLElement>(
      "[data-selected-year]"
    )
    selectedYear?.scrollIntoView({ block: "center" })
    selectedYear?.focus({ preventScroll: true })
  }, [])
  const years = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return (
    <ScrollArea className="h-72">
      <div
        ref={ref}
        role="listbox"
        tabIndex={-1}
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault()
            event.stopPropagation()
            onCancel()
            return
          }
          const options = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')
          )
          const current = options.findIndex(
            (option) => option === document.activeElement
          )
          const step =
            event.key === "ArrowDown"
              ? 1
              : event.key === "ArrowUp"
                ? -1
                : event.key === "ArrowRight"
                  ? event.currentTarget.closest('[dir="rtl"]')
                    ? -1
                    : 1
                  : event.key === "ArrowLeft"
                    ? event.currentTarget.closest('[dir="rtl"]')
                      ? 1
                      : -1
                    : 0
          const index =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? options.length - 1
                : step
                  ? Math.max(0, Math.min(options.length - 1, current + step))
                  : -1
          if (index < 0) return
          event.preventDefault()
          options.forEach((option, i) => {
            option.tabIndex = i === index ? 0 : -1
          })
          options[index]?.focus()
        }}
        className="grid grid-cols-3 justify-items-center gap-y-2 px-6 py-2"
      >
        {years.map((year) => (
          <Button
            key={year}
            role="option"
            aria-selected={year === selected}
            tabIndex={year === selected ? 0 : -1}
            data-selected-year={year === selected ? "" : undefined}
            variant={year === selected ? "filled" : "text"}
            className={cn(
              "h-9 w-[72px] px-0 text-body-large",
              year !== selected && "text-on-surface-variant"
            )}
            onClick={() => onSelect(year)}
          >
            {year}
          </Button>
        ))}
      </div>
    </ScrollArea>
  )
}

/* ---------- modal ---------- */

type PickerBase = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** the element that opens the picker, e.g. `<Button>Pick a date</Button>` */
  trigger?: React.ReactElement
  /** the small label in the header */
  title?: string
  /** for names and the order of a typed date (BCP 47, e.g. "pt-PT") */
  locale?: string
  /** the picker in another language; what is left out stays in English */
  labels?: Partial<DatePickerLabels>
  /** dates that can not be picked */
  disabled?: Matcher | Matcher[]
  /** first and last year of the year list */
  startYear?: number
  endYear?: number
  /** open on the text input instead of the calendar */
  defaultView?: "calendar" | "input"
}

export type DatePickerModalProps = PickerBase &
  (
    | {
        mode?: "single"
        value?: Date
        onConfirm?: (date: Date) => void
      }
    | {
        mode: "range"
        value?: DateRange
        onConfirm?: (range: { from: Date; to: Date }) => void
      }
  )

type BodyProps = Required<Pick<PickerBase, "startYear" | "endYear">> &
  Pick<PickerBase, "title" | "locale" | "labels" | "disabled" | "defaultView"> & {
    mode: "single" | "range"
    value: Date | DateRange | undefined
    onConfirm: (value: Date | { from: Date; to: Date }) => void
    close: () => void
  }

const invalidDateText = (text: string, locale?: string) =>
  text !== "" && !parseDateInput(text, locale)

function PickerBody({
  mode,
  value,
  title,
  locale,
  labels,
  disabled,
  startYear,
  endYear,
  defaultView = "calendar",
  onConfirm,
  close,
}: BodyProps) {
  const isRange = mode === "range"
  const words = { ...DATE_PICKER_LABELS, ...labels }
  const hint = dateHint(locale)
  const [single, setSingle] = React.useState<Date | undefined>(
    !isRange && value instanceof Date ? value : undefined
  )
  const [range, setRange] = React.useState<DateRange | undefined>(
    isRange && !(value instanceof Date) ? value : undefined
  )
  const [month, setMonth] = React.useState(() =>
    startOfMonth(value instanceof Date ? value : (value?.from ?? new Date()))
  )
  const [view, setView] = React.useState(defaultView)
  const [years, setYears] = React.useState(false)
  const [texts, setTexts] = React.useState<[string, string]>(["", ""])
  const firstField = React.useRef<HTMLInputElement>(null)
  const yearTrigger = React.useRef<HTMLButtonElement>(null)

  // typing was asked for: the cursor goes to the first field
  React.useEffect(() => {
    if (view === "input") firstField.current?.focus()
  }, [view])

  const complete = isRange ? !!range?.from && !!range?.to : !!single
  const from = isRange ? range?.from : single
  const to = isRange ? range?.to : undefined

  const headline = isRange
    ? `${from ? short(from, locale) : words.startDate} – ${to ? short(to, locale) : words.endDate}`
    : single
      ? short(single, locale, true)
      : words.enterDate

  const goInput = () => {
    setTexts([formatDateInput(from, locale), formatDateInput(to, locale)])
    setYears(false)
    setView("input")
  }
  const goCalendar = () => {
    if (from) setMonth(startOfMonth(from))
    setView("calendar")
  }

  // typing: a valid date is taken over, anything else clears the choice
  const type = (which: 0 | 1, text: string) => {
    const next: [string, string] =
      which === 0 ? [text, texts[1]] : [texts[0], text]
    setTexts(next)
    const a = parseDateInput(next[0], locale)
    if (!isRange) return setSingle(a ?? undefined)
    const b = parseDateInput(next[1], locale)
    setRange({ from: a ?? undefined, to: b ?? undefined })
  }
  const backwards = isRange && !!from && !!to && to < from

  const calendarProps = {
    month,
    onMonthChange: setMonth,
    hideNavigation: true,
    disabled,
    className: "w-full px-3 pb-2",
    classNames: { root: "w-full", month_caption: "hidden", nav: "hidden" },
    ...calendarWords(locale, words),
  } as const

  return (
    <>
      <div
        className={cn(
          "flex flex-col justify-between pt-4 pr-3 pb-3 pl-6",
          isRange ? "h-32" : "h-[120px]"
        )}
      >
        <DialogTitle className="text-label-large text-on-surface-variant">
          {title ?? (isRange ? words.selectDates : words.selectDate)}
        </DialogTitle>
        <div className="flex items-end justify-between gap-2">
          <p
            className={cn(
              "min-w-0 text-on-surface-variant",
              isRange ? "text-title-large" : "text-headline-large"
            )}
          >
            {headline}
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-on-surface-variant"
            aria-label={
              view === "calendar"
                ? words.switchToInput
                : words.switchToCalendar
            }
            onClick={view === "calendar" ? goInput : goCalendar}
          >
            <Icon name={view === "calendar" ? "edit" : "calendar_today"} />
          </Button>
        </div>
      </div>
      <div className="h-px bg-outline-variant" />

      {view === "calendar" ? (
        <>
          <div className="flex h-12 items-center justify-between pr-3 pl-3">
            <Button
              ref={yearTrigger}
              variant="text"
              size="sm"
              aria-expanded={years}
              className="text-on-surface-variant"
              onClick={() => setYears((y) => !y)}
            >
              {month.toLocaleDateString(locale, {
                month: "long",
                year: "numeric",
              })}
              <Icon
                name="arrow_drop_down"
                className={cn(
                  "transition-transform motion-spatial-fast",
                  years && "rotate-180"
                )}
              />
            </Button>
            {!years && (
              <div className="flex [--tap-target-x:0px]">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={words.previousMonth}
                  className="text-on-surface-variant"
                  onClick={() => setMonth((m) => addMonths(m, -1))}
                >
                  <Icon name="chevron_left" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={words.nextMonth}
                  className="text-on-surface-variant"
                  onClick={() => setMonth((m) => addMonths(m, 1))}
                >
                  <Icon name="chevron_right" />
                </Button>
              </div>
            )}
          </div>
          {years ? (
            <YearList
              label={words.year}
              selected={month.getFullYear()}
              start={startYear}
              end={endYear}
              onCancel={() => {
                setYears(false)
                yearTrigger.current?.focus()
              }}
              onSelect={(y) => {
                setMonth(new Date(y, month.getMonth(), 1))
                yearTrigger.current?.focus()
                setYears(false)
              }}
            />
          ) : isRange ? (
            <Calendar
              {...calendarProps}
              mode="range"
              selected={range}
              onSelect={setRange}
            />
          ) : (
            <Calendar
              {...calendarProps}
              mode="single"
              required
              selected={single}
              onSelect={setSingle}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col gap-4 px-6 py-6">
          <TextField
            label={isRange ? words.startDate : words.date}
            placeholder={hint}
            supportingText={hint}
            inputMode="numeric"
            ref={firstField}
            value={texts[0]}
            error={invalidDateText(texts[0], locale)}
            errorText={words.invalidDate}
            onChange={(e) => type(0, e.target.value)}
          />
          {isRange && (
            <TextField
              label={words.endDate}
              placeholder={hint}
              supportingText={hint}
              inputMode="numeric"
              value={texts[1]}
              error={invalidDateText(texts[1], locale) || backwards}
              errorText={
                backwards
                  ? words.endBeforeStart
                  : words.invalidDate
              }
              onChange={(e) => type(1, e.target.value)}
            />
          )}
        </div>
      )}

      <div className="flex justify-end gap-2 px-6 pt-2 pb-6">
        <DialogClose render={<Button variant="text" />}>
          {words.cancel}
        </DialogClose>
        <Button
          variant="text"
          disabled={!complete || backwards}
          onClick={() => {
            if (isRange && range?.from && range.to)
              onConfirm({ from: range.from, to: range.to })
            else if (!isRange && single) onConfirm(single)
            close()
          }}
        >
          {words.confirm}
        </Button>
      </div>
    </>
  )
}

/**
 * The modal date picker: a dialog with a calendar, or a text input, that
 * confirms with OK. `mode="range"` picks two dates.
 *
 * ```tsx
 * <DatePickerModal
 *   trigger={<Button>Pick a date</Button>}
 *   value={date}
 *   onConfirm={setDate}
 * />
 * ```
 */
function DatePickerModal(props: DatePickerModalProps) {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    trigger,
    startYear = 1900,
    endYear = 2100,
    ...rest
  } = props
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next)
    onOpenChange?.(next)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent
        showCloseButton={false}
        className="w-[360px] max-w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[360px]"
      >
        <PickerBody
          mode={rest.mode ?? "single"}
          value={rest.value}
          onConfirm={(v) => {
            if (v instanceof Date) {
              if (rest.mode !== "range") rest.onConfirm?.(v)
            } else if (rest.mode === "range") {
              rest.onConfirm?.(v)
            }
          }}
          title={rest.title}
          locale={rest.locale}
          labels={rest.labels}
          disabled={rest.disabled}
          defaultView={rest.defaultView}
          startYear={startYear}
          endYear={endYear}
          close={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

/* ---------- docked ---------- */

export type DatePickerProps = {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  label?: string
  placeholder?: string
  /** for names and the order of a typed date (BCP 47, e.g. "pt-PT") */
  locale?: string
  /** the picker in another language; what is left out stays in English */
  labels?: Partial<DatePickerLabels>
  disabled?: boolean
  /** dates that can not be picked */
  disabledDates?: Matcher | Matcher[]
  className?: string
}

/**
 * The docked date picker: a text field you can type a date into, and a
 * calendar in a popup under it.
 */
function DatePicker({
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder,
  locale,
  labels,
  disabled,
  disabledDates,
  className,
}: DatePickerProps) {
  const words = { ...DATE_PICKER_LABELS, ...labels }
  const controlled = value !== undefined
  const [internal, setInternal] = React.useState(defaultValue)
  const date = controlled ? value : internal
  const [text, setText] = React.useState(formatDateInput(date, locale))
  const [seen, setSeen] = React.useState(date)
  const [open, setOpen] = React.useState(false)
  const anchor = React.useRef<HTMLDivElement>(null)

  // the date changed from outside: show it
  if (seen?.getTime() !== date?.getTime()) {
    setSeen(date)
    setText(formatDateInput(date, locale))
  }

  const commit = (next: Date | undefined) => {
    if (!controlled) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div ref={anchor} className={cn("w-64", className)}>
        <TextField
          label={label ?? words.date}
          placeholder={placeholder ?? dateHint(locale)}
          inputMode="numeric"
          disabled={disabled}
          value={text}
          error={invalidDateText(text, locale)}
          errorText={words.invalidDate}
          onChange={(e) => {
            const next = e.target.value
            setText(next)
            const parsed = parseDateInput(next, locale)
            if (parsed) commit(parsed)
            else if (next === "") commit(undefined)
          }}
          trailingIcon={
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={words.chooseDate}
                  className="text-on-surface-variant"
                />
              }
            >
              <Icon name="calendar_today" />
            </PopoverTrigger>
          }
        />
      </div>
      <PopoverContent
        anchor={anchor}
        align="start"
        sideOffset={4}
        data-surface="surface-container-high"
        className="w-auto gap-0 rounded-xl bg-surface-container-high p-0 shadow-elevation-3"
      >
        <Calendar
          mode="single"
          required
          selected={date}
          defaultMonth={date}
          disabled={disabledDates}
          className="p-3"
          {...(locale || labels ? calendarWords(locale, words) : null)}
          onSelect={(next) => {
            commit(next)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DatePickerModal }
