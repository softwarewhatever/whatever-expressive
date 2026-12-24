import { useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/expressiveness/accordion'
import { Alert, AlertDescription, AlertTitle } from '@/components/expressiveness/alert'
import { Avatar, AvatarFallback } from '@/components/expressiveness/avatar'
import { Badge } from '@/components/expressiveness/badge'
import { M3Button as Button } from "@/components/expressiveness/button"
import { ButtonGroup } from '@/components/expressiveness/button-group'
import { Checkbox } from '@/components/expressiveness/checkbox'
import { Chip, FilterChip, InputChip } from '@/components/expressiveness/chip'
import { CircularProgress } from '@/components/expressiveness/circular-progress'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/expressiveness/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/expressiveness/dropdown-menu'
import { ExtendedFab, Fab } from '@/components/expressiveness/fab'
import {
  FabMenu,
  FabMenuContent,
  FabMenuItem,
  FabMenuTrigger,
} from '@/components/expressiveness/fab-menu'
import { Icon } from "whatever-expressive-core"
import { Label } from '@/components/expressiveness/label'
import { LoadingIndicator } from '@/components/expressiveness/loading-indicator'
import { NavigationBar, NavigationBarItem } from '@/components/expressiveness/navigation'
import { Progress, ProgressLabel, ProgressValue } from '@/components/expressiveness/progress'
import { RadioGroup, RadioGroupItem } from '@/components/expressiveness/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/expressiveness/select'
import { Slider } from '@/components/expressiveness/slider'
import { toast } from '@/components/expressiveness/sonner'
import { SplitButton } from '@/components/expressiveness/split-button'
import { Switch } from '@/components/expressiveness/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/expressiveness/tabs'
import { TextField } from '@/components/expressiveness/text-field'
import { FloatingToolbar } from '@/components/expressiveness/toolbar'
import { Toggle } from '@/components/expressiveness/toggle'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/expressiveness/tooltip'

import { Demo, Row } from './demo'
import { VariantDemos } from './variant-demos'

function ButtonDemo() {
  return (
    <Demo title="Buttons" description="Press one: its corners morph on a spring.">
      <Row>
        <Button>Filled</Button>
        <Button variant="tonal">Tonal</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
      </Row>
      <Row>
        <Button size="xs">Small</Button>
        <Button size="md">
          <Icon name="send" />
          Medium
        </Button>
        <Button size="md" shape="square" variant="tonal">
          Square
        </Button>
        <Button disabled>Disabled</Button>
      </Row>
      <ButtonGroup variant="standard" aria-label="Playback">
        <Button variant="tonal" size="icon-md" aria-label="Previous">
          <Icon name="skip_previous" fill />
        </Button>
        <Button size="icon-md" width="wide" aria-label="Play">
          <Icon name="play_arrow" fill />
        </Button>
        <Button variant="tonal" size="icon-md" aria-label="Next">
          <Icon name="skip_next" fill />
        </Button>
      </ButtonGroup>
    </Demo>
  )
}

function SplitButtonDemo() {
  const [open, setOpen] = useState(false)
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <SplitButton
        open={open}
        renderTrailing={(button) => <DropdownMenuTrigger render={button} />}
      >
        <Icon name="edit" size={20} />
        Edit
      </SplitButton>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuItem>Share</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function InputDemo() {
  return (
    <Demo title="Text fields" description="Labels float once a field has focus.">
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        leadingIcon={<Icon name="mail" />}
        supportingText="We only use this to sign you in."
      />
      <TextField variant="filled" label="Amount" prefix="$" inputMode="decimal" />
      <TextField
        label="Username"
        defaultValue="a b"
        error
        errorText="Remove the space."
      />
      <TextField label="Message" multiline rows={3} />
      <div className="flex flex-col gap-0.5">
        <TextField variant="filled" connected="first" label="First name" />
        <TextField variant="filled" connected="middle" label="Last name" />
        <TextField variant="filled" connected="last" label="Email" type="email" />
      </div>
    </Demo>
  )
}

function SliderDemo() {
  const [volume, setVolume] = useState(40)
  return (
    <Demo title="Sliders" description="Single value, range, and disabled.">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-title-small">
          <span>Volume</span>
          <span className="text-on-surface-variant tabular-nums">{volume}%</span>
        </div>
        <Slider
          aria-label="Volume"
          showValueLabel
          value={[volume]}
          onValueChange={(value) => setVolume([value].flat()[0])}
        />
      </div>
      <Slider
        defaultValue={[20, 70]}
        getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
      />
      <Slider aria-label="Unavailable" defaultValue={[60]} disabled />
    </Demo>
  )
}

function SelectionDemo() {
  return (
    <Demo title="Selection" description="Checkbox, radio, and switch.">
      <div className="flex flex-col gap-3">
        <Label>
          <Checkbox defaultChecked /> Accept terms
        </Label>
        <Label>
          <Checkbox indeterminate /> Some selected
        </Label>
      </div>
      <RadioGroup defaultValue="monthly" aria-label="Billing period">
        <Label>
          <RadioGroupItem value="monthly" /> Monthly
        </Label>
        <Label>
          <RadioGroupItem value="yearly" /> Yearly
        </Label>
      </RadioGroup>
      <div className="flex flex-col gap-3">
        <Label>
          <Switch defaultChecked icons /> Notifications
        </Label>
        <Label>
          <Switch /> Airplane mode
        </Label>
      </div>
    </Demo>
  )
}

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
]

function PickerDemo() {
  const [cities, setCities] = useState(['Lisbon', 'Porto', 'Faro'])
  return (
    <Demo title="Select and chips" description="Pick, filter, and remove.">
      <Select items={frameworks} defaultValue="react">
        <SelectTrigger label="Framework" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {frameworks.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-4">
        <Chip icon="event">Add to calendar</Chip>
        <FilterChip defaultPressed>Nearby</FilterChip>
        <FilterChip>Open now</FilterChip>
      </div>
      {cities.length > 0 && (
        <Row>
          {cities.map((city) => (
            <InputChip
              key={city}
              onRemove={() => setCities((all) => all.filter((c) => c !== city))}
            >
              {city}
            </InputChip>
          ))}
        </Row>
      )}
    </Demo>
  )
}

function OverlayDemo() {
  return (
    <Demo title="Overlays" description="Dialog, menu, tooltip, and snackbar.">
      <Row>
        <Dialog>
          <DialogTrigger render={<Button variant="tonal" />}>Dialog</DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Publish changes?</DialogTitle>
              <DialogDescription>
                Everyone with access will see the new version.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="text" />}>Cancel</DialogClose>
              <DialogClose render={<Button variant="text" />}>Publish</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <SplitButtonDemo />
        <Tooltip>
          <TooltipTrigger render={<Button variant="outlined" />}>
            Tooltip
          </TooltipTrigger>
          <TooltipContent>Shown on hover and focus</TooltipContent>
        </Tooltip>
        <Button
          variant="outlined"
          onClick={() =>
            toast('Conversation archived', {
              action: { label: 'Undo', onClick: () => toast('Restored') },
            })
          }
        >
          Snackbar
        </Button>
      </Row>
    </Demo>
  )
}

function ProgressDemo() {
  return (
    <Demo title="Progress" description="Wavy for emphasis, flat for quiet.">
      <Progress value={64} variant="wavy">
        <ProgressLabel>Uploading</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress aria-label="Flat progress" value={40} />
      <Row>
        <LoadingIndicator aria-label="Loading" />
        <LoadingIndicator variant="contained" aria-label="Loading" />
        <CircularProgress aria-label="Circular progress" value={70} variant="wavy" />
      </Row>
    </Demo>
  )
}

function FabDemo() {
  return (
    <Demo title="FAB" description="The main action on a screen.">
      <Row>
        <Fab size="sm" color="secondary-container" aria-label="Add">
          <Icon name="add" />
        </Fab>
        <Fab color="tertiary-container" aria-label="Edit">
          <Icon name="edit" />
        </Fab>
        <ExtendedFab icon={<Icon name="edit" />}>Compose</ExtendedFab>
      </Row>
      <div className="flex justify-end">
        <FabMenu>
          <FabMenuContent>
            <FabMenuItem icon={<Icon name="mail" />}>Mail</FabMenuItem>
            <FabMenuItem icon={<Icon name="event" />}>Event</FabMenuItem>
            <FabMenuItem icon={<Icon name="task_alt" />}>Task</FabMenuItem>
          </FabMenuContent>
          <FabMenuTrigger />
        </FabMenu>
      </div>
    </Demo>
  )
}

const destinations = [
  { icon: 'home', label: 'Home' },
  { icon: 'search', label: 'Search' },
  { icon: 'notifications', label: 'Alerts', badge: 3 },
  { icon: 'person', label: 'Profile' },
]

function NavigationDemo() {
  const [active, setActive] = useState('Home')
  return (
    <Demo title="Navigation" description="Bar, tabs, and floating toolbar.">
      <NavigationBar aria-label="Example" className="rounded-lg">
        {destinations.map((destination) => (
          <NavigationBarItem
            key={destination.label}
            {...destination}
            active={active === destination.label}
            onClick={() => setActive(destination.label)}
          />
        ))}
      </NavigationBar>
      <Tabs defaultValue="flights">
        <TabsList variant="primary">
          <TabsTrigger value="flights">Flights</TabsTrigger>
          <TabsTrigger value="trips">Trips</TabsTrigger>
          <TabsTrigger value="explore">Explore</TabsTrigger>
        </TabsList>
        <TabsContent value="flights">Find your next flight.</TabsContent>
        <TabsContent value="trips">See the trips you booked.</TabsContent>
        <TabsContent value="explore">Look for somewhere new.</TabsContent>
      </Tabs>
      <FloatingToolbar
        aria-label="Formatting"
        variant="vibrant"
        className="self-start"
      >
        <Toggle aria-label="Bold" defaultPressed>
          <Icon name="format_bold" />
        </Toggle>
        <Toggle aria-label="Italic">
          <Icon name="format_italic" />
        </Toggle>
        <Toggle aria-label="Underline">
          <Icon name="format_underlined" />
        </Toggle>
      </FloatingToolbar>
    </Demo>
  )
}

function ContentDemo() {
  return (
    <Demo title="Content" description="Alert, badge, avatar, and accordion.">
      <Alert variant="tertiary">
        <Icon name="info" />
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>Reload to get the latest version.</AlertDescription>
      </Alert>
      <Row>
        <Avatar>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Badge>New</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">Archived</Badge>
        <Badge variant="destructive">Failed</Badge>
      </Row>
      <Accordion defaultValue={['shipping']}>
        <AccordionItem value="shipping">
          <AccordionTrigger>How long is shipping?</AccordionTrigger>
          <AccordionContent>Usually three to five days.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Can I return an item?</AccordionTrigger>
          <AccordionContent>Yes, within 30 days.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Demo>
  )
}

export function Demos() {
  return (
    <div className="gap-4 md:columns-2 xl:columns-3">
      <ButtonDemo />
      <InputDemo />
      <SliderDemo />
      <SelectionDemo />
      <PickerDemo />
      <OverlayDemo />
      <ProgressDemo />
      <NavigationDemo />
      <FabDemo />
      <ContentDemo />
      <VariantDemos />
    </div>
  )
}
