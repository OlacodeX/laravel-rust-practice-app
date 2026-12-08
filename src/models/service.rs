use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum ServiceStatus {
    Active,
    Archived,
}

#[model]
pub struct Service {
    pub id: u64,
    pub name: String,
    pub description: String,
    pub duration_minutes: i64,
    pub price_cents: i64,
    #[default]
    pub status: ServiceStatus,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Service)]
pub struct ServiceFactory;

impl ServiceFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Service> {
        create!(Service {
            name: fake.sentence(),
            description: fake.paragraph(),
            duration_minutes: 30,
            price_cents: 2500,
            status: ServiceStatus::Active,
        })
    }

    pub fn archived(self) -> Self {
        self.state(|service, _| service.status(ServiceStatus::Archived))
    }
}