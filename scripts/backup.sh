#!/bin/bash
# Supabase Postgres Database Backup Script
# Usage: ./backup.sh
# Can be run via crontab: 0 2 * * * /opt/debt-notice-generator/scripts/backup.sh

# Load environment variables
if [ -f .env.production ]; then
  export $(cat .env.production | xargs)
fi

# The direct connection string to your Supabase Postgres database
# You can find this in Supabase -> Project Settings -> Database -> Connection string -> URI
DB_URL=${SUPABASE_DB_URL}

if [ -z "$DB_URL" ]; then
  echo "Error: SUPABASE_DB_URL is not set."
  exit 1
fi

BACKUP_DIR="./backups"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP_FILE="$BACKUP_DIR/supabase_backup_$DATE.sql"

# Ensure backup directory exists
mkdir -p "$BACKUP_DIR"

echo "Starting database backup to $BACKUP_FILE..."

# Run pg_dump (requires postgresql-client installed on the host)
pg_dump "$DB_URL" --clean --if-exists > "$BACKUP_FILE"

if [ $? -eq 0 ]; then
  echo "Backup successful! Compressing..."
  gzip "$BACKUP_FILE"
  echo "Backup saved as $BACKUP_FILE.gz"
  
  # Optional: Upload to AWS S3
  # aws s3 cp "$BACKUP_FILE.gz" s3://my-backup-bucket/supabase/
  
  # Optional: Delete backups older than 30 days
  # find "$BACKUP_DIR" -name "supabase_backup_*.sql.gz" -mtime +30 -delete
else
  echo "Error: Backup failed."
  rm -f "$BACKUP_FILE"
  exit 1
fi
