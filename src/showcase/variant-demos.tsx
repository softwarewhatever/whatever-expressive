import { useState } from 'react'

import { AppBar, SearchAppBar } from '@/components/expressiveness/app-bar'
import { M3Button as Button } from "@/components/expressiveness/button"
import { Checkbox } from '@/components/expressiveness/checkbox'
import { DatePicker, DatePickerModal } from '@/components/expressiveness/date-picker'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/expressiveness/drawer'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/expressiveness/dropdown-menu'
import { CarouselSlide, ExpressiveCarousel } from '@/components/expressiveness/expressive-carousel'
import { Fab } from '@/components/expressiveness/fab'
import { FabMenu, FabMenuContent, FabMenuItem, FabMenuTrigger } from '@/components/expressiveness/fab-menu'
import { Icon } from "whatever-expressive-core"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemExpand,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/expressiveness/item'
import { ScrollField } from '@/components/expressiveness/scroll-field'
import { SearchResult, SearchResultGroup, SearchView } from "@/components/expressiveness/search"
import { Separator } from '@/components/expressiveness/separator'
import { SideSheet, SideSheetContent, SideSheetHeader } from '@/components/expressiveness/side-sheet'
import { Slider } from '@/components/expressiveness/slider'
import { TimePicker } from '@/components/expressiveness/time-picker'
import { Toggle } from '@/components/expressiveness/toggle'
import { DockedToolbar, FloatingToolbar } from '@/components/expressiveness/toolbar'
import {
  RichTooltip,
  RichTooltipClose,
  RichTooltipContent,
  RichTooltipTrigger,
} from '@/components/expressiveness/tooltip'

import { Demo, Row } from './demo'

function SliderSizes() {
  return (
    <Demo title="Slider variants" description="Sizes, inset icon, centered, and stops.">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size, i) => (
        <Slider
          key={size}
          size={size}
          icon={<Icon name="volume_up" fill />}
          aria-label={`Size ${size}`}
          defaultValue={[30 + i * 12]}
        />
      ))}
      <Slider size="md" icon={<Icon name="volume_up" fill />} aria-label="Quiet" defaultValue={[4]} />
      <Slider centered min={-50} max={50} aria-label="Balance" showValueLabel defaultValue={[-20]} />
      <Slider stops step={10} aria-label="Font size" defaultValue={[40]} />
      <div className="flex h-44 justify-around">
        <Slider orientation="vertical" size="md" icon={<Icon name="volume_up" fill />} aria-label="Treble" defaultValue={[60]} />
        <Slider orientation="vertical" centered stops step={25} min={-50} max={50} aria-label="Bass" defaultValue={[25]} />
      </div>
    </Demo>
  )
}

function ToggleSizes() {
  return (
    <Demo title="Icon toggles" description="Three widths, and the extra large size.">
      <Row>
        {(['narrow', 'default', 'wide'] as const).map((width) => (
          <Toggle key={width} variant="filled" size="md" width={width} defaultPressed aria-label={`Favorite, ${width}`}>
            <Icon name="favorite" fill="auto" />
          </Toggle>
        ))}
      </Row>
      <Toggle variant="tonal" size="xl" width="default" aria-label="Favorite, extra large">
        <Icon name="favorite" fill="auto" size={40} />
      </Toggle>
    </Demo>
  )
}

function MenuItems() {
  const [view, setView] = useState(true)
  return (
    <>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <Icon name="edit" /> Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuCheckboxItem checked={view} onCheckedChange={setView}>
          Show details
        </DropdownMenuCheckboxItem>
      </DropdownMenuGroup>
      <DropdownMenuGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Archive</DropdownMenuItem>
            <DropdownMenuItem>Drafts</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>Share</DropdownMenuItem>
      </DropdownMenuGroup>
    </>
  )
}

function MenusAndTooltips() {
  return (
    <Demo title="Menus and rich tooltip" description="Vibrant colors, groups, and actions.">
      <Row>
        {(['standard', 'vibrant'] as const).map((color) => (
          <DropdownMenu key={color}>
            <DropdownMenuTrigger render={<Button variant="tonal" />}>
              {color === 'vibrant' ? 'Vibrant menu' : 'Grouped menu'}
            </DropdownMenuTrigger>
            <DropdownMenuContent grouped color={color} className="w-56">
              <MenuItems />
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
        <RichTooltip>
          <RichTooltipTrigger render={<Button variant="outlined" />}>Rich tooltip</RichTooltipTrigger>
          <RichTooltipContent
            title="Shared drafts"
            actions={<RichTooltipClose render={<Button variant="text" size="sm" />}>Got it</RichTooltipClose>}
          >
            People with the link can comment, but only you can publish.
          </RichTooltipContent>
        </RichTooltip>
      </Row>
    </Demo>
  )
}

const RECENT = ['Lisbon', 'Porto']
const PLACES = ['Aveiro', 'Braga', 'Coimbra', 'Faro', 'Lisbon', 'Porto']

function SearchDemo() {
  const [query, setQuery] = useState('')
  const matches = PLACES.filter((place) => place.toLowerCase().includes(query.toLowerCase()))
  return (
    <Demo title="Search" description="Contained: the bar widens, and results sit apart.">
      <SearchView value={query} onValueChange={setQuery} placeholder="Search places" aria-label="Search places">
        {!query && (
          <SearchResultGroup aria-label="Recent">
            {RECENT.map((place) => (
              <SearchResult key={place} icon="history" onClick={() => setQuery(place)}>
                {place}
              </SearchResult>
            ))}
          </SearchResultGroup>
        )}
        <SearchResultGroup aria-label="Places">
          {matches.map((place) => (
            <SearchResult key={place} icon="search" onClick={() => setQuery(place)}>
              {place}
            </SearchResult>
          ))}
        </SearchResultGroup>
      </SearchView>
    </Demo>
  )
}

function AppBars() {
  const [scrolled, setScrolled] = useState(false)
  const menu = (
    <Button variant="ghost" size="icon" aria-label="Menu">
      <Icon name="menu" />
    </Button>
  )
  return (
    <Demo title="App bars" description="Search bar, and titles that wrap.">
      <SearchAppBar
        centered
        scrolled={scrolled}
        leading={menu}
        placeholder="Search mail"
        onSearch={() => setScrolled(!scrolled)}
        trailing={
          <Button variant="ghost" size="icon" aria-label="Account">
            <Icon name="person" />
          </Button>
        }
      />
      <AppBar size="medium" leading={menu} title="Notes from the quarterly planning meeting" subtitle="Edited today" />
      <AppBar size="large" centered leading={menu} title="Trips" />
    </Demo>
  )
}

const FormatButtons = () => (
  <>
    <Button variant="text" size="icon" aria-label="Undo">
      <Icon name="undo" />
    </Button>
    <Toggle aria-label="Bold" defaultPressed>
      <Icon name="format_bold" />
    </Toggle>
    <Toggle aria-label="Italic">
      <Icon name="format_italic" />
    </Toggle>
  </>
)

function Toolbars() {
  return (
    <Demo title="Toolbars" description="Docked, and floating with a FAB.">
      <DockedToolbar aria-label="Standard docked">
        <FormatButtons />
      </DockedToolbar>
      <DockedToolbar variant="vibrant" aria-label="Vibrant docked">
        <FormatButtons />
      </DockedToolbar>
      {(['standard', 'vibrant'] as const).map((variant) => (
        <FloatingToolbar
          key={variant}
          variant={variant}
          aria-label={`Floating, ${variant}`}
          fab={
            <Fab aria-label="Add">
              <Icon name="add" />
            </Fab>
          }
        >
          <FormatButtons />
        </FloatingToolbar>
      ))}
    </Demo>
  )
}

function FabMenuColors() {
  return (
    <Demo title="FAB menu colors" description="Secondary and tertiary sets.">
      <div className="flex justify-between">
        {(['secondary', 'tertiary'] as const).map((color) => (
          <FabMenu key={color} color={color}>
            <FabMenuContent align={color === 'secondary' ? 'start' : 'end'}>
              <FabMenuItem icon={<Icon name="mail" />}>Mail</FabMenuItem>
              <FabMenuItem icon={<Icon name="event" />}>Event</FabMenuItem>
            </FabMenuContent>
            <FabMenuTrigger aria-label={`Create, ${color}`} />
          </FabMenu>
        ))}
      </div>
    </Demo>
  )
}

const TASKS = ['Book flights', 'Reserve hotel', 'Pack']

function Lists() {
  const [done, setDone] = useState(['Book flights'])
  return (
    <Demo title="Lists" description="Segmented, with selection and an expanding item.">
      <ItemGroup aria-label="Trip">
        {TASKS.map((task) => {
          const selected = done.includes(task)
          return (
            <Item key={task} variant="segmented" data-selected={selected || undefined} render={<label />}>
              <ItemContent>
                <ItemTitle>{task}</ItemTitle>
              </ItemContent>
              <Checkbox
                checked={selected}
                onCheckedChange={(on) => setDone((all) => (on ? [...all, task] : all.filter((t) => t !== task)))}
              />
            </Item>
          )
        })}
        <ItemExpand
          trigger={
            <>
              <ItemMedia>
                <Icon name="group" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Travelers</ItemTitle>
                <ItemDescription>2 people</ItemDescription>
              </ItemContent>
            </>
          }
        >
          {['Inês Prates', 'Rui Faustino'].map((name) => (
            <Item key={name} variant="segmented">
              <ItemMedia>
                <Icon name="person" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemExpand>
      </ItemGroup>
    </Demo>
  )
}

function Sheets() {
  const [open, setOpen] = useState(false)
  return (
    <Demo title="Sheets" description="Bottom sheet, and a side sheet that shares the space.">
      <Row>
        <Drawer showSwipeHandle>
          <DrawerTrigger render={<Button variant="tonal" />}>Bottom sheet</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Share album</DrawerTitle>
              <DrawerDescription>Never wider than 640px. Swipe down to close.</DrawerDescription>
            </DrawerHeader>
            <div className="h-40" />
          </DrawerContent>
        </Drawer>
        <Button variant="tonal" aria-expanded={open} onClick={() => setOpen(!open)}>
          Side sheet
        </Button>
      </Row>
      <div className="flex h-44 overflow-hidden rounded-lg border border-outline-variant">
        <p className="min-w-0 flex-1 p-4 text-body-medium">Content makes room.</p>
        <SideSheet open={open} width={256} aria-label="Details">
          <SideSheetHeader title="Details" onClose={() => setOpen(false)} />
          <SideSheetContent>Edited today</SideSheetContent>
        </SideSheet>
      </div>
      <Separator />
    </Demo>
  )
}

function Pickers() {
  return (
    <Demo title="Date and time" description="Docked, modal, inline, and scroll field.">
      <DatePicker label="Arrival" />
      <DatePickerModal
        title="Pick a date"
        trigger={
          <Button variant="tonal" className="self-start">
            Pick a date
          </Button>
        }
      />
      <TimePicker inline defaultMode="scroll" hour24 className="self-center" />
      <ScrollField label="Guests" min={1} max={8} defaultValue={2} className="self-center" />
    </Demo>
  )
}

function CarouselDemo() {
  return (
    <Demo title="Carousel" description="Items resize as they scroll.">
      <ExpressiveCarousel aria-label="Cities" height={160}>
        {PLACES.map((place) => (
          <CarouselSlide key={place}>{place}</CarouselSlide>
        ))}
      </ExpressiveCarousel>
    </Demo>
  )
}

/** The configurations of each component that the basic demos leave out */
export const VariantDemos = () => (
  <>
    <SliderSizes />
    <ToggleSizes />
    <MenusAndTooltips />
    <SearchDemo />
    <AppBars />
    <Toolbars />
    <FabMenuColors />
    <Lists />
    <Sheets />
    <Pickers />
    <CarouselDemo />
  </>
)
