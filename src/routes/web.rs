use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{auth, welcome};
use crate::http::handlers::admin::services;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::login::show_login);
        route.post("/login", auth::login::login);
        route.get("/register", auth::register::show_sign_up);
        route.post("/register", auth::register::sign_up);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", auth::dashboard::show);
        route.post("/logout", auth::logout::logout);
    });

    
    route
        .prefix("/admin")
        .middleware(Authenticate)
        .group(|route| {
            resource!(services);
        });
    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
