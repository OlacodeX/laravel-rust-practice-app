// This file specifies all handlers, basically imports them.
// ifr you have a subfolder rhar groups set of handlers, it is the folder name that will be here. I did this with auth. then the subfolder will have it's own mod.rs that will now import it's own set of handlers.
pub mod admin;
pub mod auth;
pub mod welcome;
