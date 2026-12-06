/** @format */

import { getContacts } from "@/lib/actions/contacts";
import { Empty, PageHead } from "@/features/admin/ui/page-parts";
import { ContactsList } from "@/features/admin/ui/contacts-list";

export default async function AdminContactsPage() {
    const result = await getContacts();
    const contacts = result.data || [];

    return (
        <div className="space-y-16">
            <PageHead title="Enquiries" intro="Incoming project requests." />

            {contacts.length === 0 ? (
                <Empty>The inbox is empty.</Empty>
            ) : (
                <ContactsList contacts={contacts} />
            )}
        </div>
    );
}
