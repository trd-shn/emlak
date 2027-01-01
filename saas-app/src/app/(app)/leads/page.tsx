import { and, desc, eq, not, isNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { leads, listings } from "@/lib/db/schema";
import { requireOrg } from "@/lib/tenancy";
import { deleteLeadAction } from "../actions";
import { Card } from "@/components/ui";
import { ConfirmSubmit } from "@/components/confirm-button";
import { LeadForm } from "../forms";

export const metadata = { title: "Lead Takip" };

export default async function LeadsPage() {
  const { org } = await requireOrg();

  const [rows, activeListings] = await Promise.all([
    db
      .select({ id: leads.id, note: leads.note, status: leads.status, createdAt: leads.createdAt, listingTitle: listings.title })
      .from(leads)
      .leftJoin(listings, eq(leads.listingId, listings.id))
      .where(and(eq(leads.organizationId, org.id), isNull(leads.deletedAt)))
      .orderBy(desc(leads.createdAt)),
    db
      .select({ id: listings.id, title: listings.title })
      .from(listings)
      .where(and(eq(listings.organizationId, org.id), isNull(listings.deletedAt))),
  ]);

  const statusLabels: Record<string, string> = {
    new: "Yeni",
    contacted: "Temas",
    deal: "Anlaşma",
    closed: "Tamamlandı",
    archived: "Arşiv",
  };

  return (
    <div className="space-y-6">
      <Card title="Lead ekle">
        <LeadForm listings={activeListings} />
      </Card>

      <Card title="Lead'ler">
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">Henüz lead yok.</p>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{l.note}</span>
                  <span className="text-xs text-muted-foreground">
                    {l.listingTitle ?? "—"} · {new Date(l.createdAt).toLocaleDateString("tr-TR")}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                    {statusLabels[l.status] ?? l.status}
                  </span>
                  <form action={deleteLeadAction}>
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
