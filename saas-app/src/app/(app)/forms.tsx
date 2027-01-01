"use client";

import { useActionState, useState } from "react";
import {
  changePasswordAction,
  createLeadAction,
  createListingAction,
  createOrgAction,
  deleteOrgAction,
  createProjectAction,
  inviteMemberAction,
  requestEmailChangeAction,
  updateLeadAction,
  updateListingAction,
  updateNameAction,
  updateOrgAction,
} from "./actions";
import type { FormState } from "../(auth)/actions";
import {
  Alert,
  Button,
  Field,
  Input,
  PasswordInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";

const initial: FormState = {};

export function CreateProjectForm() {
  const [state, formAction, pending] = useActionState(createProjectAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Name" error={state.fieldErrors?.name}>
        <Input name="name" required maxLength={100} autoFocus />
      </Field>
      <Field label="Description (optional)" error={state.fieldErrors?.description}>
        <Input name="description" maxLength={500} />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create project"}
      </Button>
    </form>
  );
}

export function InviteMemberForm({ canInviteAdmins }: { canInviteAdmins: boolean }) {
  const [state, formAction, pending] = useActionState(inviteMemberAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Email" error={state.fieldErrors?.email}>
        <Input name="email" type="email" required />
      </Field>
      <Field label="Role" error={state.fieldErrors?.role}>
        <Select name="role" defaultValue="member">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="member">Member</SelectItem>
            {canInviteAdmins ? <SelectItem value="admin">Admin</SelectItem> : null}
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send invitation"}
      </Button>
    </form>
  );
}

export function DeleteOrgForm({ orgName }: { orgName: string }) {
  const [state, formAction, pending] = useActionState(deleteOrgAction, initial);
  const [value, setValue] = useState("");
  const matches = value === orgName;
  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field
        label={`Type "${orgName}" to confirm`}
        error={state.fieldErrors?.confirmName}
      >
        <Input
          name="confirmName"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          required
        />
      </Field>
      <Button type="submit" variant="danger" disabled={pending || !matches}>
        {pending ? "Deleting…" : "Delete organization forever"}
      </Button>
    </form>
  );
}

export function RenameOrgForm({ name }: { name: string }) {
  const [state, formAction, pending] = useActionState(updateOrgAction, initial);
  const [value, setValue] = useState(name);
  const dirty = value !== name;
  return (
    <form action={formAction} className="space-y-3">
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Organization name" error={state.fieldErrors?.name}>
        <Input
          name="name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          maxLength={100}
        />
      </Field>
      <Button type="submit" disabled={pending || !dirty}>
        {pending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}

export function CreateOrgForm({ autoFocus = false }: { autoFocus?: boolean }) {
  const [state, formAction, pending] = useActionState(createOrgAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Organization name" error={state.fieldErrors?.name}>
        <Input name="name" required maxLength={100} autoFocus={autoFocus} />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create organization"}
      </Button>
    </form>
  );
}

export function UpdateNameForm({ name }: { name: string | null }) {
  const [state, formAction, pending] = useActionState(updateNameAction, initial);
  const original = name ?? "";
  const [value, setValue] = useState(original);
  const dirty = value !== original;
  return (
    <form action={formAction} className="space-y-3">
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Display name" error={state.fieldErrors?.name}>
        <Input
          name="name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          maxLength={100}
        />
      </Field>
      <Button type="submit" disabled={pending || !dirty}>
        {pending ? "Saving…" : "Save name"}
      </Button>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePasswordAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      <Field label="Current password" error={state.fieldErrors?.currentPassword}>
        <PasswordInput name="currentPassword" autoComplete="current-password" required />
      </Field>
      <Field label="New password" error={state.fieldErrors?.newPassword}>
        <PasswordInput name="newPassword" minLength={10} autoComplete="new-password" required />
      </Field>
      <p className="text-xs text-muted-foreground">At least 10 characters. Other devices are signed out.</p>
      <Button type="submit" disabled={pending}>
        {pending ? "Changing…" : "Change password"}
      </Button>
    </form>
  );
}

export function ChangeEmailForm({ currentEmail, pendingEmail }: { currentEmail: string; pendingEmail: string | null }) {
  const [state, formAction, pending] = useActionState(requestEmailChangeAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      {pendingEmail ? (
        <Alert kind="error">
          A change to <strong>{pendingEmail}</strong> is pending — open the verification link we
          sent to that address to complete it.
        </Alert>
      ) : null}
      <Field label="New email" error={state.fieldErrors?.newEmail}>
        <Input name="newEmail" type="email" required autoComplete="email" />
      </Field>
      <Field label="Current password" error={state.fieldErrors?.currentPassword}>
        <PasswordInput name="currentPassword" autoComplete="current-password" required />
      </Field>
      <p className="text-xs text-muted-foreground">
        We send a verification link to the new address; the change takes effect when you open it.
      </p>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request email change"}
      </Button>
      <p className="text-xs text-muted-foreground">Current email: {currentEmail}</p>
    </form>
  );
}

// ── Portföy Avcısı forms ─────────────────────────────────────────────────────

export function ListingForm() {
  const [state, formAction, pending] = useActionState(createListingAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      <Field label="Başlık" error={state.fieldErrors?.title}>
        <Input name="title" required maxLength={200} autoFocus />
      </Field>
      <Field label="URL (opsiyonel)">
        <Input name="url" type="url" maxLength={500} />
      </Field>
      <Field label="Fiyat (opsiyonel)">
        <Input name="price" type="number" min={0} />
      </Field>
      <Field label="Durum">
        <Select name="status" defaultValue="active">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Aktif</SelectItem>
            <SelectItem value="sold">Satıldı</SelectItem>
            <SelectItem value="cancelled">İptal</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Detay (JSON, opsiyonel)">
        <Input name="detail" placeholder='{"il":"İstanbul","sehir":"Kadıköy"}' />
      </Field>
      <Button type="submit" disabled={pending}>{pending ? "Ekleniyor…" : "İlan ekle"}</Button>
    </form>
  );
}

export function ListingEditForm({ id }: { id: string }) {
  return (
    <form action={updateListingAction} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <Field label="Başlık"><Input name="title" required maxLength={200} /></Field>
      <Field label="URL"><Input name="url" type="url" maxLength={500} /></Field>
      <Field label="Fiyat"><Input name="price" type="number" min={0} /></Field>
      <Field label="Durum">
        <Select name="status" defaultValue="active">
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Aktif</SelectItem>
            <SelectItem value="sold">Satıldı</SelectItem>
            <SelectItem value="cancelled">İptal</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Detay (JSON)"><Input name="detail" /></Field>
      <Button type="submit">Kaydet</Button>
    </form>
  );
}

export function LeadForm({ listings: list = [] }: { listings?: { id: string; title: string | null }[] }) {
  const [state, formAction, pending] = useActionState(createLeadAction, initial);
  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert kind="error">{state.error}</Alert> : null}
      {state.success ? <Alert kind="success">{state.success}</Alert> : null}
      <Field label="Not" error={state.fieldErrors?.note}>
        <Input name="note" required maxLength={1000} autoFocus />
      </Field>
      <Field label="İlan (opsiyonel)">
        <Select name="listingId" defaultValue="">
          <SelectTrigger className="w-full"><SelectValue placeholder="—" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">—</SelectItem>
            {list.map((l) => <SelectItem key={l.id} value={l.id}>{l.title ?? "(isimsiz)"}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Durum">
        <Select name="status" defaultValue="new">
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="new">Yeni</SelectItem>
            <SelectItem value="contacted">Temas</SelectItem>
            <SelectItem value="deal">Anlaşma</SelectItem>
            <SelectItem value="closed">Tamamlandı</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit" disabled={pending}>{pending ? "Ekleniyor…" : "Lead ekle"}</Button>
    </form>
  );
}
