// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    println!("Capture Kit desktop scaffold — run via tauri after rustup install");
}
