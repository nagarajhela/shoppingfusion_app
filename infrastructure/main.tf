# ==============================================================================
# SHOPFUSION OS: PRODUCTION CLOUD INFRASTRUCTURE (GCP / GKE)
# ==============================================================================
# Provisions the physical Kubernetes clusters, Redis caching layers, and Networking.

terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
  }
  backend "gcs" {
    bucket = "shopfusion-tf-state-prod"
    prefix = "terraform/state"
  }
}

provider "google" {
  project = "shopfusion-global-prod"
  region  = "us-central1"
}

# 1. Google Kubernetes Engine (GKE) Cluster - Autopilot
resource "google_container_cluster" "primary" {
  name     = "shopfusion-gke-prod"
  location = "us-central1"
  
  # Enable Autopilot for hands-off node management and automatic scaling
  enable_autopilot = true

  release_channel {
    channel = "STABLE"
  }

  network    = google_compute_network.vpc.name
  subnetwork = google_compute_subnetwork.subnet.name

  # Security: Private Cluster (Nodes do not have public IPs)
  private_cluster_config {
    enable_private_nodes    = true
    enable_private_endpoint = false
    master_ipv4_cidr_block  = "172.16.0.0/28"
  }
}

# 2. VPC Network setup
resource "google_compute_network" "vpc" {
  name                    = "shopfusion-vpc"
  auto_create_subnetworks = false
}

resource "google_compute_subnetwork" "subnet" {
  name          = "shopfusion-subnet"
  region        = "us-central1"
  network       = google_compute_network.vpc.name
  ip_cidr_range = "10.0.0.0/16"
}

# 3. MemoryDB (Managed Redis) for Edge Caching & Swarm State
resource "google_redis_instance" "cache" {
  name           = "shopfusion-redis-prod"
  tier           = "STANDARD_HA" # High Availability with failover
  memory_size_gb = 16
  
  location_id             = "us-central1-a"
  alternative_location_id = "us-central1-b"

  authorized_network = google_compute_network.vpc.id
  redis_version      = "REDIS_6_X"
}

# 4. Cloudflare DNS & Edge Routing (Requires Cloudflare Token)
# resource "cloudflare_record" "shopfusion_api" {
#   zone_id = var.cloudflare_zone_id
#   name    = "api"
#   value   = google_container_cluster.primary.endpoint
#   type    = "A"
#   proxied = true
# }
