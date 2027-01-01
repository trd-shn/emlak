import { and, desc, eq, ilike, isNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { listings } from "@/lib/db/schema";
import { requireOrg } from "@/lib/tenancy";
import { deleteListingAction } from "../actions";
import { Card } from "@/components/ui";
import { ConfirmSubmit } from "@/components/confirm-button";
import { ListingForm, ListingEditForm } from "../forms";

export const metadata = { title: "İlanlar" };

export default async function IlanlarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { org } = await requireOrg();
  const { q } = await searchParams;

  const conditions = [
    eq(listings.organizationId, org.id),
    isNull(listings.deletedAt),
  ];
  if (q) conditions.push(ilike(listings.title, `%${q}%`));

  const rows = await db
    .select()
    .from(listings)
    .where(and(...conditions))
    .orderBy(desc(listings.createdAt));

  const statusLabels: Record<string, string> = {
    active: "Aktif",
    sold: "Satıldı",
    cancelled: "İptal",
    archived: "Arşiv",
  };

  return (
    <div className="space-y-6">
      <Card title="İlan ekle">
        <ListingForm />
      </Card>

      <Card title={q ? `Arama: "${q}"` : "Tüm ilanlar"}>
        <form className="mb-4">
          <input
            type="search"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Başlığa göre ara…"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </form>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">Henüz ilan yok.</p>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((l) => (
              <li key={l.id} className="flex flex-col gap-3 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{l.title ?? "(isimsiz)"}</span>
                    <span className="text-xs text-muted-foreground">
                      {l.price != null ? `${Number(l.price).toLocaleString("tr-TR")} TL · ` : ""}
                      {l.source} · {new Date(l.createdAt).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                    {statusLabels[l.status] ?? l.status}
                  </span>
                </div>
                {l.url ? (
                  <a href={l.url} target="_blank" rel="noreferrer" className="text-xs text-primary">
                    ilanı görüntüle →
                  </a>
                ) : null}
                <div className="flex gap-2">
                  <details className="rounded-md border border-border p-2">
                    <summary className="cursor-pointer text-sm">Düzenle</summary>
                    <div className="mt-2 max-w-md">
                      <ListingEditForm id={l.id} />
                    </div>
                  </details>
                  <form action={deleteListingAction}>
                    <input type="hidden" name="id" value={l.id} />
                    <ConfirmSubmit>Sil (arşivle)</ConfirmSubmit>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
