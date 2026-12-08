use laravel::auth::policy;

use crate::models::{Role, User};

pub struct AdminPolicy;

#[policy]
impl AdminPolicy {
    pub fn view_dashboard(user: &User) -> bool {
        user.role == Role::Admin
    }
}