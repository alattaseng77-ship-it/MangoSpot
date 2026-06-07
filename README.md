# Aljawhara Net Radius Server v1.0.1
1. Install Webserver Apache, PHP, PostgreSQL or MariaDB (MySQL)
2. Install FreeRadius
3. Enable sqlcounter (accessperiod & quotalimit)
4. Upload to Webserver
5. Import Schema.sql & Data.sql from `SQL/` directory

## Install 
```bash
- install git or composer
```
```bash
cd /var/www/html
git clone [REPOSITORY_URL]
```
or
```bash
cd /var/www/html
wget [ARCHIVE_URL]
unzip *.zip
```

### Note:
```
Enable: htaccess, php-mcrypt, php-ssh2, php-gd, php-curl, php-xml, php-xsl, php-zip
```
Edit Username & Password ssh on `api/config.php`

### Modern Frontend (React)
A new modern dashboard is available in the `app/` directory.
To set it up:
```bash
cd app
npm install
npm run build
```
Copy the contents of `app/dist` to your web server public directory.

### Demo & Tutorial
- Username: admin
- Password: admin

---
Powered by Aljawhara Net
