fn main() {
    if std::env::var("TARGET").unwrap() == "wasm32-unknown-unknown" {
        println!("cargo:rustc-cfg=wasm_js");
        println!("cargo:rustc-cfg=getrandom_backend=\"js\"");
    }
}

