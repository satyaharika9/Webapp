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

variable "gcp_project_id" {
  type    = string
  default = "dev-gcp"
}

variable "gcp_region" {
  type    = string
  default = "us-east4"

}
variable "gcp_zone" {
  type    = string
  default = "c"
}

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

variable "password" {
  type    = string
  default = "abc"
}

variable "database_name" {
  type    = string
  default = "healthcheck_database"
}

variable "apport" {
  type    = number
  default = 3000
}

variable "username" {
  type    = string
  default = "postgres"
}

variable "host" {
  type    = string
  default = "localhost"
}

variable "port" {
  type    = number
  default = 5432
}

variable "service_account_email" {
  type    = string
  default = "gcp-service"
}

variable "profile" {
  type    = string
  default = "dev"
}

variable "webapp_path" {
  type    = string
  default = "./webapp.zip"
}
