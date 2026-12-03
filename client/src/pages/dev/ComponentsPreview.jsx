// Dev-only page: every UI primitive in every state. Route: /dev/components (excluded from production builds).
import { useState } from "react";
import { Search, Plus, MoreHorizontal, Pencil, Trash2, UserX, SlidersHorizontal } from "lucide-react";
import {
  Button, Input, Select, Badge, Avatar, Card, CardHeader, CardBody, Skeleton,
  Tabs, TabsList, TabsTrigger, TabsContent, Dialog,
  DropdownMenu, DropdownItem, DropdownSeparator, DropdownLabel, Popover, Tooltip,
} from "../../components/ui";
import styles from "./ComponentsPreview.module.css";

const roleOptions = [
  { value: "employee", label: "Employee" },
  { value: "manager", label: "Manager" },
];

// Which states apply to which component (n/a = it genuinely does not exist for that component).
const MATRIX = [
  ["Button", "yes", "yes", "yes", "yes", "yes", "yes", "n/a", "n/a"],
  ["Input", "yes", "yes", "yes", "n/a", "yes", "yes", "n/a", "yes"],
  ["Select", "yes", "yes", "yes", "n/a", "yes", "n/a", "yes (no options)", "yes"],
  ["Badge / Avatar", "yes", "n/a", "n/a", "n/a", "n/a", "n/a", "Avatar: initials fallback", "n/a"],
  ["Card", "yes", "yes (interactive)", "yes (interactive)", "yes (interactive)", "n/a", "see Skeleton", "n/a", "n/a"],
  ["Tabs", "yes", "yes", "yes", "n/a", "yes", "n/a", "n/a", "n/a"],
  ["Dialog", "yes", "n/a", "yes (trap + return)", "n/a", "n/a", "buttons", "n/a", "yes (banner)"],
  ["DropdownMenu", "yes", "yes", "yes", "n/a", "yes (item)", "n/a", "yes (no actions)", "n/a"],
  ["Popover / Tooltip", "yes", "n/a", "yes", "n/a", "n/a", "n/a", "n/a", "n/a"],
  ["Skeleton", "n/a (it IS the loading state)", "n/a", "n/a", "n/a", "n/a", "yes", "n/a", "n/a"],
];

function Section({ title, note, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{title}</h2>
      {note && <p className={styles.note}>{note}</p>}
      <div className={styles.panel}>{children}</div>
    </section>
  );
}

export default function ComponentsPreview() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dialogError, setDialogError] = useState("");
  const [email, setEmail] = useState("not-an-email");
  const [picked, setPicked] = useState("");

  const failSave = () => {
    setSaving(true); setDialogError("");
    setTimeout(() => { setSaving(false); setDialogError("Could not save changes. Please try again."); }, 900);
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.h1}>UI components</h1>
        <p className={styles.note}>Dev preview. Hover, press Tab to see focus rings, and use Enter/Space/arrows/Esc to try keyboard use.</p>
      </header>

      <Section title="State coverage" note="Which of the required states exist for each component. n/a = does not apply to that component.">
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr>{["Component", "Default", "Hover", "Focus-visible", "Active", "Disabled", "Loading", "Empty", "Error"].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{MATRIX.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section title="Button" note="Variants x sizes, then disabled, loading, icon-only (needs aria-label) and tooltip.">
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className={styles.row}>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
        <div className={styles.row}>
          <Button variant="primary" disabled>Disabled</Button>
          <Button disabled>Disabled</Button>
          <Button variant="primary" loading>Saving</Button>
          <Button loading>Loading</Button>
          <Button variant="danger" loading>Deleting</Button>
          <Button variant="primary"><Plus size={16} aria-hidden="true" /> New client</Button>
          <Tooltip content="Search"><Button iconOnly variant="ghost" aria-label="Search"><Search size={16} aria-hidden="true" /></Button></Tooltip>
        </div>
      </Section>

      <Section title="Input" note="Default, with icon, hint, error (type to fix it), disabled, loading.">
        <div className={styles.grid}>
          <Input label="Full name" placeholder="Ada Lovelace" />
          <Input label="Search" icon={Search} placeholder="Search clients" />
          <Input label="Password" type="password" hint="At least 8 characters." required />
          <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={email.includes("@") ? undefined : "Enter a valid email address"} />
          <Input label="Username" value="locked-user" disabled readOnly />
          <Input label="Checking username" loading defaultValue="azeem" />
        </div>
      </Section>

      <Section title="Select" note="Native select, styled. Placeholder, error, disabled and empty-options states.">
        <div className={styles.grid}>
          <Select label="Role" options={roleOptions} placeholder="Choose a role" value={picked} onChange={(e) => setPicked(e.target.value)} />
          <Select label="Role" options={roleOptions} defaultValue="" placeholder="Choose a role" error="Role is required" />
          <Select label="Role" options={roleOptions} defaultValue="manager" disabled />
          <Select label="Manager" options={[]} emptyText="No managers yet" />
        </div>
      </Section>

      <Section title="Badge and Avatar" note="Status and priority use semantic variants; color is always paired with text.">
        <div className={styles.row}>
          <Badge>Todo</Badge><Badge variant="accent" dot>In progress</Badge><Badge variant="info" dot>In review</Badge>
          <Badge variant="success" dot>Done</Badge><Badge variant="warning">High</Badge><Badge variant="danger">Urgent</Badge>
        </div>
        <div className={styles.row}>
          <Avatar name="Ada Lovelace" size="sm" /><Avatar name="Grace Hopper" /><Avatar name="Linus" size="lg" />
          <Avatar name="Broken Image" src="/does-not-exist.png" /><Avatar />
        </div>
      </Section>

      <Section title="Card" note="Static card, and an interactive one (hover, focus ring, Enter to activate).">
        <div className={styles.grid}>
          <Card>
            <CardHeader title="Acme Corp" description="Active since March" actions={<Badge variant="success" dot>Active</Badge>} />
            <CardBody>Three open tasks, next due Friday.</CardBody>
          </Card>
          <Card as="button" interactive type="button" onClick={() => {}}>
            <CardHeader title="Interactive card" description="Rendered as a button" />
            <CardBody>Tab here, then press Enter.</CardBody>
          </Card>
        </div>
      </Section>

      <Section title="Skeleton" note="Loading placeholder. The container carries aria-busy; the skeletons are hidden from screen readers.">
        <Card aria-busy="true">
          <CardBody>
            <div className={styles.row}><Skeleton width={32} height={32} radius="9999px" /><Skeleton width={160} height={16} /></div>
            <div className={styles.gap}><Skeleton lines={3} /></div>
          </CardBody>
        </Card>
      </Section>

      <Section title="Tabs" note="Arrow keys move between tabs, Home/End jump, content is a tabpanel.">
        <Tabs defaultValue="overview">
          <TabsList label="Client sections">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview content</TabsContent>
          <TabsContent value="tasks">Tasks content</TabsContent>
          <TabsContent value="activity">Activity content</TabsContent>
        </Tabs>
      </Section>

      <Section title="Dialog, DropdownMenu, Popover, Tooltip" note="Floating layers: the only things that get shadows.">
        <div className={styles.row}>
          <Dialog
            open={dialogOpen}
            onOpenChange={(o) => { setDialogOpen(o); if (!o) setDialogError(""); }}
            trigger={<Button variant="primary">Open dialog</Button>}
            title="Edit employee"
            description="Changes apply immediately."
            error={dialogError}
            footer={<>
              <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button variant="primary" loading={saving} onClick={failSave}>Save (fails on purpose)</Button>
            </>}
          >
            <Input label="Full name" defaultValue="Ada Lovelace" />
          </Dialog>

          <DropdownMenu trigger={<Button iconOnly variant="ghost" aria-label="Row actions"><MoreHorizontal size={16} aria-hidden="true" /></Button>}>
            <DropdownLabel>Employee</DropdownLabel>
            <DropdownItem icon={Pencil} onSelect={() => {}}>Edit</DropdownItem>
            <DropdownItem icon={UserX} disabled>Reassign (disabled)</DropdownItem>
            <DropdownSeparator />
            <DropdownItem icon={Trash2} danger onSelect={() => {}}>Deactivate</DropdownItem>
          </DropdownMenu>

          <DropdownMenu trigger={<Button>Empty menu</Button>} />

          <Popover label="Filters" trigger={<Button><SlidersHorizontal size={16} aria-hidden="true" /> Filters</Button>}>
            <Select label="Status" options={[{ value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} placeholder="Any" />
          </Popover>

          <Tooltip content="Appears on hover and on keyboard focus"><Button>Hover or focus me</Button></Tooltip>
        </div>
      </Section>
    </main>
  );
}
