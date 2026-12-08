---
name: auth-and-authorization
description: Implements authentication, login flows, session/request guards, policies, and permission checks in Laravel for Rust. Use when working on login, registration, logout, protected routes, policies, email verification, password resets, or social login.
---

# Authentication & Authorization

Consult the installed framework docs (locate via `.agents/skills/writing-laravel-rust-apps/scripts/docs-path.sh`) for complete details: `authentication.md`, `authorization.md`, `passwords.md`, `verification.md`, and `social-login.md`.

## Authentication

- Your user model derives `Authenticatable` (wired to the session guard in `src/app.rs` via `auth.session::<model::Users<User>>()`).
- Neither `PasswordHash` nor `RememberToken` implements `Serialize`, so always annotate both with `#[serde(skip)]` on `User`—this prevents secrets from leaking into Inertia props or JSON responses.
- Mark core auth page handlers with `#[laravel::auth::page(...)]` (e.g., `#[laravel::auth::page(login)]`) only for the pages your app uses so guest redirects, password resets, and email verification links resolve to the right routes.
- Extract the signed-in user in handlers with `Authenticated(user): Authenticated<User>` (or `Auth<User>` and `auth.user().await?` when guests are allowed). Protect route groups with auth middleware—don't hand-roll session checks inside handlers.
- Register one session guard for one `User` type. Represent roles (like admin) on `User` and check them in policies rather than adding extra guards.
- Apply rate limiting to login, password reset, and verification endpoints.

## Authorization & Policies

- Authentication is not authorization, and validation is not authorization—always check permissions explicitly on protected actions. Prefer `404` over `403` when cross-tenant isolation should not reveal whether a record exists.
- Define policies by applying `#[policy]` to an `impl` block on a unit struct in `src/policies/`, the directory `structure.md` assigns to authorization policies. `authorization.md` places the example in `src/policies/post.rs`, declares `pub mod policies` in `src/lib.rs`, and re-exports the policy from `src/policies/mod.rs`. Handlers import that re-export (`crate::policies::PostPolicy`). Abilities that do not belong to a model, such as viewing an admin screen, get their own policy (`AdminPolicy`). Admin roles stay a column on `User` and are checked in a policy.
- Every function inside a `#[policy]` block is treated as an ability—put private helper functions in a separate `impl PostPolicy` block without `#[policy]`.
- Return `bool` for standard checks or `Access` (`Access::allow()` / `Access::deny("...")`) when you need a custom denial message.
- Check abilities with `user.authorize(PostPolicy::update, &post).await?` (passing the policy method directly so names and types are verified at compile time), or authorize directly on a `#[laravel::input]` struct via `ValidatesRequest::authorize`.

```rust
// src/lib.rs
pub mod policies;

// src/policies/mod.rs
mod post;

pub use post::PostPolicy;

// src/policies/post.rs
use laravel::auth::policy;

use crate::models::{Post, User};

pub struct PostPolicy;

#[policy]
impl PostPolicy {
    pub fn update(user: &User, post: &Post) -> bool {
        user.id == post.user_id
    }

    pub fn delete(user: &User, post: &Post) -> bool {
        user.id == post.user_id
    }
}
```
