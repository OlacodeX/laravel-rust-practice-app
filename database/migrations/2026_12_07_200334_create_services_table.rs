use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("services", |table| {
            table.id();
            table.string("name");
            table.text("description");
            table.integer("duration_minutes");
            table.big_integer("price_cents");
            table.string("status").default("active");
            table.timestamps();
        })
        .await
}
