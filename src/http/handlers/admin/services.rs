use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Service, ServiceStatus, User};
use crate::policies::{AdminPolicy, ServicePolicy};

#[laravel::input(fills = Service)]
#[validate(authorize(ServicePolicy::create))]
pub struct Store {
    #[validate(required, max_length(255))]
    name: String,
    #[validate(required)]
    description: String,
    #[validate(required, min_value(1))]
    duration_minutes: i64,
    #[validate(required, min_value(0))]
    price_cents: i64,
}

#[laravel::input(fills = Service)]
#[validate(authorize(ServicePolicy::update, route("service")))]
pub struct Update {
    #[validate(required, max_length(255))]
    name: String,
    #[validate(required)]
    description: String,
    #[validate(required, min_value(1))]
    duration_minutes: i64,
    #[validate(required, min_value(0))]
    price_cents: i64,
}

pub async fn index(user: Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(AdminPolicy::view_dashboard, ()).await?;

    let services = Service::query()
        .order_by(Service::created_at.desc())
        .paginate(15)
        .await?;

    Ok(inertia::render(
        "admin/services/Index",
        props! { "services" => services },
    ))
}

pub async fn create(user: Authenticated<User>) -> laravel::Result<Page> {
    user.authorize(ServicePolicy::create, ()).await?;

    Ok(inertia::render("admin/services/Create", props! {}))
}

pub async fn store(Valid(form): Valid<Store>) -> laravel::Result<Redirect> {
    create!(Service { ..form }).await?;

    Ok(redirect!(index))
}

pub async fn edit(user: Authenticated<User>, service: Service) -> laravel::Result<Page> {
    user.authorize(ServicePolicy::update, &service).await?;

    Ok(inertia::render(
        "admin/services/Edit",
        props! { "service" => &service },
    ))
}

pub async fn update(
    mut service: Service,
    Valid(form): Valid<Update>,
) -> laravel::Result<Redirect> {
    update!(service { ..form }).await?;

    Ok(redirect!(index))
}

pub async fn destroy(
    user: Authenticated<User>,
    mut service: Service,
) -> laravel::Result<Redirect> {
    user.authorize(ServicePolicy::delete, &service).await?;

    update!(service { status: ServiceStatus::Archived }).await?;

    Ok(redirect!(index))
}