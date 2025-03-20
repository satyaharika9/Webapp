variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "aws_instance_type" {
  type    = string
  default = "t2.micro"
}

variable "source_ami" {
  type    = string
  default = "ami-05295e614f3f04be4"
}

# variable "gcp_project_id" {
#   type    = string
#   default = "dev-gcp"
# }

# variable "gcp_region" {
#   type    = string
#   default = "us-east4"

# }
# variable "gcp_zone" {
#   type    = string
#   default = "c"
# }

variable "machine_type" {
  type    = string
  default = "e2-small"
}

variable "subnet_id" {
  type    = string
  default = "abc"
}

variable "ssh_username" {
  type    = string
  default = "ubuntu"
}

variable "db_password" {
  type    = string
  default = "abc"
}

variable "db_host" {
  type    = string
  default = "localhost"
}

variable "db_port" {
  type    = number
  default = 5432
}

variable "db_username" {
  type    = string
  default = "postgres"
}

variable "db_name" {
  type    = string
  default = "healthchecks_database"
}

variable "apport" {
  type    = number
  default = 3000
}


# variable "service_account_email" {
#   type    = string
#   default = "gcp-service"
# }

variable "profile" {
  type    = string
  default = "dev"
}

variable "webapp_path" {
  type    = string
  default = "./webapp.zip"
}

variable "s3_bucket" {
  type    = string
  default = "s3_aws_bucket"
}
