use app::models::{Service, User};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn an_admin_can_create_a_service(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.post("/admin/services")
        .acting_as(&admin)
        .form([
            ("name", "Haircut"),
            ("description", "A cut and style"),
            ("duration_minutes", "30"),
            ("price_cents", "2500"),
        ])
        .await
        .assert_redirect_to("/admin/services");

    app.assert_database_has(
        "services",
        json!({
            "name": "Haircut",
            "duration_minutes": 30,
            "price_cents": 2500,
            "status": "active",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn an_admin_can_archive_a_service(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let service = create!(Service::factory() {
        name: "Haircut",
    })
    .await?;

    app.delete(format!("/admin/services/{}", service.id))
        .acting_as(&admin)
        .await
        .assert_redirect_to("/admin/services");

    app.assert_database_has(
        "services",
        json!({
            "id": service.id,
            "status": "archived",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_customer_cannot_open_admin_services(app: Application) -> laravel::Result<()> {
    let customer = User::factory().create().await?;

    app.get("/admin/services")
        .acting_as(&customer)
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn a_guest_is_sent_to_login(app: Application) -> laravel::Result<()> {
    app.get("/admin/services").await.assert_redirect_to("/login");

    Ok(())
}