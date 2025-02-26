# packer {
#   required_plugins {
#     googlecompute = {
#       version = "> 1.1.2"
#       source  = "github.com/hashicorp/googlecompute"
#     }
#   }
# }
# source "googlecompute" "google-image" {
#   project_id              = var.gcp_project_id
#   source_image_family     = "ubuntu-2204-lts"
#   source_image_project_id = ["ubuntu-os-cloud"]
#   image_name              = "google-mi-{{timestamp}}"
#   machine_type            = var.machine_type
#   region                  = var.gcp_region
#   zone                    = "${var.gcp_region}-${var.gcp_zone}"
#   ssh_username            = var.ssh_username
#   service_account_email   = var.service_account_email
# }

# build {
#   sources = [
#     # "source.amazon-ebs.aws_image",
#     "source.googlecompute.google-image"
#   ]
#   #  Updating OS
#   provisioner "shell" {
#     inline = [
#       "sudo apt update -y",
#       "sudo apt upgrade -y"
#     ]
#   }

#   # Install System Dependencies 
#   provisioner "shell" {
#     inline = [
#       "export DEBIAN_FRONTEND=noninteractive",
#       "sudo apt update -y",
#       "sudo apt install -y --no-install-recommends apt-utils", # Ensures faster package installs
#       "sudo apt install -y --no-install-recommends postgresql postgresql-contrib unzip",
#       "curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -",
#       "sudo apt install -y --no-install-recommends nodejs",
#     ]
#   }

#   # Execute the user script
#   provisioner "shell" {
#     script = "./scripts/user"
#   }


#   # webapp application
#   provisioner "file" {
#     source      = var.webapp_path
#     destination = "/tmp/webapp.zip"
#   }

#   provisioner "shell" {
#     script = "./scripts/file_extract"
#   }

#   provisioner "shell" {
#     script = "./scripts/db_bash"
#     environment_vars = [
#       "DB_PASSWORD=${var.db_password}",
#       "DB_NAME=${var.db_name}",
#       "HOST=${var.db_host}",
#       "PORT=${var.db_port}",
#       "APPORT=${var.apport}",
#       "USERNAME=${var.db_username}",
#     ]
#   }

#   provisioner "file" {
#     source      = "config/webapp.service"
#     destination = "/tmp/webapp.service"
#   }


#   provisioner "shell" {
#     script = "./scripts/script"
#   }


# }
