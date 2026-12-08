use laravel::auth::policy;

use crate::models::{Role, Service, User};

pub struct ServicePolicy;

#[policy]
impl ServicePolicy {
    fn before(user: &User) -> Option<bool> {
        (user.role == Role::Admin).then_some(true)
    }

    pub fn view_any(_user: &User) -> bool {
        true
    }

    pub fn view(_user: &User, _service: &Service) -> bool {
        true
    }

    pub fn create(_user: &User) -> bool {
        false
    }

    pub fn update(_user: &User, _service: &Service) -> bool {
        false
    }

    pub fn delete(_user: &User, _service: &Service) -> bool {
        false
    }
}