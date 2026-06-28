use axum::{
    routing::get,
    Router, Json, response::IntoResponse,
};
use tower_http::cors::{CorsLayer, Any};
use serde::{Deserialize, Serialize};

#[derive(Serialize)]
struct HealthResponse { status: String, service: String, version: String }
#[derive(Serialize)]
struct RootResponse { service: String, version: String, description: String, endpoints: Vec<String> }
#[derive(Serialize)]
struct Artwork { id: String, title: String, artist: String, year: String, thumbnail: String, full_url: String, style: String }
#[derive(Serialize)]
struct ArtListResponse { artworks: Vec<Artwork>, total: usize }

async fn health() -> impl IntoResponse {
    Json(HealthResponse { status: "healthy".into(), service: "artvee".into(), version: "0.1.0".into() })
}

async fn root() -> impl IntoResponse {
    Json(RootResponse {
        service: "artvee".into(), version: "0.1.0".into(),
        description: "Free hi-res public-domain art".into(),
        endpoints: vec!["GET /health".into(), "GET /art?q=search".into(), "GET /art/:id".into()],
    })
}

async fn search_art(axum::extract::Query(params): axum::extract::Query<std::collections::HashMap<String, String>>) -> impl IntoResponse {
    let artworks = vec![
        Artwork { id: "1".into(), title: "Starry Night".into(), artist: "Vincent van Gogh".into(), year: "1889".into(), thumbnail: "/art/1/thumb.jpg".into(), full_url: "/art/1/full.jpg".into(), style: "Post-Impressionism".into() },
        Artwork { id: "2".into(), title: "The Great Wave".into(), artist: "Katsushika Hokusai".into(), year: "1831".into(), thumbnail: "/art/2/thumb.jpg".into(), full_url: "/art/2/full.jpg".into(), style: "Ukiyo-e".into() },
    ];
    Json(ArtListResponse { artworks, total: artworks.len() })
}

async fn get_artwork(axum::extract::Path(id): axum::extract::Path<String>) -> impl IntoResponse {
    Json(Artwork {
        id: id.clone(), title: "Artwork".into(), artist: "Artist".into(), year: "1900".into(),
        thumbnail: format!("/art/{}/thumb.jpg", id), full_url: format!("/art/{}/full.jpg", id), style: "Classic".into(),
    })
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let cors = CorsLayer::new().allow_origin(Any).allow_methods(Any).allow_headers(Any);
    let app = Router::new()
        .route("/", get(root)).route("/health", get(health))
        .route("/art", get(search_art)).route("/art/:id", get(get_artwork))
        .layer(cors);
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await.unwrap();
    tracing::info!("artvee backend running on port 3001");
    axum::serve(listener, app).await.unwrap();
}
